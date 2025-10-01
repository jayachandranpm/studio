import Header from '@/components/layout/header';
import Sidebar from '@/components/layout/sidebar';
import SidebarProvider from '@/context/sidebar-context';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/40 text-foreground">
        <Sidebar />
        <div className="flex flex-1 flex-col">
          <Header />
          <main className="flex-1 p-4 pt-20 md:p-8 md:pt-8">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
