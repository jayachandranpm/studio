'use client';

import Link from 'next/link';
import Logo from '@/components/logo';
import MainNav from '@/components/main-nav';
import { useSidebar } from '@/context/sidebar-context';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { PanelLeftClose, PanelRightClose } from 'lucide-react';
import UserNav from '../user-nav';

export default function Sidebar() {
  const { isCollapsed, toggleSidebar } = useSidebar();
  
  return (
    <aside
      className={cn(
        'hidden bg-background sm:fixed sm:inset-y-0 sm:left-0 sm:z-10 sm:flex sm:w-64 sm:flex-col sm:border-r',
        'transition-all duration-300 ease-in-out',
        isCollapsed && 'sm:w-20'
      )}
    >
      <div
        className={cn(
          'flex h-16 items-center border-b px-4 lg:px-6',
          isCollapsed ? 'justify-center' : 'justify-between'
        )}
      >
        <Link href="/dashboard" className={cn(isCollapsed && 'hidden')}>
          <Logo />
        </Link>
        <Button variant="ghost" size="icon" onClick={toggleSidebar}>
          {isCollapsed ? <PanelRightClose /> : <PanelLeftClose />}
          <span className="sr-only">Toggle Sidebar</span>
        </Button>
      </div>
      <div className="flex flex-1 flex-col justify-between overflow-y-auto">
        <MainNav />
        <div className={cn('p-4 border-t', isCollapsed && 'p-2')}>
          <UserNav />
        </div>
      </div>
    </aside>
  );
}
