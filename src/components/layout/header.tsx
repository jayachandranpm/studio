'use client';

import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import MainNav from '@/components/main-nav';
import Logo from '@/components/logo';
import UserNav from '@/components/user-nav';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:static md:hidden md:px-0">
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
    </header>
  );
}
