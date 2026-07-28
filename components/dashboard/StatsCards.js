import { Card } from '@/components/ui/Card';
import { Users, TrendingUp, Calendar, AlertCircle } from 'lucide-react';

export function StatsCards({ stats }) {
  const items = [
    {
      title: 'Prospects Actifs',
      value: stats.activeProspects,
      trend: '+12%',
      trendUp: true,
      icon: Users,
      description: 'vs le mois dernier'
    },
    {
      title: 'Valeur du Pipeline',
      value: `${stats.pipelineValue.toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, " ")} €`,
      trend: '+5%',
      trendUp: true,
      icon: TrendingUp,
      description: 'vs le mois dernier'
    },
    {
      title: 'RDV Obtenus',
      value: stats.meetings,
      trend: '+2',
      trendUp: true,
      icon: Calendar,
      description: 'cette semaine'
    },
    {
      title: 'À Relancer',
      value: stats.toRemind,
      trend: 'Aujourd\'hui',
      trendUp: false,
      icon: AlertCircle,
      description: 'actions requises',
      alert: true
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <Card key={i} className="p-6 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2 text-gray-600 font-medium text-sm">
                <div className="p-2 bg-gray-50 rounded-lg">
                  <Icon className="w-5 h-5 text-gray-700" />
                </div>
                {item.title}
              </div>
              <div className="w-4 h-4 text-gray-400">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
              </div>
            </div>
            
            <div className="flex items-end gap-3 mb-2">
              <h2 className="text-3xl font-bold text-gray-900">{item.value}</h2>
              <span className={`text-xs font-semibold px-2 py-1 rounded-md mb-1 ${
                item.alert 
                  ? 'bg-orange-100 text-orange-700' 
                  : item.trendUp 
                    ? 'bg-emerald-100 text-emerald-700' 
                    : 'bg-red-100 text-red-700'
              }`}>
                {item.trend}
              </span>
            </div>
            <p className="text-sm text-gray-400">{item.description}</p>
          </Card>
        );
      })}
    </div>
  );
}
