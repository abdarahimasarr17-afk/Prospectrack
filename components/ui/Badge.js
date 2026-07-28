const statusColors = {
  nouveau: 'bg-gray-100 text-gray-800',
  contacte: 'bg-blue-100 text-blue-800',
  relance: 'bg-orange-100 text-orange-800',
  rdv: 'bg-purple-100 text-purple-800',
  signe: 'bg-green-100 text-green-800',
  perdu: 'bg-red-100 text-red-800',
};

const statusLabels = {
  nouveau: 'Nouveau',
  contacte: 'Contacté',
  relance: 'Relancé',
  rdv: 'RDV',
  signe: 'Signé',
  perdu: 'Perdu',
};

export function Badge({ status, className = '' }) {
  const colorClass = statusColors[status] || statusColors.nouveau;
  const label = statusLabels[status] || status;

  return (
    <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${colorClass} ${className}`}>
      {label}
    </span>
  );
}
