import { useState } from 'react';
import { useRouter } from 'next/navigation';

const COLUMNS = [
  { id: 'nouveau', label: 'Nouveau', color: 'bg-gray-100 text-gray-700 border-gray-200' },
  { id: 'contacte', label: 'Contacté', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  { id: 'relance', label: 'Relancé', color: 'bg-orange-100 text-orange-700 border-orange-200' },
  { id: 'rdv', label: 'RDV', color: 'bg-purple-100 text-purple-700 border-purple-200' },
  { id: 'signe', label: 'Signé', color: 'bg-green-100 text-green-700 border-green-200' },
  { id: 'perdu', label: 'Perdu', color: 'bg-red-100 text-red-700 border-red-200' }
];

export function PipelineBoard({ prospects, onUpdateStatus }) {
  const router = useRouter();
  const [draggedId, setDraggedId] = useState(null);

  const handleDragStart = (e, id) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, status) => {
    e.preventDefault();
    if (draggedId) {
      onUpdateStatus(draggedId, status);
      setDraggedId(null);
    }
  };

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 h-[calc(100vh-220px)]">
      {COLUMNS.map(col => {
        const colProspects = prospects.filter(p => p.status === col.id);
        const colTotal = colProspects.reduce((sum, p) => sum + (p.estimated_value_eur || 0), 0);
        // On extrait juste la couleur de fond pour l'entête
        const bgClass = col.color.split(' ')[0];
        const textClass = col.color.split(' ')[1];

        return (
          <div 
            key={col.id}
            className="flex flex-col min-w-[280px] w-[280px] bg-gray-50/50 rounded-xl border border-gray-100"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, col.id)}
          >
            <div className={`p-3 border-b border-gray-100 rounded-t-xl ${bgClass} bg-opacity-40`}>
              <div className="flex justify-between items-center mb-1">
                <h3 className={`font-semibold text-sm ${textClass}`}>{col.label}</h3>
                <span className="text-xs font-medium bg-white px-2 py-0.5 rounded-full shadow-sm text-gray-500">
                  {colProspects.length}
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium">
                {colTotal.toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, " ")} €
              </p>
            </div>
            
            <div className="flex-1 p-2 space-y-2 overflow-y-auto">
              {colProspects.map(p => (
                <div
                  key={p.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, p.id)}
                  onClick={() => router.push(`/prospects/${p.id}`)}
                  className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm cursor-grab active:cursor-grabbing hover:border-indigo-300 transition-colors"
                >
                  <h4 className="font-semibold text-gray-900 text-sm mb-1">{p.name}</h4>
                  <p className="text-xs text-gray-500 mb-2 truncate">{p.company || 'Sans entreprise'}</p>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-medium text-gray-900">
                      {p.estimated_value_eur?.toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, " ")} €
                    </span>
                    <select 
                      className="text-gray-400 bg-transparent outline-none cursor-pointer hover:text-gray-600 max-w-[90px]"
                      value={p.status}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => onUpdateStatus(p.id, e.target.value)}
                    >
                      {COLUMNS.map(c => (
                        <option key={c.id} value={c.id}>{c.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
