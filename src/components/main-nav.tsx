'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Database,
  BrainCircuit,
  Bot,
  Settings,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/data', icon: Database, label: 'Data Management' },
  { href: '/build-model', icon: BrainCircuit, label: 'Build Model' },
  { href: '/predictions', icon: Bot, label: 'Predictions' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

type MainNavProps = ComponentProps<'nav'> & {
  isMobile?: boolean;
}

export default function MainNav({ className, isMobile = false, ...props }: MainNavProps) {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        'flex flex-col space-y-2 p-4',
        isMobile ? 'flex-grow' : '',
        className
      )}
      {...props}
    >
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2 text-foreground/80 transition-all hover:bg-accent/50 hover:text-foreground',
            pathname === item.href
              ? 'bg-accent text-accent-foreground hover:bg-accent hover:text-accent-foreground'
              : ''
          )}
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
