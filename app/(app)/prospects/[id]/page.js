import { Header } from '@/components/layout/Header';
import { ProspectDetailClient } from '@/components/prospects/ProspectDetailClient';
import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function ProspectDetailPage({ params }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const userId = user?.id;

  if (!userId) return null;

  const prospectId = params.id;
  
  const [prospectResult, interactionsResult] = await Promise.all([
    supabase.from('prospects').select('*').eq('id', prospectId).eq('user_id', userId).single(),
    supabase.from('interactions').select('*').eq('prospect_id', prospectId).order('date', { ascending: false })
  ]);

  const prospect = prospectResult.data;
  const interactions = interactionsResult.data || [];

  if (prospectResult.error || !prospect) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header title="Prospect introuvable" />
        <main className="flex-1 p-8 text-center text-gray-500">
          Ce prospect n'existe pas ou a été supprimé.
          <br />
          <Link href="/prospects" className="text-indigo-600 hover:underline mt-4 inline-block">Retour à la liste</Link>
        </main>
      </div>
    );
  }

  return <ProspectDetailClient initialProspect={prospect} initialInteractions={interactions} userId={userId} />;
}
