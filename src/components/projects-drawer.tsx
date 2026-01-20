import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github, X } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "@/components/ui/sheet";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

type ProjectsDrawerProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

const projects = PlaceHolderImages.filter(p => p.id.startsWith('project-'));

export function ProjectsDrawer({ isOpen, onOpenChange }: ProjectsDrawerProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-none h-dvh p-0 border-l-0">
        <ScrollArea className="h-full w-full bg-background">
          <div className="container mx-auto max-w-7xl">
            <SheetHeader className="p-6 sticky top-0 bg-background/95 backdrop-blur-sm z-10 flex flex-row justify-between items-center border-b">
              <div>
                <SheetTitle className="text-2xl">My Projects</SheetTitle>
                <SheetDescription>
                  Here's a selection of projects I'm proud of.
                </SheetDescription>
              </div>
              <SheetClose className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                <X className="h-6 w-6 text-muted-foreground hover:text-foreground" />
                <span className="sr-only">Close</span>
              </SheetClose>
            </SheetHeader>
            <div className="p-6 md:p-8">
              {projects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {projects.map((project, index) => (
                    <Card key={project.id} className="overflow-hidden hover:shadow-xl hover:shadow-accent/10 transition-shadow duration-300 group flex flex-col">
                      <CardHeader className="p-0">
                        <div className="overflow-hidden">
                          <Image
                            src={project.imageUrl}
                            alt={project.description}
                            width={600}
                            height={400}
                            className="object-cover w-full h-48 transition-transform duration-300 ease-in-out group-hover:scale-105"
                            data-ai-hint={project.imageHint}
                          />
                        </div>
                      </CardHeader>
                      <CardContent className="p-6 flex flex-col flex-1">
                        <CardTitle>Project {index + 1}</CardTitle>
                        <CardDescription className="mt-2 flex-1">{project.description}</CardDescription>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <Button variant="outline" size="sm" asChild>
                            <Link href={project.liveLink} target="_blank" rel="noopener noreferrer">
                              <ExternalLink />
                              Live Demo
                            </Link>
                          </Button>
                          <Button variant="outline" size="sm" asChild>
                            <Link href={project.codeLink} target="_blank" rel="noopener noreferrer">
                              <Github />
                              Code
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center py-20">
                    <p className="text-muted-foreground">No projects to display yet.</p>
                </div>
              )}
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
