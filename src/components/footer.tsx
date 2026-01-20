import { Github, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="container max-w-7xl py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground text-center md:text-left">
          © {new Date().getFullYear()} PortfolioFlow. All rights reserved.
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
