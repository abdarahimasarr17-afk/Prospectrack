import { Sidebar } from '@/components/layout/Sidebar';
import { LayoutProvider } from '@/app/context/LayoutContext';
import { createClient } from '@/lib/supabase/server';

export default async function AppLayout({ children }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <LayoutProvider>
      <div className="flex min-h-screen bg-slate-50 relative">
        <Sidebar userEmail={user?.email} />
        <div className="flex-1 flex flex-col min-w-0">
          {children}
        </div>
      </div>
    </LayoutProvider>
  );
}
