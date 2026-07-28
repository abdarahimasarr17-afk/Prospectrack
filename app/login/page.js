'use client';
import { useState } from 'react';
import { login, signup } from './actions';
import { Bot, Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/Input';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (formData) => {
    setIsLoading(true);
    setError('');
    
    const action = isLogin ? login : signup;
    const res = await action(formData);
    
    if (res?.error) {
      setError(res.error);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md">
        
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600 text-white mb-6 shadow-lg shadow-indigo-600/20">
            <Bot className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">
            ProspecTrack
          </h1>
          <p className="text-gray-500 font-medium">
            {isLogin ? 'Connectez-vous à votre espace' : 'Créez votre espace de travail'}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-8">
          <form action={handleSubmit} className="space-y-6">
            
            {error && (
              <div className="p-4 rounded-xl bg-red-50 text-red-600 text-sm font-medium border border-red-100 flex items-start gap-3">
                <span className="mt-0.5">⚠️</span>
                <span>{error === 'Invalid login credentials' ? 'Email ou mot de passe incorrect' : error}</span>
              </div>
            )}

            <div className="space-y-4">
              <Input
                label="Adresse Email"
                name="email"
                type="email"
                placeholder="vous@entreprise.com"
                required
                icon={<Mail className="w-5 h-5 text-gray-400" />}
              />
              
              <Input
                label="Mot de passe"
                name="password"
                type="password"
                placeholder="••••••••"
                required
                icon={<Lock className="w-5 h-5 text-gray-400" />}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-600/20 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  {isLogin ? 'Se connecter' : 'Créer mon compte'}
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <button
              type="button"
              onClick={() => { setIsLogin(!isLogin); setError(''); }}
              className="text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors"
            >
              {isLogin ? "Pas encore de compte ? S'inscrire" : "Déjà un compte ? Se connecter"}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
