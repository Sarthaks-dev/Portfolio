/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { Drawers, type ActiveDrawer } from './components/Drawers';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { StudioSection, type StudioVideoSeed } from './components/StudioSection';

export default function App() {
  const [activeDrawer, setActiveDrawer] = useState<ActiveDrawer>(null);
  const [videoSeed, setVideoSeed] = useState<StudioVideoSeed | null>(null);

  const handleOpenPricing = useCallback(() => {
    setActiveDrawer({ type: 'pricing' });
  }, []);

  const handleOpenContact = useCallback(() => {
    setActiveDrawer({ type: 'contact' });
  }, []);

  const handleSelectProject = useCallback((projectIndex: number) => {
    setActiveDrawer({ type: 'project', projectIndex });
  }, []);

  const handleAnimateProjectFrame = useCallback(async (imageUrl: string, projectTitle: string) => {
    try {
      const response = await fetch(imageUrl);
      if (!response.ok) throw new Error('Unable to fetch frame');
      const blob = await response.blob();
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') resolve(reader.result);
          else reject(new Error('Invalid image encoding'));
        };
        reader.onerror = () => reject(new Error('Failed to encode image'));
        reader.readAsDataURL(blob);
      });

      setVideoSeed({
        dataUrl,
        fileName: `${projectTitle.toLowerCase().replace(/\s+/g, '-')}-frame.png`,
        defaultPrompt: `Smooth architectural camera push-in on ${projectTitle} with subtle atmospheric lighting shift`,
      });
    } catch {
      // If cross-origin fetch is blocked, navigate to Motion Lab so user can upload directly
      setVideoSeed(null);
    } finally {
      setActiveDrawer(null);
      setTimeout(() => {
        document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }
  }, []);

  const handleClearExternalSeed = useCallback(() => {
    setVideoSeed(null);
  }, []);

  return (
    <div
      className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]"
      style={{ overflowX: 'clip' }}
    >
      <main>
        <HeroSection
          onOpenPricing={handleOpenPricing}
          onOpenContact={handleOpenContact}
        />
        <MarqueeSection />
        <AboutSection onOpenContact={handleOpenContact} />
        <ServicesSection />
        <ProjectsSection onSelectProject={handleSelectProject} />
        <StudioSection
          externalVideoSeed={videoSeed}
          onClearExternalSeed={handleClearExternalSeed}
        />
      </main>

      <Footer
        onOpenPricing={handleOpenPricing}
        onOpenContact={handleOpenContact}
      />

      <Drawers
        activeDrawer={activeDrawer}
        onClose={() => setActiveDrawer(null)}
        onSwitchDrawer={setActiveDrawer}
        onAnimateProjectFrame={handleAnimateProjectFrame}
      />
    </div>
  );
}
