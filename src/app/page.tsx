"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Footer } from "@/components/footer";
import { ProjectsDrawer } from "@/components/projects-drawer";

export default function Home() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header onProjectsClick={() => setIsDrawerOpen(true)} />
      <main className="flex-1 grid place-items-center">
        <Hero onProjectsClick={() => setIsDrawerOpen(true)} />
      </main>
      <Footer />
      <ProjectsDrawer isOpen={isDrawerOpen} onOpenChange={setIsDrawerOpen} />
    </div>
  );
}
