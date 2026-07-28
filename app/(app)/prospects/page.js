import { Header } from '@/components/layout/Header';
import { ProspectsClientView } from '@/components/prospects/ProspectsClientView';
import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function ProspectsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const userId = user?.id;

  if (!userId) return null;
  
  const { data: prospects, error } = await supabase
    .from('prospects')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header title="Prospects" />
        <main className="flex-1 p-8 text-center text-red-500">
          Erreur lors du chargement des prospects.
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Prospects" />
      
      <main className="flex-1 p-8 overflow-hidden flex flex-col">
        <ProspectsClientView initialProspects={prospects || []} />
      </main>
    </div>
  );
}
