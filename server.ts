import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { handleContactSubmission } from './server/contact.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error(
      'GEMINI_API_KEY is not configured. Please add a billing-enabled Gemini API key in Settings > Secrets.'
    );
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const rawMessage = err instanceof Error ? err.message : String(err);
  const lower = rawMessage.toLowerCase();

  if (
    lower.includes('api_key_invalid') ||
    lower.includes('permission_denied') ||
    lower.includes('api key not valid') ||
    lower.includes('403')
  ) {
    return {
      status: 403,
      message:
        'Gemini API key was rejected or lacks permission. Please verify your billing-enabled GEMINI_API_KEY in Settings > Secrets.',
    };
  }

  if (lower.includes('resource_exhausted') || lower.includes('429') || lower.includes('quota')) {
    return {
      status: 429,
      message:
        'Rate limit or quota reached for this paid model. Please select a billing-enabled API key in Settings > Secrets or try again shortly.',
    };
  }

  if (lower.includes('not_found') || lower.includes('404')) {
    return {
      status: 404,
      message: `Requested Gemini model was not found or is unavailable for this key: ${rawMessage}`,
    };
  }

  if (lower.includes('gemini_api_key is not configured')) {
    return { status: 400, message: rawMessage };
  }

  return {
    status: 500,
    message: rawMessage || 'Unexpected error communicating with Gemini API.',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '25mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/studio/generate-image', async (req, res) => {
    try {
      const { prompt, imageSize = '1K', aspectRatio = '1:1' } = req.body ?? {};

      if (typeof prompt !== 'string' || !prompt.trim()) {
        res.status(400).json({ error: 'Please enter an image prompt.' });
        return;
      }

      const validSizes = ['1K', '2K', '4K'];
      const validRatios = ['1:1', '3:4', '4:3', '9:16', '16:9'];
      const selectedSize = validSizes.includes(imageSize) ? imageSize : '1K';
      const selectedRatio = validRatios.includes(aspectRatio) ? aspectRatio : '1:1';

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: {
          parts: [{ text: prompt.trim() }],
        },
        config: {
          imageConfig: {
            aspectRatio: selectedRatio,
            imageSize: selectedSize,
          },
        },
      });

      let imageUrl: string | null = null;
      let textNotes = '';

      for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if (part.inlineData?.data) {
          const mime = part.inlineData.mimeType ?? 'image/png';
          imageUrl = `data:${mime};base64,${part.inlineData.data}`;
        } else if (part.text) {
          textNotes += part.text;
        }
      }

      if (!imageUrl) {
        res.status(502).json({
          error: textNotes || 'Model completed without returning an image payload.',
        });
        return;
      }

      res.json({
        imageUrl,
        imageSize: selectedSize,
        aspectRatio: selectedRatio,
        notes: textNotes.trim() || undefined,
      });
    } catch (error) {
      const formatted = formatGeminiError(error);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post('/api/studio/animate-video', async (req, res) => {
    try {
      const { imageBase64, mimeType, prompt, aspectRatio = '16:9' } = req.body ?? {};

      if (typeof imageBase64 !== 'string' || !imageBase64.trim()) {
        res.status(400).json({ error: 'Please upload or select a starting image.' });
        return;
      }

      if (typeof prompt !== 'string' || !prompt.trim()) {
        res.status(400).json({ error: 'Please describe the motion for your video.' });
        return;
      }

      const selectedRatio = aspectRatio === '9:16' ? '9:16' : '16:9';

      let cleanBase64 = imageBase64.trim();
      let resolvedMime = typeof mimeType === 'string' && mimeType ? mimeType : 'image/png';

      const dataUrlMatch = cleanBase64.match(/^data:([^;]+);base64,(.+)$/);
      if (dataUrlMatch) {
        resolvedMime = dataUrlMatch[1];
        cleanBase64 = dataUrlMatch[2];
      }

      const ai = getAiClient();
      const interaction = await ai.interactions.create(
        {
          model: 'gemini-omni-1.2-flash',
          input: [
            {
              type: 'image',
              mime_type: resolvedMime,
              data: cleanBase64,
            },
            {
              type: 'text',
              text: prompt.trim(),
            },
          ],
          background: false,
          store: false,
          stream: false,
          response_format: {
            type: 'video',
            aspect_ratio: selectedRatio,
          },
        },
        { timeout: 300000 }
      );

      let videoPart = interaction.output_video;

      if (!videoPart && Array.isArray(interaction.steps)) {
        for (const step of interaction.steps) {
          if (step.type === 'model_output' && Array.isArray(step.content)) {
            const found = step.content.find(
              (c): c is { type: 'video'; data?: string; uri?: string; mime_type?: string } =>
                c.type === 'video'
            );
            if (found) {
              videoPart = found;
            }
          }
        }
      }

      if (videoPart?.data) {
        const videoMime = videoPart.mime_type || 'video/mp4';
        res.json({
          videoUrl: `data:${videoMime};base64,${videoPart.data}`,
          mimeType: videoMime,
          aspectRatio: selectedRatio,
        });
        return;
      }

      if (videoPart?.uri) {
        res.json({
          videoUrl: videoPart.uri,
          mimeType: videoPart.mime_type || 'video/mp4',
          aspectRatio: selectedRatio,
        });
        return;
      }

      res.status(502).json({
        error: 'Video generation completed without a playable video output.',
      });
    } catch (error) {
      const formatted = formatGeminiError(error);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post('/api/contact', async (req, res) => {
    const result = await handleContactSubmission(req.body);
    res.status(result.status).json(result.payload);
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
