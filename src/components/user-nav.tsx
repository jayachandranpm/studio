'use client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { User, Settings, LogOut } from 'lucide-react';
import { useSidebar } from '@/context/sidebar-context';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function UserNav() {
  const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');
  const { isCollapsed } = useSidebar();

  if (isCollapsed) {
    return (
       <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-10 w-10 rounded-full">
            <Avatar className="h-10 w-10">
              {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User avatar" data-ai-hint={userAvatar.imageHint} />}
              <AvatarFallback>VB</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
            <UserMenuContent />
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }

  return (
     <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-3 w-full justify-start p-2 rounded-lg text-left">
                <Avatar className="h-10 w-10">
                    {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User avatar" data-ai-hint={userAvatar.imageHint} />}
                    <AvatarFallback>VB</AvatarFallback>
                </Avatar>
                <div className="flex flex-col space-y-1 text-sm">
                    <p className="font-medium leading-none">Visionary User</p>
                    <p className="text-xs leading-none text-muted-foreground">
                    user@visionary.bi
                    </p>
                </div>
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
             <UserMenuContent />
        </DropdownMenuContent>
    </DropdownMenu>
  );
}


const UserMenuContent = () => (
    <>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">Visionary User</p>
            <p className="text-xs leading-none text-muted-foreground">
              user@visionary.bi
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <Link href="/settings"><DropdownMenuItem>
            <User className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </DropdownMenuItem></Link>
          <Link href="/settings"><DropdownMenuItem>
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </DropdownMenuItem></Link>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
    </>
)
