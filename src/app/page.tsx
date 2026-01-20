"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Footer } from "@/components/footer";
import { ProjectsDrawer } from "@/components/projects-drawer";
import { AboutDrawer } from "@/components/about-drawer";

export default function Home() {
  const [isProjectsDrawerOpen, setIsProjectsDrawerOpen] = useState(false);
  const [isAboutDrawerOpen, setIsAboutDrawerOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header
        onProjectsClick={() => setIsProjectsDrawerOpen(true)}
        onAboutClick={() => setIsAboutDrawerOpen(true)}
      />
      <main className="flex-1 grid place-items-center">
        <Hero onProjectsClick={() => setIsProjectsDrawerOpen(true)} />
      </main>
      <Footer />
      <ProjectsDrawer
        isOpen={isProjectsDrawerOpen}
        onOpenChange={setIsProjectsDrawerOpen}
      />
      <AboutDrawer
        isOpen={isAboutDrawerOpen}
        onOpenChange={setIsAboutDrawerOpen}
      />
    </div>
  );
}
