'use client';

import Link from 'next/link';
import Logo from '@/components/logo';
import MainNav from '@/components/main-nav';
import UserNav from '@/components/user-nav';
import { useSidebar } from '@/context/sidebar-context';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { PanelLeftClose, PanelRightClose } from 'lucide-react';

export default function Sidebar() {
  const { isCollapsed, toggleSidebar } = useSidebar();
  
  return (
    <>
      {/* Mobile Sidebar (handled by Sheet in Header) */}

      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 hidden flex-col border-r bg-background transition-all duration-300 ease-in-out md:flex',
          isCollapsed ? 'w-20' : 'w-64'
        )}
      >
        <div
          className={cn(
            'flex h-16 items-center border-b px-6',
            isCollapsed ? 'justify-center' : 'justify-between'
          )}
        >
          <Link href="/dashboard" className={cn(isCollapsed && 'hidden')}>
            <Logo />
          </Link>
           <Button variant="ghost" size="icon" onClick={toggleSidebar} className={cn(!isCollapsed && 'hidden')}>
            <PanelRightClose className="h-6 w-6" />
            <span className="sr-only">Expand Sidebar</span>
          </Button>
        </div>
        <div className="flex flex-1 flex-col justify-between overflow-y-auto">
          <MainNav />
          <div className={cn('p-4 border-t', isCollapsed && 'p-2')}>
            <UserNav />
          </div>
        </div>
      </aside>
       <div
        className={cn(
          'hidden transition-all duration-300 ease-in-out md:block',
          isCollapsed ? 'pl-20' : 'pl-64'
        )}
      />
    </>
  );
}
