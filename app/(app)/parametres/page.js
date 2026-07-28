import { Header } from '@/components/layout/Header';
import { Settings, Bell, Lock, User } from 'lucide-react';

export default function ParametresPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Paramètres" />
      
      <main className="flex-1 p-4 lg:p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center mt-10">
            <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Settings className="w-8 h-8 text-indigo-400" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Paramètres de l'application</h2>
            <p className="text-gray-500 max-w-md mx-auto">
              Cette page est en cours de développement pour le MVP. Bientôt, tu pourras y configurer ton profil, 
              gérer tes préférences de notifications et connecter ta boîte e-mail.
            </p>
            
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="p-4 border border-dashed border-gray-300 rounded-lg opacity-60 cursor-not-allowed">
                <User className="w-5 h-5 text-gray-400 mb-2" />
                <h3 className="font-semibold text-gray-700 text-sm">Profil</h3>
                <p className="text-xs text-gray-500 mt-1">Gérer tes informations personnelles.</p>
              </div>
              <div className="p-4 border border-dashed border-gray-300 rounded-lg opacity-60 cursor-not-allowed">
                <Bell className="w-5 h-5 text-gray-400 mb-2" />
                <h3 className="font-semibold text-gray-700 text-sm">Notifications</h3>
                <p className="text-xs text-gray-500 mt-1">Configurer tes alertes de relance.</p>
              </div>
              <div className="p-4 border border-dashed border-gray-300 rounded-lg opacity-60 cursor-not-allowed">
                <Lock className="w-5 h-5 text-gray-400 mb-2" />
                <h3 className="font-semibold text-gray-700 text-sm">Sécurité</h3>
                <p className="text-xs text-gray-500 mt-1">Mot de passe et authentification.</p>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
