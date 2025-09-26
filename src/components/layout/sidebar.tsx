import Logo from '@/components/logo';
import MainNav from '@/components/main-nav';
import UserNav from '@/components/user-nav';

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 flex-col border-r bg-card md:flex">
      <div className="flex h-16 items-center justify-between border-b px-6">
        <Logo />
      </div>
      <div className="flex flex-1 flex-col justify-between overflow-y-auto">
        <MainNav />
        <div className="p-4 border-t">
          <UserNav />
        </div>
      </div>
    </aside>
  );
}
