import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React from "react";
import { BackgroundEffects } from "./BackgroundEffects";
import { PortfolioHeader } from "./PortfolioHeader";
import { HeroSection } from "./HeroSection";
import { IntroductionSection } from "./IntroductionSection";
import { PortfolioSection } from "./PortfolioSection";
import { AboutSection } from "./AboutSection";
import { SocialMarquee } from "./SocialMarquee";
import { ContactSection } from "./ContactSection";
import { PortfolioFooter } from "./PortfolioFooter";
import { DecorativeElements } from "./DecorativeElements";
export const PortfolioHero = () => {
  return <SortableContainer dndKitId="2ad3c31f-07c0-4a88-bf08-989634f3127c" containerType="regular" prevTag="div" className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-500 selection:text-white overflow-hidden flex flex-col relative" data-magicpath-id="0" data-magicpath-path="PortfolioHero.tsx">
      
      {/* Background Effects */}
      <BackgroundEffects data-magicpath-id="1" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Header */}
      <PortfolioHeader data-magicpath-id="2" data-magicpath-path="PortfolioHero.tsx" />

      {/* Main Hero Content */}
      <HeroSection data-magicpath-id="3" data-magicpath-path="PortfolioHero.tsx" />

      {/* Introduction Section */}
      <IntroductionSection data-magicpath-id="4" data-magicpath-path="PortfolioHero.tsx" />

      {/* Portfolio Section */}
      <PortfolioSection data-magicpath-id="5" data-magicpath-path="PortfolioHero.tsx" />

      {/* About Section */}
      <AboutSection data-magicpath-id="6" data-magicpath-path="PortfolioHero.tsx" />

      {/* Social Media Marquee Section */}
      <SocialMarquee data-magicpath-id="7" data-magicpath-path="PortfolioHero.tsx" />

      {/* Contact Section */}
      <ContactSection data-magicpath-id="8" data-magicpath-path="PortfolioHero.tsx" />

      {/* Footer */}
      <PortfolioFooter data-magicpath-id="9" data-magicpath-path="PortfolioHero.tsx" />

      {/* Decorative vertical lines */}
      <DecorativeElements data-magicpath-id="10" data-magicpath-path="PortfolioHero.tsx" />

    </SortableContainer>;
};