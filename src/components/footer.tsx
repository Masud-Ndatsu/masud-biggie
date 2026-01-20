import { Github, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="container mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row">
        <p className="text-center text-sm text-muted-foreground md:text-left">
          © {new Date().getFullYear()} Mas'ud Ndatsu. All rights reserved.
        </p>
        <div className="flex gap-4">
          <Link href="#" aria-label="Twitter" className="group">
            <Twitter className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
          </Link>
          <Link href="#" aria-label="GitHub" className="group">
            <Github className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
          </Link>
          <Link href="#" aria-label="LinkedIn" className="group">
            <Linkedin className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
