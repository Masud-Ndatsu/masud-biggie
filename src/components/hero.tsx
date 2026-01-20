import { Button } from '@/components/ui/button';
import { Typewriter } from '@/components/typewriter';

type HeroProps = {
  onProjectsClick: () => void;
};

export function Hero({ onProjectsClick }: HeroProps) {
  return (
    <section className="container max-w-7xl flex flex-col items-center justify-center text-center py-24 sm:py-32 md:py-48">
      <div className="flex flex-col items-center space-y-4">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-3d">
          <Typewriter text="Jane Doe" />
        </h1>
        <p className="max-w-[700px] text-muted-foreground md:text-xl">
          A passionate developer building beautiful and functional web experiences.
        </p>
      </div>
      <div className="mt-8">
        <Button size="lg" onClick={onProjectsClick}>
          View My Projects
        </Button>
      </div>
    </section>
  );
}
