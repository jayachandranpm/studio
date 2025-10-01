'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Database,
  BrainCircuit,
  Bot,
  Settings,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';
import { useSidebar } from '@/context/sidebar-context';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/data', icon: Database, label: 'Data Management' },
  { href: '/ai-insights', icon: Sparkles, label: 'AI Insights' },
  { href: '/predictions', icon: Bot, label: 'Predictions' },
];

const settingsNav = { href: '/settings', icon: Settings, label: 'Settings' };

type MainNavProps = ComponentProps<'nav'> & {
  isMobile?: boolean;
}

export default function MainNav({ className, isMobile = false, ...props }: MainNavProps) {
  const pathname = usePathname();
  const { isCollapsed } = useSidebar();

  const renderLink = (item: typeof navItems[0]) => {
     const isActive = pathname.startsWith(item.href);
     const linkContent = (
        <>
            <item.icon className={cn("h-5 w-5", isCollapsed && "h-6 w-6")} />
            <span className={cn('whitespace-nowrap', isCollapsed && !isMobile && 'hidden')}>{item.label}</span>
        </>
     );
     const linkClasses = cn(
        'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:bg-accent hover:text-primary',
        isActive && 'bg-accent text-primary font-semibold',
        isCollapsed && !isMobile && 'justify-center'
     );

     if (isCollapsed && !isMobile) {
        return (
            <TooltipProvider key={item.href} delayDuration={0}>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Link href={item.href} className={linkClasses}>
                            {linkContent}
                            <span className="sr-only">{item.label}</span>
                        </Link>
                    </TooltipTrigger>
                    <TooltipContent side="right">
                        <p>{item.label}</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        );
     }

     return (
        <Link key={item.href} href={item.href} className={linkClasses}>
            {linkContent}
        </Link>
     );
  }

  return (
    <div className={cn("flex flex-col justify-between flex-1", isMobile && "h-full")}>
        <nav
        className={cn(
            'flex flex-col space-y-1 p-2',
            isMobile ? 'flex-grow' : '',
            className
        )}
        {...props}
        >
        {navItems.map(renderLink)}
        </nav>
        <div className="p-2">
            {renderLink(settingsNav)}
        </div>
    </div>
  );
}
