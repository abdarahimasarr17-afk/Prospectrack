import { Header } from '@/components/layout/Header';
import { RelancesClientView } from '@/components/prospects/RelancesClientView';
import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function RelancesPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const userId = user?.id;

  if (!userId) return null;

  // Fetch reminders and join with prospects table to get prospect details
  const { data: reminders, error } = await supabase
    .from('reminders')
    .select(`
      *,
      prospect:prospects(id, name, company, status)
    `)
    .eq('user_id', userId)
    .eq('completed', false);

  if (error) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header title="Relances" />
        <main className="flex-1 p-8 text-center text-red-500">
          Erreur lors du chargement des relances.
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Relances" />
      <main className="flex-1 p-4 lg:p-8">
        <RelancesClientView initialReminders={reminders || []} />
      </main>
    </div>
  );
}
