'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { CheckCircle2, AlertCircle, Clock, CalendarHeart, CalendarClock, ArrowRight } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export function RelancesClientView({ initialReminders }) {
  const [reminders, setReminders] = useState(initialReminders);
  const supabase = createClient();

  const completeReminder = async (id) => {
    // Optimistic UI update
    setReminders(prev => prev.filter(r => r.id !== id));
    
    // API request
    const { error } = await supabase
      .from('reminders')
      .update({ completed: true })
      .eq('id', id);

    if (error) {
      console.error("Erreur lors de la validation du rappel", error);
      // Fallback
      setReminders(initialReminders);
    }
  };

  const todayDateStr = new Date().toISOString().split('T')[0];

  const overdue = reminders.filter(r => r.due_date < todayDateStr).sort((a, b) => new Date(a.due_date) - new Date(b.due_date));
  const today = reminders.filter(r => r.due_date === todayDateStr);
  const upcoming = reminders.filter(r => r.due_date > todayDateStr).sort((a, b) => new Date(a.due_date) - new Date(b.due_date));

  const groupedUpcoming = upcoming.reduce((acc, reminder) => {
    if (!acc[reminder.due_date]) acc[reminder.due_date] = [];
    acc[reminder.due_date].push(reminder);
    return acc;
  }, {});

  const formatDate = (dateStr) => {
    const options = { weekday: 'long', day: 'numeric', month: 'long' };
    return new Date(dateStr).toLocaleDateString('fr-FR', options);
  };

  const ReminderCard = ({ reminder, isRed, isHighlighted }) => {
    const prospect = reminder.prospect; // Joined data
    if (!prospect) return null;

    let bgClass = "bg-white border-gray-200";
    if (isRed) bgClass = "bg-red-50/50 border-red-200";
    if (isHighlighted) bgClass = "bg-amber-50/50 border-amber-200";

    return (
      <div className={`rounded-xl border shadow-sm p-5 transition-all hover:shadow-md ${bgClass} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
        <div className="flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-bold text-gray-900 text-lg">{prospect.name}</h3>
            {prospect.company && <span className="text-sm font-medium text-gray-500">{prospect.company}</span>}
            <Badge status={prospect.status} className="text-xs px-2 py-0.5" />
          </div>
          <p className="text-gray-700 text-sm flex items-start gap-2">
            <span className="mt-0.5">↳</span>
            {reminder.note}
          </p>
        </div>
        
        <div className="flex flex-row sm:flex-col lg:flex-row items-center gap-3 w-full sm:w-auto mt-2 sm:mt-0">
          <button 
            onClick={() => completeReminder(reminder.id)}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-green-700 bg-green-100 rounded-lg transition-all duration-150 hover:bg-green-200 active:bg-green-300 active:scale-95"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span className="hidden sm:inline">Effectué</span>
            <span className="sm:hidden">OK</span>
          </button>
          <Link 
            href={`/prospects/${prospect.id}`}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg transition-all duration-150 hover:bg-gray-50 active:bg-black active:text-white active:border-black active:scale-95"
          >
            Détail
            <ArrowRight className="w-4 h-4 hidden sm:block" />
          </Link>
        </div>
      </div>
    );
  };

  const EmptyState = ({ icon: Icon, title, desc }) => (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center bg-white rounded-xl border border-dashed border-gray-300">
      <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-gray-400" />
      </div>
      <h3 className="text-sm font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-500 max-w-sm">{desc}</p>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      
      {overdue.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-red-600 mb-4">
            <AlertCircle className="w-5 h-5" />
            <h2 className="text-lg font-bold">En retard</h2>
            <span className="bg-red-100 text-red-700 py-0.5 px-2 rounded-full text-xs font-bold ml-2">
              {overdue.length}
            </span>
          </div>
          <div className="flex flex-col gap-3">
            {overdue.map(r => <ReminderCard key={r.id} reminder={r} isRed={true} />)}
          </div>
        </section>
      )}

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-600 mb-4">
          <Clock className="w-5 h-5" />
          <h2 className="text-lg font-bold">À relancer aujourd'hui</h2>
          <span className="bg-amber-100 text-amber-700 py-0.5 px-2 rounded-full text-xs font-bold ml-2">
            {today.length}
          </span>
        </div>
        {today.length > 0 ? (
          <div className="flex flex-col gap-3">
            {today.map(r => <ReminderCard key={r.id} reminder={r} isHighlighted={true} />)}
          </div>
        ) : (
          <EmptyState 
            icon={CalendarHeart} 
            title="Superbe !" 
            desc="Tu n'as aucune relance urgente pour aujourd'hui. Profites-en pour prospecter de nouvelles cibles." 
          />
        )}
      </section>

      <section className="space-y-6 pt-6 border-t border-gray-100">
        <div className="flex items-center gap-2 text-gray-800 mb-4">
          <CalendarClock className="w-5 h-5" />
          <h2 className="text-lg font-bold">À venir</h2>
          <span className="bg-gray-100 text-gray-700 py-0.5 px-2 rounded-full text-xs font-bold ml-2">
            {upcoming.length}
          </span>
        </div>
        
        {upcoming.length > 0 ? (
          <div className="space-y-8">
            {Object.entries(groupedUpcoming).map(([date, items]) => (
              <div key={date} className="space-y-3">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider capitalize">
                  {formatDate(date)}
                </h3>
                <div className="flex flex-col gap-3">
                  {items.map(r => <ReminderCard key={r.id} reminder={r} />)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState 
            icon={CalendarClock} 
            title="Calendrier dégagé" 
            desc="Aucune relance prévue pour les prochains jours. N'oublie pas d'en programmer lors de tes prochains contacts." 
          />
        )}
      </section>

    </div>
  );
}
