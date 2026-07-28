import { MessageSquare, Phone, Calendar, FileText, CheckCircle } from 'lucide-react';

const TYPE_CONFIG = {
  message_envoye: { icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-100' },
  reponse_recue: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' },
  appel: { icon: Phone, color: 'text-purple-600', bg: 'bg-purple-100' },
  rdv: { icon: Calendar, color: 'text-orange-600', bg: 'bg-orange-100' },
  note: { icon: FileText, color: 'text-gray-600', bg: 'bg-gray-100' }
};

const TYPE_LABELS = {
  message_envoye: 'Message envoyé',
  reponse_recue: 'Réponse reçue',
  appel: 'Appel',
  rdv: 'Rendez-vous',
  note: 'Note'
};

export function InteractionTimeline({ interactions }) {
  if (interactions.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 text-sm">
        Aucune interaction enregistrée pour le moment.
      </div>
    );
  }

  return (
    <div className="relative border-l border-gray-200 ml-4 space-y-6 pb-4">
      {interactions.map((interaction) => {
        const config = TYPE_CONFIG[interaction.type] || TYPE_CONFIG.note;
        const Icon = config.icon;
        
        return (
          <div key={interaction.id} className="relative pl-6">
            <span className={`absolute -left-3 top-1 flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-white ${config.bg}`}>
              <Icon className={`h-3 w-3 ${config.color}`} />
            </span>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-900">
                  {TYPE_LABELS[interaction.type]}
                </span>
                <span className="text-xs text-gray-400">
                  {new Date(interaction.date).toLocaleString('fr-FR', {
                    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit'
                  })}
                </span>
              </div>
              {interaction.note && (
                <p className="mt-1 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg border border-gray-100">
                  {interaction.note}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
