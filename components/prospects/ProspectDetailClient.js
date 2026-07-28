'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { InteractionTimeline } from '@/components/prospects/InteractionTimeline';
import { Badge } from '@/components/ui/Badge';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { 
  ArrowLeft, 
  Trash2, 
  Edit, 
  Bot, 
  CalendarClock, 
  Mail, 
  Phone, 
  Building,
  Copy,
  Check,
  ChevronDown
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

const LinkedinIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export function ProspectDetailClient({ initialProspect, initialInteractions, userId }) {
  const router = useRouter();
  const supabase = createClient();
  
  const [prospect, setProspect] = useState(initialProspect);
  const [interactions, setInteractions] = useState(initialInteractions);

  const [newInteractionType, setNewInteractionType] = useState('note');
  const [newInteractionNote, setNewInteractionNote] = useState('');
  const [interactionDate, setInteractionDate] = useState(() => new Date().toISOString().split('T')[0]);

  // AI State
  const [showAiPanel, setShowAiPanel] = useState(false);
  const [aiChannel, setAiChannel] = useState('linkedin');
  const [aiTone, setAiTone] = useState('direct');
  const [aiVariants, setAiVariants] = useState([]);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiError, setAiError] = useState('');
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleGenerateAiMessage = async () => {
    setIsGeneratingAi(true);
    setAiError('');
    setAiVariants([]);
    setCopiedIndex(null);
    
    try {
      const response = await fetch('/api/generer-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prospect,
          canal: aiChannel,
          ton: aiTone
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de la génération.');
      }

      setAiVariants(data.variantes);
    } catch (err) {
      setAiError(err.message);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleDelete = async () => {
    if (confirm("Es-tu sûr de vouloir supprimer ce prospect ? Cette action est irréversible.")) {
      await supabase.from('prospects').delete().eq('id', prospect.id);
      router.push('/prospects');
      router.refresh();
    }
  };

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setProspect(prev => ({ ...prev, status: newStatus }));
    
    await supabase.from('prospects').update({ status: newStatus }).eq('id', prospect.id);
    router.refresh();
  };

  const handleAddInteraction = async (e) => {
    e.preventDefault();
    if (!newInteractionNote.trim() && newInteractionType === 'note') return;
    
    let dateObj = new Date();
    if (interactionDate !== dateObj.toISOString().split('T')[0]) {
       dateObj = new Date(interactionDate + 'T12:00:00Z');
    }

    const newInteraction = {
      prospect_id: prospect.id,
      user_id: userId,
      type: newInteractionType,
      note: newInteractionNote,
      date: dateObj.toISOString()
    };

    // UI optimiste
    const tempId = Date.now().toString();
    setInteractions([{ ...newInteraction, id: tempId }, ...interactions].sort((a, b) => new Date(b.date) - new Date(a.date)));
    setNewInteractionNote('');

    const { data, error } = await supabase.from('interactions').insert([newInteraction]).select();
    if (!error && data) {
      setInteractions(prev => prev.map(i => i.id === tempId ? data[0] : i).sort((a, b) => new Date(b.date) - new Date(a.date)));
    }
    router.refresh();
  };

  const handleAddReminder = async (days) => {
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + days);
    
    const { error } = await supabase.from('reminders').insert([{
      prospect_id: prospect.id,
      user_id: userId,
      note: `Relancer ${prospect.name}`,
      due_date: dueDate.toISOString(),
      completed: false
    }]);

    if (!error) {
      alert(`Rappel programmé pour dans ${days} jours.`);
      router.refresh();
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Détail du Prospect" />
      
      <main className="flex-1 p-4 lg:p-8">
        <div className="max-w-6xl mx-auto">
          
          <div className="flex items-center justify-between mb-6">
            <Link href="/prospects" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Retour au pipeline
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            <div className="lg:col-span-2 space-y-6">
              
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{prospect.name}</h2>
                    {prospect.company && (
                      <div className="flex items-center gap-2 text-gray-500 mt-1">
                        <Building className="w-4 h-4" />
                        <span className="text-sm font-medium">{prospect.company}</span>
                      </div>
                    )}
                  </div>
                  <Badge status={prospect.status} className="text-sm px-3 py-1" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div className="space-y-4 text-sm text-gray-600">
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-gray-400" />
                      {prospect.email ? (
                        <a href={`mailto:${prospect.email}`} className="hover:text-indigo-600">{prospect.email}</a>
                      ) : (
                        <span className="text-gray-400 italic">Email non renseigné</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-gray-400" />
                      {prospect.phone ? (
                        <a href={`tel:${prospect.phone}`} className="hover:text-indigo-600">{prospect.phone}</a>
                      ) : (
                        <span className="text-gray-400 italic">Tél non renseigné</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <LinkedinIcon className="w-4 h-4 text-gray-400" />
                      {prospect.linkedin_url ? (
                        <a href={prospect.linkedin_url} target="_blank" rel="noreferrer" className="hover:text-indigo-600 truncate">
                          Profil LinkedIn
                        </a>
                      ) : (
                        <span className="text-gray-400 italic">LinkedIn non renseigné</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex flex-col justify-center bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Valeur Estimée</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {prospect.estimated_value_eur?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} €
                    </p>
                    <p className="text-sm text-gray-500 mt-2 font-medium">Secteur: {prospect.sector || 'Non défini'}</p>
                  </div>
                </div>
                
                {prospect.notes && (
                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Notes & Contexte</p>
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">{prospect.notes}</p>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <h3 className="font-semibold text-gray-900 mb-6">Historique des interactions</h3>
                <InteractionTimeline interactions={interactions} />
                
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <h4 className="font-medium text-sm text-gray-900 mb-4">Ajouter une interaction</h4>
                  <form onSubmit={handleAddInteraction} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Select 
                        value={newInteractionType}
                        onChange={(e) => setNewInteractionType(e.target.value)}
                        options={[
                          { value: 'note', label: 'Note interne' },
                          { value: 'message_envoye', label: 'Message envoyé' },
                          { value: 'reponse_recue', label: 'Réponse reçue' },
                          { value: 'appel', label: 'Appel téléphonique' },
                          { value: 'rdv', label: 'Rendez-vous' }
                        ]}
                      />
                      <input 
                        type="date"
                        className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        value={interactionDate}
                        onChange={(e) => setInteractionDate(e.target.value)}
                      />
                    </div>
                    <Textarea 
                      placeholder="Détails de l'interaction (facultatif si appel/RDV)..."
                      rows={2}
                      value={newInteractionNote}
                      onChange={(e) => setNewInteractionNote(e.target.value)}
                    />
                    <div className="flex justify-end">
                      <button 
                        type="submit"
                        className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg shadow-sm transition-all duration-150 hover:bg-indigo-700 active:bg-black active:scale-95"
                      >
                        Enregistrer
                      </button>
                    </div>
                  </form>
                </div>
              </div>

            </div>

            <div className="lg:col-span-1 space-y-6">
              
              <div className="bg-gradient-to-br from-indigo-50 to-white rounded-xl border border-indigo-100 shadow-sm p-6 space-y-5">
                <h3 className="font-semibold text-gray-900 text-sm">Actions Rapides</h3>
                
                <div>
                  {!showAiPanel ? (
                    <button 
                      onClick={() => setShowAiPanel(true)}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm transition-all duration-150 active:scale-95"
                    >
                      <Bot className="w-4 h-4" />
                      Générer message IA
                    </button>
                  ) : (
                    <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="text-xs font-medium text-gray-500">Canal</label>
                          <select 
                            className="w-full px-2 py-1.5 bg-white border border-gray-200 rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                            value={aiChannel}
                            onChange={(e) => setAiChannel(e.target.value)}
                          >
                            <option value="linkedin">LinkedIn</option>
                            <option value="email">Email</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-medium text-gray-500">Ton</label>
                          <select 
                            className="w-full px-2 py-1.5 bg-white border border-gray-200 rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                            value={aiTone}
                            onChange={(e) => setAiTone(e.target.value)}
                          >
                            <option value="direct">Direct</option>
                            <option value="chaleureux">Chaleureux</option>
                            <option value="expert">Expert</option>
                          </select>
                        </div>
                      </div>
                      
                      <button 
                        onClick={handleGenerateAiMessage}
                        disabled={isGeneratingAi}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-indigo-700 bg-indigo-100 hover:bg-indigo-200 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isGeneratingAi ? "Génération..." : "Générer les variantes"}
                      </button>
                    </div>
                  )}

                  {/* État de chargement (Skeleton) */}
                  {isGeneratingAi && (
                    <div className="mt-4 space-y-3">
                      <div className="animate-pulse bg-gray-200 h-24 rounded-lg w-full"></div>
                      <div className="animate-pulse bg-gray-200 h-24 rounded-lg w-full"></div>
                    </div>
                  )}

                  {/* Gestion d'erreur */}
                  {aiError && !isGeneratingAi && (
                    <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-600 font-medium">
                      ⚠️ {aiError}
                    </div>
                  )}

                  {/* Affichage des variantes */}
                  {!isGeneratingAi && aiVariants.length > 0 && (
                    <div className="mt-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                      <p className="text-xs font-medium text-gray-500 uppercase">Propositions :</p>
                      {aiVariants.map((variant, index) => (
                        <div key={index} className="p-3 bg-white border border-indigo-100 rounded-lg shadow-sm relative group">
                          <span className="absolute -top-2 -left-2 w-5 h-5 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full flex items-center justify-center border border-white">
                            {index + 1}
                          </span>
                          <p className="text-sm text-gray-700 whitespace-pre-wrap mt-1">{variant}</p>
                          <button 
                            onClick={() => copyToClipboard(variant, index)}
                            className="absolute top-2 right-2 p-1.5 bg-gray-50 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-md border border-gray-200 shadow-sm transition-colors"
                            title="Copier le message"
                          >
                            {copiedIndex === index ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2 pt-2 border-t border-indigo-100/50 mt-4">
                  <label className="text-xs font-medium text-gray-500">Changer le statut</label>
                  <select 
                    className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    value={prospect.status}
                    onChange={handleStatusChange}
                  >
                    <option value="nouveau">Nouveau</option>
                    <option value="contacte">Contacté</option>
                    <option value="relance">Relancé</option>
                    <option value="rdv">RDV</option>
                    <option value="signe">Signé</option>
                    <option value="perdu">Perdu</option>
                  </select>
                </div>

                <div className="pt-4 border-t border-indigo-100/50 space-y-3">
                  <label className="text-xs font-medium text-gray-500">Programmer un rappel</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => handleAddReminder(3)} className="flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-gray-700 bg-white border border-gray-200 rounded-lg transition-all duration-150 hover:bg-gray-50 active:bg-black active:text-white active:border-black active:scale-95">
                      J+3
                    </button>
                    <button onClick={() => handleAddReminder(7)} className="flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-gray-700 bg-white border border-gray-200 rounded-lg transition-all duration-150 hover:bg-gray-50 active:bg-black active:text-white active:border-black active:scale-95">
                      J+7
                    </button>
                  </div>
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg transition-all duration-150 hover:bg-gray-50 active:bg-black active:text-white active:border-black active:scale-95">
                    <CalendarClock className="w-4 h-4" />
                    Date personnalisée
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-3">
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg transition-all duration-150 hover:bg-gray-50 active:bg-black active:text-white active:border-black active:scale-95">
                  <Edit className="w-4 h-4" />
                  Modifier prospect
                </button>
                <button 
                  onClick={handleDelete}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-white border border-red-200 rounded-lg transition-all duration-150 hover:bg-red-50 active:bg-black active:text-white active:border-black active:scale-95"
                >
                  <Trash2 className="w-4 h-4" />
                  Supprimer prospect
                </button>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
