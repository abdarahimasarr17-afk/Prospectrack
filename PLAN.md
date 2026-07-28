# Plan — SaaS de prospection commerciale pour freelances & petites agences

## Contexte

Construction d'un mini-CRM de prospection commerciale (SaaS) destiné aux freelances et petites agences digitales, pour piloter leur pipeline commercial : suivi des prospects, relances, interactions, et génération de messages de prospection par IA. Projet greenfield, construit dans `D:\LE BUREAU\CODE\app_crm` (séparé du portfolio existant).

Décisions confirmées :
- Compte individuel (pas de notion d'équipe/workspace pour l'instant)
- Interface en français
- Claude Sonnet 5 pour la génération IA
- **JavaScript, pas TypeScript** — l'utilisateur maîtrise déjà React en JS et veut consolider ces bases avant d'ajouter la couche typage
- **Composants Tailwind écrits à la main**, pas de librairie UI (shadcn/ui écarté) — objectif d'apprentissage : comprendre ce qu'on construit plutôt que d'assembler des primitives toutes faites
- **Pas de suite de tests automatisée pour l'instant** (Vitest/Playwright écartés) — tests manuels le temps de consolider les fondamentaux

C'est le premier projet full-stack de l'utilisateur. Priorité à la compréhension en profondeur plutôt qu'à la vitesse de livraison — le code doit rester lisible et pédagogique, pas seulement fonctionnel.

Le développement suit strictement les 7 phases demandées : UI avec captures d'écran → interactivité locale → Supabase DB → Auth → génération IA → landing page → passage final sécurité/tests manuels/déploiement. Les captures d'écran d'inspiration UX seront fournies par l'utilisateur — la Phase A pose une base de composants Tailwind propre, sans figer le design final.

## Stack technique

