import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Download,
  Film,
  Image as ImageIcon,
  Loader2,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { FadeIn } from './FadeIn';

type StudioTab = 'image' | 'video';
type ImageSizeOption = '1K' | '2K' | '4K';
type ImageAspectOption = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';
type VideoAspectOption = '16:9' | '9:16';

export interface StudioVideoSeed {
  dataUrl: string;
  fileName: string;
  defaultPrompt?: string;
}

interface StudioSectionProps {
  externalVideoSeed: StudioVideoSeed | null;
  onClearExternalSeed: () => void;
}

interface GeneratedImageResult {
  id: string;
  imageUrl: string;
  prompt: string;
  imageSize: ImageSizeOption;
  aspectRatio: ImageAspectOption;
  createdAt: string;
}

interface GeneratedVideoResult {
  id: string;
  videoUrl: string;
  prompt: string;
  aspectRatio: VideoAspectOption;
  createdAt: string;
}

const IMAGE_PRESETS = [
  'Sculptural brushed titanium monolith floating over dark obsidian water, dramatic studio rim light, Octane 3D render',
  'Iridescent frosted glass abstract torus knot on matte charcoal plinth, soft volumetric caustics, architectural 3D art',
  'Minimalist futuristic audio hardware prototype with anodized aluminum dials and warm amber glow, macro product studio shot',
];

const MOTION_PRESETS = [
  'Slow orbital camera push-in with subtle volumetric light sweep across metallic surfaces, smooth 24fps cinema motion',
  'Gentle atmospheric particle drift with soft parallax camera tilt and natural reflection shimmer',
  'Dramatic dolly zoom out revealing the surrounding dark architectural environment with crisp rim highlights',
];

