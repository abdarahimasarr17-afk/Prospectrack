'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ProspectTable } from '@/components/prospects/ProspectTable';
import { PipelineBoard } from '@/components/prospects/PipelineBoard';
import { LayoutList, Kanban, Plus } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export function ProspectsClientView({ initialProspects }) {
  const [view, setView] = useState('pipeline');
  const [prospects, setProspects] = useState(initialProspects);
  const supabase = createClient();

  const handleUpdateStatus = async (id, newStatus) => {
    // Optimistic UI update
    setProspects(prev => prev.map(p => p.id === id ? { ...p, status: newStatus } : p));
    
    // API request
    const { error } = await supabase
      .from('prospects')
      .update({ status: newStatus })
      .eq('id', id);

    if (error) {
      console.error("Erreur lors de la mise à jour du statut", error);
      // Fallback
      setProspects(initialProspects);
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto w-full flex-1 flex flex-col min-h-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div className="flex bg-white border border-gray-200 rounded-lg p-1 shadow-sm w-full sm:w-auto">
          <button 
            onClick={() => setView('pipeline')}
            className={`flex-1 sm:flex-none justify-center flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              view === 'pipeline' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <Kanban className="w-4 h-4" />
            Pipeline
          </button>
          <button 
            onClick={() => setView('table')}
            className={`flex-1 sm:flex-none justify-center flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              view === 'table' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <LayoutList className="w-4 h-4" />
            Liste
          </button>
        </div>

        <Link 
          href="/prospects/nouveau"
          className="flex items-center justify-center w-full sm:w-auto gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouveau Prospect
        </Link>
      </div>

      <div className="flex-1 min-h-0">
        {view === 'pipeline' ? (
          <PipelineBoard prospects={prospects} onUpdateStatus={handleUpdateStatus} />
        ) : (
          <ProspectTable prospects={prospects} />
        )}
      </div>
    </div>
  );
}
