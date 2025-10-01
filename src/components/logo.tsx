import { Bot } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  isCollapsed?: boolean;
};

export default function Logo({ isCollapsed = false }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2', isCollapsed && 'justify-center')}>
      <div className="p-2 rounded-lg bg-primary text-primary-foreground">
        <Bot className="h-6 w-6" />
      </div>
      <h1
        className={cn(
          'text-xl font-bold text-primary transition-opacity duration-300',
          isCollapsed && 'opacity-0 hidden'
        )}
      >
        Visionary BI
      </h1>
    </div>
  );
}
