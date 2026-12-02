/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { Drawers, type ActiveDrawer } from './components/Drawers';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  const [activeDrawer, setActiveDrawer] = useState<ActiveDrawer>(null);

  const handleOpenContact = useCallback(() => {
    setActiveDrawer({ type: 'contact' });
  }, []);

  const handleSelectWork = useCallback((workIndex: number) => {
    setActiveDrawer({ type: 'work', workIndex });
  }, []);

  const handleSelectProject = useCallback((projectIndex: number) => {
    setActiveDrawer({ type: 'project', projectIndex });
  }, []);

  return (
    <div
      className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]"
      style={{ overflowX: 'clip' }}
    >
      <main>
        <HeroSection onOpenContact={handleOpenContact} />
        <AboutSection onOpenContact={handleOpenContact} />
        <ServicesSection />
        <SelectedWorkSection onSelectWork={handleSelectWork} />
        <MarqueeSection />
        <ProjectsSection onSelectProject={handleSelectProject} />
        <AchievementsSection />
      </main>

      <Footer onOpenContact={handleOpenContact} />

      <Drawers
        activeDrawer={activeDrawer}
        onClose={() => setActiveDrawer(null)}
        onSwitchDrawer={setActiveDrawer}
      />
    </div>
  );
}
