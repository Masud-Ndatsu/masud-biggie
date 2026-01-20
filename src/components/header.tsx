import Link from 'next/link';
import { Button } from '@/components/ui/button';

type HeaderProps = {
  onProjectsClick: () => void;
};

export function Header({ onProjectsClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2" title="PortfolioFlow Home">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm">
            MN
          </div>
          <span className="font-bold hidden sm:inline-block">PortfolioFlow</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Button variant="ghost" onClick={onProjectsClick}>
            Projects
          </Button>
          <Button variant="ghost">About Me</Button>
        </nav>
      </div>
    </header>
  );
}
