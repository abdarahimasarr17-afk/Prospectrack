'use client';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Header } from '@/components/layout/Header';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { createClient } from '@/lib/supabase/client';
import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const prospectSchema = z.object({
  name: z.string().min(2, "Le nom est requis (min 2 caractères)"),
  company: z.string().optional(),
  sector: z.string().optional(),
  linkedin_url: z.string().url("URL invalide").optional().or(z.literal('')),
  email: z.string().email("Email invalide").optional().or(z.literal('')),
  phone: z.string().optional(),
  estimated_value_eur: z.coerce.number().min(0, "La valeur doit être positive").default(0),
  notes: z.string().optional()
});

const SECTORS = [
  { value: 'BTP', label: 'BTP' },
  { value: 'Digital', label: 'Digital' },
  { value: 'Conseil', label: 'Conseil' },
  { value: 'Retail', label: 'Retail' },
  { value: 'Logistique', label: 'Logistique' },
  { value: 'Autre', label: 'Autre' }
];

export default function NouveauProspectPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const supabase = createClient();
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(prospectSchema),
    defaultValues: {
      estimated_value_eur: 0
    }
  });

  const onSubmit = async (data, event) => {
    setIsSubmitting(true);
    const action = event.nativeEvent.submitter.dataset.action;
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      alert("Vous devez être connecté pour faire cela.");
      setIsSubmitting(false);
      return;
    }

    const { error } = await supabase.from('prospects').insert([{
      ...data,
      user_id: user.id,
      status: 'nouveau'
    }]);

    setIsSubmitting(false);

    if (error) {
      alert("Erreur lors de l'enregistrement du prospect.");
      console.error(error);
      return;
    }
    
    router.refresh(); // Important for updating SSR pages
    
    if (action === 'save-and-add') {
      reset();
    } else {
      router.push('/prospects');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Nouveau Prospect" />
      
      <main className="flex-1 p-8">
        <div className="max-w-3xl mx-auto">
          
          <div className="mb-6">
            <Link href="/prospects" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Retour au pipeline
            </Link>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input 
                  label="Nom complet *"
                  placeholder="Jean Dupont"
                  error={errors.name?.message}
                  {...register('name')}
                />
                
                <Input 
                  label="Entreprise"
                  placeholder="Tech Solutions"
                  error={errors.company?.message}
                  {...register('company')}
                />
                
                <Select 
                  label="Secteur d'activité"
                  options={SECTORS}
                  error={errors.sector?.message}
                  {...register('sector')}
                />
                
                <Input 
                  label="Valeur estimée (€)"
                  type="number"
                  placeholder="2500"
                  error={errors.estimated_value_eur?.message}
                  {...register('estimated_value_eur')}
                />
              </div>

              <div className="border-t border-gray-100 pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input 
                  label="Email"
                  type="email"
                  placeholder="jean@example.com"
                  error={errors.email?.message}
                  {...register('email')}
                />
                
                <Input 
                  label="Téléphone"
                  placeholder="06 12 34 56 78"
                  error={errors.phone?.message}
                  {...register('phone')}
                />
                
                <div className="md:col-span-2">
                  <Input 
                    label="URL LinkedIn"
                    placeholder="https://linkedin.com/in/jeandupont"
                    error={errors.linkedin_url?.message}
                    {...register('linkedin_url')}
                  />
                </div>
              </div>

              <div className="border-t border-gray-100 pt-6">
                <Textarea 
                  label="Notes"
                  placeholder="Contexte, besoins spécifiques..."
                  rows={4}
                  error={errors.notes?.message}
                  {...register('notes')}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => router.push('/prospects')}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 shadow-sm transition-colors"
                >
                  Annuler
                </button>
                <button 
                  type="submit"
                  data-action="save-and-add"
                  className="px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors"
                >
                  Sauvegarder et ajouter un autre
                </button>
                <button 
                  type="submit"
                  data-action="save"
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-sm transition-colors"
                >
                  Sauvegarder
                </button>
              </div>

            </form>
          </div>

        </div>
      </main>
    </div>
  );
}
