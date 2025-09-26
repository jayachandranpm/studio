import Header from '@/components/layout/header';
import Sidebar from '@/components/layout/sidebar';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      <Sidebar />
      <main className="flex flex-1 flex-col transition-[margin-left] duration-300 ease-in-out md:ml-64">
        <Header />
        <div className="flex-1 p-4 pt-20 md:p-8 md:pt-8">
          {children}
        </div>
      </main>
    </div>
  );
}
