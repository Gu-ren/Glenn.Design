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
  return <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-500 selection:text-white overflow-hidden flex flex-col relative">
      
      {/* Background Effects */}
      <BackgroundEffects />
      
      {/* Header */}
      <PortfolioHeader />

      {/* Main Hero Content */}
      <HeroSection />

      {/* Introduction Section */}
      <IntroductionSection />

      {/* Portfolio Section */}
      <PortfolioSection />

      {/* About Section */}
      <AboutSection />

      {/* Social Media Marquee Section */}
      <SocialMarquee />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <PortfolioFooter />

      {/* Decorative vertical lines */}
      <DecorativeElements />

    </div>;
};