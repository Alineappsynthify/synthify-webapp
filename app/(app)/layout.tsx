import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';

export const dynamic = 'force-dynamic';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar />
      <main className="ml-60 mt-[72px]">
        {children}
      </main>
    </div>
  );
}
