import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/Badge';

export function ProspectTable({ prospects }) {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  
  const filtered = prospects.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                        (p.company && p.company.toLowerCase().includes(search.toLowerCase()));
    const matchStatus = statusFilter ? p.status === statusFilter : true;
    return matchSearch && matchStatus;
  });

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
      <div className="p-4 border-b border-gray-100 flex gap-4 bg-gray-50/50">
        <input 
          type="text"
          placeholder="Rechercher (nom, entreprise)..."
          className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm flex-1 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select 
          className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
        >
          <option value="">Tous les statuts</option>
          <option value="nouveau">Nouveau</option>
          <option value="contacte">Contacté</option>
          <option value="relance">Relancé</option>
          <option value="rdv">RDV</option>
          <option value="signe">Signé</option>
          <option value="perdu">Perdu</option>
        </select>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-400 bg-white uppercase border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 font-medium">Prospect</th>
              <th className="px-6 py-4 font-medium">Secteur</th>
              <th className="px-6 py-4 font-medium text-right">Valeur</th>
              <th className="px-6 py-4 font-medium">Statut</th>
              <th className="px-6 py-4 font-medium">Date d'ajout</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((prospect) => (
              <tr 
                key={prospect.id} 
                onClick={() => router.push(`/prospects/${prospect.id}`)}
                className="hover:bg-gray-50/50 transition-colors cursor-pointer"
              >
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-900">{prospect.name}</span>
                    <span className="text-gray-500 text-xs">{prospect.company || 'Sans entreprise'}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">{prospect.sector}</td>
                <td className="px-6 py-4 text-gray-900 font-medium text-right">
                  {prospect.estimated_value_eur?.toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, " ")} €
                </td>
                <td className="px-6 py-4">
                  <Badge status={prospect.status} />
                </td>
                <td className="px-6 py-4 text-gray-500">
                  {new Date(prospect.created_at).toLocaleDateString('fr-FR')}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                  Aucun prospect trouvé.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
