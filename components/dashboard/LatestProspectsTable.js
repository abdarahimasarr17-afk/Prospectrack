import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { MoreVertical } from 'lucide-react';

export function LatestProspectsTable({ prospects }) {
  return (
    <Card className="flex flex-col flex-1">
      <div className="flex justify-between items-center p-6 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900">Derniers prospects</h3>
        <button className="p-2 hover:bg-gray-50 rounded-lg text-gray-400">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-400 bg-gray-50 uppercase">
            <tr>
              <th className="px-6 py-4 font-medium">Prospect</th>
              <th className="px-6 py-4 font-medium">Secteur</th>
              <th className="px-6 py-4 font-medium text-right">Valeur</th>
              <th className="px-6 py-4 font-medium">Statut</th>
              <th className="px-6 py-4 font-medium">Date d'ajout</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {prospects.map((prospect) => (
              <tr key={prospect.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-900">{prospect.name}</span>
                    <span className="text-gray-500 text-xs">{prospect.email}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">{prospect.sector}</td>
                <td className="px-6 py-4 text-gray-900 font-medium text-right">
                  {prospect.estimated_value_eur.toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, " ")} €
                </td>
                <td className="px-6 py-4">
                  <Badge status={prospect.status} />
                </td>
                <td className="px-6 py-4 text-gray-500">
                  {new Date(prospect.created_at).toLocaleDateString('fr-FR', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric'
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-gray-100 flex justify-center">
        <button className="text-indigo-600 text-sm font-medium hover:text-indigo-700">
          Voir tous les prospects →
        </button>
      </div>
    </Card>
  );
}