- **Framework** : Next.js 14 (App Router, **JavaScript** — fichiers `.js`/`.jsx`, Server Components + Server Actions)
- **UI** : Tailwind CSS pur — composants (`Button`, `Input`, `Select`, `Card`, `Badge`, `Modal`, `Textarea`...) écrits à la main dans `components/ui/`, pas de librairie tierce
- **Formulaires/validation** : react-hook-form + zod (zod reste utile en JS pur pour la validation runtime, indépendamment du typage statique)
- **Dates** : date-fns (calcul des relances J+3 / J+7 / date personnalisée)
- **Base de données/Auth** : Supabase (Postgres + Auth + Row Level Security), package `@supabase/ssr` pour le pattern cookies App Router
- **IA** : `@anthropic-ai/sdk`, modèle `claude-sonnet-5`, appelé uniquement depuis une route API serveur (`ANTHROPIC_API_KEY` jamais exposée au client)
- **Tests** : tests manuels via checklist à chaque phase (pas de suite automatisée pour l'instant — pourra être ajoutée plus tard une fois les fondamentaux consolidés)
- **Déploiement** : Vercel
- **Gestionnaire de paquets** : npm

## Modèle de données (Supabase / Postgres)

```sql
create type prospect_status as enum ('nouveau','contacte','relance','rdv','signe','perdu');
create type interaction_type as enum ('message_envoye','reponse_recue','appel','rdv','note');

create table prospects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  company text,
  sector text,
  linkedin_url text,
  email text,
  estimated_value_eur numeric(12,2) not null default 0,
  notes text,
  status prospect_status not null default 'nouveau',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table interactions (
  id uuid primary key default gen_random_uuid(),
  prospect_id uuid not null references prospects(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  type interaction_type not null,
  note text,
  occurred_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table reminders (
  id uuid primary key default gen_random_uuid(),
  prospect_id uuid not null references prospects(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  due_date date not null,
  note text,
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

-- index utiles
create index on prospects (user_id, status);
create index on interactions (prospect_id);
create index on reminders (user_id, due_date, completed);

-- RLS : chaque table, activée + policies select/insert/update/delete sur auth.uid() = user_id
```

Stats du dashboard calculées via requêtes serveur (pas de vue matérialisée nécessaire au départ) :
- Nombre de prospects → `count(*)`
- Valeur totale du pipeline → `sum(estimated_value_eur)` sur statuts actifs (hors `perdu`)
- Taux de réponse → prospects avec ≥1 interaction `reponse_recue` / prospects avec ≥1 interaction `message_envoye`
- RDV obtenus → `count(*) where status = 'rdv'` (ou interactions type `rdv`)
- À relancer aujourd'hui → `reminders where due_date <= today and completed = false`

Intégration IA ↔ CRM : après génération, un bouton "Marquer comme envoyé" crée directement une `interaction` de type `message_envoye` liée au prospect — évite la double saisie et rattache la fonctionnalité IA au flux CRM classique.

## Architecture / arborescence

```
app/
  (marketing)/page.js                # landing page (Phase F)
  (auth)/login/page.js
  (auth)/signup/page.js
  (app)/dashboard/page.js
  (app)/prospects/page.js            # liste + vue pipeline (toggle table/kanban)
  (app)/prospects/[id]/page.js       # détail : infos, timeline interactions, relances
  (app)/relances/page.js             # "à relancer aujourd'hui" tous prospects confondus
  api/ai/generate-message/route.js   # route serveur sécurisée → Claude
middleware.js                        # refresh session Supabase + protection des routes (app)
lib/
  supabase/{client,server}.js
  claude/client.js
  validation/*.js                    # schémas zod (prospect, interaction, reminder)
  utils/{dates,pipeline}.js
components/
  ui/                                 # primitives Tailwind écrites à la main (Button, Input, Select, Card, Badge, Modal...)
  dashboard/ StatsCards, PipelineOverview
  prospects/ ProspectForm, ProspectTable, PipelineBoard, ProspectCard
  interactions/ InteractionTimeline, InteractionForm
  reminders/ ReminderList, ReminderBadge
  ai/ MessageGeneratorModal
mock/
  prospects.js, interactions.js, reminders.js   # données locales pour Phase A/B, supprimées en Phase C
```

## Phases d'implémentation

**Phase A — Fonctionnalités cœur avec captures d'écran comme inspiration**
Scaffold Next.js 14 + JavaScript + Tailwind dans `app_crm`. Construire les primitives UI à la main (`components/ui/`), puis dashboard, liste/pipeline de prospects, formulaire prospect, timeline d'interactions, gestion des relances — avec des formes de données partagées (objets JS documentés, pas de types statiques) mais **sans** backend. Les captures d'écran fournies par l'utilisateur pilotent le détail visuel de chaque écran.

**Phase B — Interactivité avec données locales, routes fonctionnelles**
Brancher les composants sur des données mock (`mock/*.js`) via state React (useState/context léger), rendre le CRUD fonctionnel en mémoire, vérifier que toute la navigation (dashboard → liste → détail → nouveau prospect → relances) fonctionne de bout en bout sans backend.

**Phase C — Base de données Supabase**
Créer le projet Supabase, appliquer le schéma SQL ci-dessus (migrations via Supabase CLI), remplacer les hooks mock par des Server Actions/Server Components utilisant `lib/supabase/server.js`. Vérification manuelle de chaque opération CRUD contre la vraie base.

**Phase D — Authentification**
Pages login/signup (email + mot de passe), `middleware.js` avec `@supabase/ssr` pour rafraîchir la session et protéger le groupe de routes `(app)`, redirection des utilisateurs connectés hors de `/login`/`/signup`. Vérification manuelle que les policies RLS empêchent tout accès croisé entre comptes (créer deux comptes de test).

**Phase E — Génération de messages IA**
Route `app/api/ai/generate-message/route.js` : vérifie la session serveur, valide l'entrée (contexte prospect, canal LinkedIn/email) via zod, appelle Claude Sonnet 5 avec un prompt système orienté copywriting B2B français, retourne 2-3 variantes structurées (JSON). `ANTHROPIC_API_KEY` en variable d'environnement serveur uniquement. UI : `MessageGeneratorModal` accessible depuis la fiche prospect, avec bouton "Marquer comme envoyé".

**Phase F — Landing page**
Page marketing publique (`(marketing)/page.js`), sans auth requise, présentant la proposition de valeur, un aperçu du produit, et un CTA vers signup.

**Phase G — Passage final : sécurité, tests manuels, déploiement**
- Vérifier middleware d'auth sur toutes les routes protégées
- Vérifier que la clé Anthropic et la service role key ne fuient jamais côté client (grep du build)
- Tester RLS avec deux comptes distincts (aucune fuite de données croisée)
- Checklist manuelle complète : signup → login → créer prospect → interaction → relance → apparition dans "à relancer aujourd'hui" → génération IA → logout
- Déploiement Vercel (repo git à initialiser dans `app_crm`), variables d'environnement configurées dans Vercel (jamais committées), re-test manuel complet en production

## Vérification

- Après chaque phase : `npm run build` + `npm run lint` doivent passer sans erreur
- Après chaque fonctionnalité : test manuel dans le navigateur (pas de suite automatisée pour l'instant)
- Phase D+ : test manuel multi-comptes pour valider les policies RLS
- Phase G : checklist manuelle complète + vérification en préview Vercel avant bascule production

## Hypothèses / points ouverts

- Pas de notion d'équipe/workspace pour l'instant (décision confirmée) — le schéma reste simple à faire évoluer si besoin plus tard
- Authentification email/mot de passe uniquement pour commencer ; OAuth (Google) pourra être ajouté ultérieurement sans changement de schéma
- TypeScript et tests automatisés (Vitest/Playwright) pourront être introduits plus tard, une fois les fondamentaux JS/React/Next.js consolidés — ce n'est pas un refus définitif, juste une question de séquençage pédagogique
- L'utilisateur doit créer lui-même le projet Supabase et le projet Vercel (comptes/clés) ; instructions précises fournies au moment venu
