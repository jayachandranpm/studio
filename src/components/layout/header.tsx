'use client';

import { Menu, PanelLeftClose, PanelRightClose } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import MainNav from '@/components/main-nav';
import Logo from '@/components/logo';
import UserNav from '@/components/user-nav';
import { useSidebar } from '@/context/sidebar-context';

export default function Header() {
  const { isCollapsed, toggleSidebar } = useSidebar();
  
  const ToggleIcon = isCollapsed ? PanelRightClose : PanelLeftClose;

  return (
    <header className="fixed top-0 left-0 right-0 z-30 flex h-16 items-center border-b bg-background/95 px-4 backdrop-blur-sm md:relative md:left-auto md:h-auto md:border-none md:bg-transparent md:px-6 md:py-4">
      {/* Mobile Header */}
      <div className="flex items-center justify-between w-full md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="shrink-0">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="flex flex-col p-4">
            <div className="mb-8">
              <Logo />
            </div>
            <MainNav isMobile={true} />
          </SheetContent>
        </Sheet>
        <div className="flex items-center gap-4">
          <UserNav />
        </div>
      </div>

      {/* Desktop Header */}
      <div className="hidden md:flex items-center w-full">
         <Button variant="ghost" size="icon" onClick={toggleSidebar} className="mr-4">
            <ToggleIcon className="h-6 w-6" />
            <span className="sr-only">Toggle Sidebar</span>
        </Button>
        <div className="flex-1">
            {/* Search or other header elements can go here */}
        </div>
        <UserNav />
      </div>
    </header>
  );
}
