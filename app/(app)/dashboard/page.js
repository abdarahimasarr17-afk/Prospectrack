import { Header } from '@/components/layout/Header';
import { StatsCards } from '@/components/dashboard/StatsCards';
import { LatestProspectsTable } from '@/components/dashboard/LatestProspectsTable';
import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const userId = user?.id;

  if (!userId) return null;
  
  // Requêtes parallèles pour plus de performance
  const [prospectsResult, latestResult, remindersResult] = await Promise.all([
    supabase
      .from('prospects')
      .select('status, estimated_value_eur')
      .eq('user_id', userId),
    supabase
      .from('prospects')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(5),
    supabase
      .from('reminders')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('completed', false)
  ]);

  if (prospectsResult.error || latestResult.error || remindersResult.error) {
    console.error("Dashboard Supabase Error - Prospects:", prospectsResult.error);
    console.error("Dashboard Supabase Error - Latest:", latestResult.error);
    console.error("Dashboard Supabase Error - Reminders:", remindersResult.error);

    return (
      <div className="flex flex-col min-h-screen">
        <Header title="Dashboard" />
        <main className="flex-1 p-8 text-center text-red-500">
          Erreur lors du chargement des données depuis Supabase. Vérifiez votre configuration.
        </main>
      </div>
    );
  }

  const allProspects = prospectsResult.data || [];
  const activeProspects = allProspects.filter(p => !['perdu', 'signe'].includes(p.status));
  const pipelineValue = activeProspects.reduce((sum, p) => sum + (p.estimated_value_eur || 0), 0);
  const meetings = activeProspects.filter(p => p.status === 'rdv').length;
  
  const stats = {
    activeProspects: activeProspects.length,
    pipelineValue,
    meetings,
    toRemind: remindersResult.count || 0
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Dashboard" />
      
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div className="flex gap-4">
              <span className="text-sm text-emerald-600 font-medium flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                Données en temps réel
              </span>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-sm transition-colors text-center">
                Exports
              </button>
            </div>
          </div>

          <StatsCards stats={stats} />
          
          <div className="flex gap-6">
            <LatestProspectsTable prospects={latestResult.data || []} />
          </div>

        </div>
      </main>
    </div>
  );
}