export function StudioSection({
  externalVideoSeed,
  onClearExternalSeed,
}: StudioSectionProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('image');

  // Image generation state
  const [imagePrompt, setImagePrompt] = useState(IMAGE_PRESETS[0]);
  const [imageSize, setImageSize] = useState<ImageSizeOption>('1K');
  const [imageAspect, setImageAspect] = useState<ImageAspectOption>('16:9');
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImageResult[]>([]);

  // Video animation state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const [uploadedMimeType, setUploadedMimeType] = useState<string>('image/png');
  const [motionPrompt, setMotionPrompt] = useState(MOTION_PRESETS[0]);
  const [videoAspect, setVideoAspect] = useState<VideoAspectOption>('16:9');
  const [isAnimatingVideo, setIsAnimatingVideo] = useState(false);
  const [videoError, setVideoError] = useState<string | null>(null);
  const [generatedVideos, setGeneratedVideos] = useState<GeneratedVideoResult[]>([]);

  useEffect(() => {
    if (!externalVideoSeed) return;
    setActiveTab('video');
    setUploadedPreviewUrl(externalVideoSeed.dataUrl);
    setUploadedFileName(externalVideoSeed.fileName);
    const mimeMatch = externalVideoSeed.dataUrl.match(/^data:([^;]+);base64,/);
    if (mimeMatch) {
      setUploadedMimeType(mimeMatch[1]);
    }
    if (externalVideoSeed.defaultPrompt) {
      setMotionPrompt(externalVideoSeed.defaultPrompt);
    }
    setVideoError(null);
    onClearExternalSeed();
  }, [externalVideoSeed, onClearExternalSeed]);

  const handleGenerateImage = async () => {
    if (!imagePrompt.trim() || isGeneratingImage) return;

    setIsGeneratingImage(true);
    setImageError(null);

    try {
      const res = await fetch('/api/studio/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: imagePrompt.trim(),
          imageSize,
          aspectRatio: imageAspect,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate image.');
      }

      const item: GeneratedImageResult = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        imageUrl: data.imageUrl,
        prompt: imagePrompt.trim(),
        imageSize,
        aspectRatio: imageAspect,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setGeneratedImages((prev) => [item, ...prev]);
    } catch (err) {
      setImageError(err instanceof Error ? err.message : 'Image generation failed.');
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const loadFileIntoVideoLab = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setVideoError('Please select a valid PNG, JPEG, or WebP image file.');
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setVideoError('Image exceeds 15MB limit. Please choose a smaller file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedPreviewUrl(reader.result);
        setUploadedFileName(file.name);
        setUploadedMimeType(file.type || 'image/png');
        setVideoError(null);
      }
    };
    reader.onerror = () => {
      setVideoError('Failed to read the selected image file.');
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) loadFileIntoVideoLab(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) loadFileIntoVideoLab(file);
  };

  const handleSendImageToVideoLab = (img: GeneratedImageResult) => {
    setUploadedPreviewUrl(img.imageUrl);
    setUploadedFileName(`studio-render-${img.imageSize.toLowerCase()}.png`);
    const mimeMatch = img.imageUrl.match(/^data:([^;]+);base64,/);
    setUploadedMimeType(mimeMatch?.[1] || 'image/png');
    if (img.aspectRatio === '9:16') {
      setVideoAspect('9:16');
    } else if (img.aspectRatio === '16:9') {
      setVideoAspect('16:9');
    }
    setVideoError(null);
    setActiveTab('video');
  };

  const handleAnimateVideo = async () => {
    if (!uploadedPreviewUrl || !motionPrompt.trim() || isAnimatingVideo) return;

    setIsAnimatingVideo(true);
    setVideoError(null);

    try {
      const res = await fetch('/api/studio/animate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: uploadedPreviewUrl,
          mimeType: uploadedMimeType,
          prompt: motionPrompt.trim(),
          aspectRatio: videoAspect,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to animate image into video.');
      }

      const item: GeneratedVideoResult = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        videoUrl: data.videoUrl,
        prompt: motionPrompt.trim(),
        aspectRatio: videoAspect,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setGeneratedVideos((prev) => [item, ...prev]);
    } catch (err) {
      setVideoError(err instanceof Error ? err.message : 'Video generation failed.');
    } finally {
      setIsAnimatingVideo(false);
    }
  };

  return (
    <section
      id="studio"
      className="bg-[#0C0C0C] border-t border-[#D7E2EA]/15 px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-10"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={40}>
          <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 11vw, 140px)' }}
            >
              AI Studio
            </h2>
            <p className="mt-4 text-[#D7E2EA]/70 font-light max-w-xl text-sm sm:text-base md:text-lg leading-relaxed">
              Prototype 3D-inspired concepts in up to 4K resolution, then animate any still frame
              into cinematic motion directly inside the studio.
            </p>
          </div>
        </FadeIn>

        <div className="flex justify-center mb-10">
          <div
            role="tablist"
            aria-label="AI Studio mode"
            className="inline-flex items-center gap-1 p-1.5 rounded-full border border-[#D7E2EA]/20 bg-[#141414]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'image'}
              onClick={() => setActiveTab('image')}
              className={`flex items-center gap-2 px-5 sm:px-7 py-2.5 rounded-full text-xs sm:text-sm font-medium uppercase tracking-wider transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'image'
                  ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                  : 'text-[#D7E2EA]/70 hover:text-[#D7E2EA]'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <span>Image Studio</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'video'}
              onClick={() => setActiveTab('video')}
              className={`flex items-center gap-2 px-5 sm:px-7 py-2.5 rounded-full text-xs sm:text-sm font-medium uppercase tracking-wider transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'video'
                  ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                  : 'text-[#D7E2EA]/70 hover:text-[#D7E2EA]'
              }`}
            >
              <Film className="w-4 h-4" />
              <span>Motion Lab</span>
            </button>
          </div>
        </div>

        {activeTab === 'image' ? (
          <div className="rounded-[32px] sm:rounded-[44px] border-2 border-[#D7E2EA]/25 bg-[#111113] p-5 sm:p-8 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div>
                  <label
                    htmlFor="studio-image-prompt"
                    className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-medium mb-2.5"
                  >
                    Visual Prompt
                  </label>
                  <textarea
                    id="studio-image-prompt"
                    rows={4}
                    value={imagePrompt}
                    onChange={(e) => setImagePrompt(e.target.value)}
                    placeholder="Describe your 3D object, material lighting, camera lens, and mood..."
                    className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-4 py-3 text-sm sm:text-base text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:border-[#D7E2EA] focus:outline-none resize-none"
                  />
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {IMAGE_PRESETS.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setImagePrompt(preset)}
                        className="text-xs text-[#D7E2EA]/65 hover:text-[#D7E2EA] border border-[#D7E2EA]/15 hover:border-[#D7E2EA]/40 rounded-lg px-2.5 py-1 transition-colors cursor-pointer"
                      >
                        Preset 0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-medium mb-2.5">
                    Output Resolution
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['1K', '2K', '4K'] as ImageSizeOption[]).map((size) => (
                      <button
                        key={size}
                        type="button"
                        aria-pressed={imageSize === size}
                        onClick={() => setImageSize(size)}
                        className={`py-2.5 px-4 rounded-xl text-sm font-medium uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                          imageSize === size
                            ? 'bg-[#D7E2EA] text-[#0C0C0C] border-[#D7E2EA]'
                            : 'bg-[#0C0C0C] text-[#D7E2EA]/75 border-[#D7E2EA]/20 hover:border-[#D7E2EA]/50'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-medium mb-2.5">
                    Aspect Ratio
                  </span>
                  <div className="grid grid-cols-5 gap-2">
                    {(['1:1', '16:9', '9:16', '4:3', '3:4'] as ImageAspectOption[]).map((ratio) => (
                      <button
                        key={ratio}
                        type="button"
                        aria-pressed={imageAspect === ratio}
                        onClick={() => setImageAspect(ratio)}
                        className={`py-2 px-2 rounded-xl text-xs font-medium tabular-nums border transition-colors cursor-pointer whitespace-nowrap ${
                          imageAspect === ratio
                            ? 'bg-[#D7E2EA] text-[#0C0C0C] border-[#D7E2EA]'
                            : 'bg-[#0C0C0C] text-[#D7E2EA]/75 border-[#D7E2EA]/20 hover:border-[#D7E2EA]/50'
                        }`}
                      >
                        {ratio}
                      </button>
                    ))}
                  </div>
                </div>

                {imageError ? (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-rose-500/40 bg-rose-950/30 p-3.5 text-xs sm:text-sm text-rose-200"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                    <span>{imageError}</span>
                  </div>
                ) : null}

                <button
                  type="button"
                  onClick={handleGenerateImage}
                  disabled={isGeneratingImage || !imagePrompt.trim()}
                  style={{
                    background:
                      'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                    boxShadow:
                      '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                    outline: '2px solid #FFFFFF',
                    outlineOffset: '-3px',
                  }}
                  className="w-full rounded-full py-3.5 px-8 text-white text-sm font-medium uppercase tracking-widest flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99]"
                >
                  {isGeneratingImage ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Rendering {imageSize} Image...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Generate {imageSize} Image</span>
                    </>
                  )}
                </button>
              </div>

              <div className="lg:col-span-7">
                {generatedImages.length === 0 ? (
                  <div className="min-h-[340px] sm:min-h-[400px] rounded-[28px] border border-dashed border-[#D7E2EA]/20 bg-[#0C0C0C] flex flex-col items-center justify-center p-8 text-center">
                    <ImageIcon className="w-10 h-10 text-[#D7E2EA]/30 mb-3" strokeWidth={1.5} />
                    <p className="text-sm sm:text-base font-medium uppercase tracking-wider text-[#D7E2EA]/75">
                      Ready for 1K, 2K, or 4K Generation
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#D7E2EA]/45 max-w-sm">
                      Configure your prompt, resolution, and framing on the left to render a studio
                      concept.
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-5">
                    {generatedImages.map((img) => (
                      <div
                        key={img.id}
                        className="rounded-[28px] border border-[#D7E2EA]/20 bg-[#0C0C0C] overflow-hidden"
                      >
                        <div className="bg-[#080808] flex items-center justify-center max-h-[460px] overflow-hidden">
                          <img
                            src={img.imageUrl}
                            alt={img.prompt}
                            className="w-full h-auto max-h-[460px] object-contain"
                          />
                        </div>
                        <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#D7E2EA]/10">
                          <div className="min-w-0">
                            <p className="text-xs text-[#D7E2EA]/55">
                              <span>{img.imageSize}</span>
                              <span aria-hidden="true"> · </span>
                              <span>{img.aspectRatio}</span>
                              <span aria-hidden="true"> · </span>
                              <span>{img.createdAt}</span>
                            </p>
                            <p className="text-sm text-[#D7E2EA] truncate mt-1">{img.prompt}</p>
                          </div>
                          <div className="flex items-center gap-2.5 shrink-0">
                            <a
                              href={img.imageUrl}
                              download={`sarthak-studio-${img.imageSize.toLowerCase()}.png`}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors whitespace-nowrap"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Save</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => handleSendImageToVideoLab(img)}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#D7E2EA] text-[#0C0C0C] px-4 py-2 text-xs font-medium uppercase tracking-wider hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <span>Animate</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-[32px] sm:rounded-[44px] border-2 border-[#D7E2EA]/25 bg-[#111113] p-5 sm:p-8 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div>
                  <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-medium mb-2.5">
                    Starting Frame Photo
                  </span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleFileChange}
                    className="hidden"
                  />

                  {uploadedPreviewUrl ? (
                    <div className="relative rounded-2xl border border-[#D7E2EA]/25 bg-[#0C0C0C] overflow-hidden">
                      <img
                        src={uploadedPreviewUrl}
                        alt="Uploaded starting frame"
                        className="w-full h-48 object-cover"
                      />
                      <div className="flex items-center justify-between px-3.5 py-2.5 border-t border-[#D7E2EA]/10 bg-[#0C0C0C]">
                        <span className="text-xs text-[#D7E2EA]/75 truncate max-w-[200px]">
                          {uploadedFileName || 'Starting frame'}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="text-xs uppercase tracking-wider text-[#D7E2EA]/70 hover:text-[#D7E2EA] cursor-pointer"
                          >
                            Replace
                          </button>
                          <button
                            type="button"
                            aria-label="Remove image"
                            onClick={() => {
                              setUploadedPreviewUrl(null);
                              setUploadedFileName('');
                              if (fileInputRef.current) fileInputRef.current.value = '';
                            }}
                            className="p-1 text-[#D7E2EA]/60 hover:text-white cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => fileInputRef.current?.click()}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          fileInputRef.current?.click();
                        }
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                      className={`rounded-2xl border-2 border-dashed p-6 text-center cursor-pointer transition-colors ${
                        isDragging
                          ? 'border-[#D7E2EA] bg-[#D7E2EA]/10'
                          : 'border-[#D7E2EA]/25 bg-[#0C0C0C] hover:border-[#D7E2EA]/50'
                      }`}
                    >
                      <Upload className="w-7 h-7 text-[#D7E2EA]/60 mx-auto mb-2.5" />
                      <p className="text-sm font-medium text-[#D7E2EA]">
                        Drop a photo or click to upload
                      </p>
                      <p className="text-xs text-[#D7E2EA]/45 mt-1">PNG, JPG, or WebP up to 15MB</p>
                    </div>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="studio-motion-prompt"
                    className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-medium mb-2.5"
                  >
                    Camera & Motion Direction
                  </label>
                  <textarea
                    id="studio-motion-prompt"
                    rows={3}
                    value={motionPrompt}
                    onChange={(e) => setMotionPrompt(e.target.value)}
                    placeholder="Describe camera movement, lighting shifts, or subject motion..."
                    className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-4 py-3 text-sm sm:text-base text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:border-[#D7E2EA] focus:outline-none resize-none"
                  />
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {MOTION_PRESETS.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setMotionPrompt(preset)}
                        className="text-xs text-[#D7E2EA]/65 hover:text-[#D7E2EA] border border-[#D7E2EA]/15 hover:border-[#D7E2EA]/40 rounded-lg px-2.5 py-1 transition-colors cursor-pointer"
                      >
                        Motion 0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-medium mb-2.5">
                    Video Aspect Ratio
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      aria-pressed={videoAspect === '16:9'}
                      onClick={() => setVideoAspect('16:9')}
                      className={`py-3 px-4 rounded-xl text-sm font-medium uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                        videoAspect === '16:9'
                          ? 'bg-[#D7E2EA] text-[#0C0C0C] border-[#D7E2EA]'
                          : 'bg-[#0C0C0C] text-[#D7E2EA]/75 border-[#D7E2EA]/20 hover:border-[#D7E2EA]/50'
                      }`}
                    >
                      16:9 Landscape
                    </button>
                    <button
                      type="button"
                      aria-pressed={videoAspect === '9:16'}
                      onClick={() => setVideoAspect('9:16')}
                      className={`py-3 px-4 rounded-xl text-sm font-medium uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                        videoAspect === '9:16'
                          ? 'bg-[#D7E2EA] text-[#0C0C0C] border-[#D7E2EA]'
                          : 'bg-[#0C0C0C] text-[#D7E2EA]/75 border-[#D7E2EA]/20 hover:border-[#D7E2EA]/50'
                      }`}
                    >
                      9:16 Portrait
                    </button>
                  </div>
                </div>

                {videoError ? (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-rose-500/40 bg-rose-950/30 p-3.5 text-xs sm:text-sm text-rose-200"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                    <span>{videoError}</span>
                  </div>
                ) : null}

                <button
                  type="button"
                  onClick={handleAnimateVideo}
                  disabled={isAnimatingVideo || !uploadedPreviewUrl || !motionPrompt.trim()}
                  style={{
                    background:
                      'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                    boxShadow:
                      '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                    outline: '2px solid #FFFFFF',
                    outlineOffset: '-3px',
                  }}
                  className="w-full rounded-full py-3.5 px-8 text-white text-sm font-medium uppercase tracking-widest flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99]"
                >
                  {isAnimatingVideo ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Rendering {videoAspect} Video...</span>
                    </>
                  ) : (
                    <>
                      <Film className="w-4 h-4" />
                      <span>Animate to Video</span>
                    </>
                  )}
                </button>
              </div>

              <div className="lg:col-span-7">
                {isAnimatingVideo ? (
                  <div className="min-h-[380px] rounded-[28px] border border-[#D7E2EA]/20 bg-[#0C0C0C] flex flex-col items-center justify-center p-8 text-center">
                    <Loader2 className="w-10 h-10 text-[#D7E2EA] animate-spin mb-4" />
                    <p className="text-sm sm:text-base font-medium uppercase tracking-wider text-[#D7E2EA]">
                      Synthesizing {videoAspect} Video Sequence
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-[#D7E2EA]/55 max-w-sm">
                      Generating motion frames from your starting image. Video synthesis typically
                      takes 30–90 seconds.
                    </p>
                  </div>
                ) : generatedVideos.length === 0 ? (
                  <div className="min-h-[380px] rounded-[28px] border border-dashed border-[#D7E2EA]/20 bg-[#0C0C0C] flex flex-col items-center justify-center p-8 text-center">
                    <Film className="w-10 h-10 text-[#D7E2EA]/30 mb-3" strokeWidth={1.5} />
                    <p className="text-sm sm:text-base font-medium uppercase tracking-wider text-[#D7E2EA]/75">
                      Ready for Image-to-Video Animation
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#D7E2EA]/45 max-w-sm">
                      Upload a photo, choose 16:9 Landscape or 9:16 Portrait, and describe the
                      camera motion.
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-5">
                    {generatedVideos.map((vid) => (
                      <div
                        key={vid.id}
                        className="rounded-[28px] border border-[#D7E2EA]/20 bg-[#0C0C0C] overflow-hidden"
                      >
                        <div className="bg-black flex items-center justify-center p-3">
                          <video
                            src={vid.videoUrl}
                            controls
                            autoPlay
                            loop
                            playsInline
                            className={`rounded-2xl max-h-[460px] ${
                              vid.aspectRatio === '9:16' ? 'aspect-[9/16] w-auto' : 'aspect-video w-full'
                            }`}
                          />
                        </div>
                        <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#D7E2EA]/10">
                          <div className="min-w-0">
                            <p className="text-xs text-[#D7E2EA]/55">
                              <span>{vid.aspectRatio}</span>
                              <span aria-hidden="true"> · </span>
                              <span>MP4 Motion</span>
                              <span aria-hidden="true"> · </span>
                              <span>{vid.createdAt}</span>
                            </p>
                            <p className="text-sm text-[#D7E2EA] truncate mt-1">{vid.prompt}</p>
                          </div>
                          <a
                            href={vid.videoUrl}
                            download={`sarthak-motion-${vid.aspectRatio.replace(':', 'x')}.mp4`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors shrink-0 whitespace-nowrap"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download MP4</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
