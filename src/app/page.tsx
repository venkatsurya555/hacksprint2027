"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { PresentationProvider } from "@/context/PresentationContext";
import { PresentationNav } from "@/components/navigation/PresentationNav";
import { AmbientSnowfall } from "@/components/visuals/AmbientSnowfall";
import { OpeningSection } from "@/components/sections/OpeningSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { SolutionSection } from "@/components/sections/SolutionSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { InnovationSection } from "@/components/sections/InnovationSection";
import { LiveDemoSection } from "@/components/sections/LiveDemoSection";
import { PassportSection } from "@/components/sections/PassportSection";
import { ArchitectureSection } from "@/components/sections/ArchitectureSection";
import { ImpactSection } from "@/components/sections/ImpactSection";
import { RoadmapSection } from "@/components/sections/RoadmapSection";
import { ClosingSection } from "@/components/sections/ClosingSection";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <PresentationProvider>
        <div className="relative min-h-screen bg-midnight text-pure">
          <AmbientSnowfall />
          <PresentationNav />
          <main>
            <OpeningSection />
            <ProblemSection />
            <SolutionSection />
            <WorkflowSection />
            <InnovationSection />
            <LiveDemoSection />
            <PassportSection />
            <ArchitectureSection />
            <ImpactSection />
            <RoadmapSection />
            <ClosingSection />
          </main>
        </div>
      </PresentationProvider>
    </MotionConfig>
  );
}
