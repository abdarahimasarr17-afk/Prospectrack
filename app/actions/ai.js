'use server';

import { generateText } from 'ai';
import { anthropic } from '@ai-sdk/anthropic';

export async function generateProspectMessage(prospect) {
  try {
    const prompt = `
      Agis comme un expert en prospection B2B (Business Developer).
      Ton objectif est de rédiger un message d'accroche court, percutant et ultra-personnalisé pour ce prospect.

      Voici les informations du prospect :
      - Nom : ${prospect.name}
      - Entreprise : ${prospect.company || 'Non renseignée'}
      - Secteur d'activité : ${prospect.sector || 'Non renseigné'}
      - Notes et contexte : ${prospect.notes || 'Aucun contexte supplémentaire'}

      Règles à respecter IMPÉRATIVEMENT :
      1. Le message doit être court (max 4-5 phrases).
      2. Le ton doit être professionnel, chaleureux, mais pas "commercial agressif".
      3. Ne PAS utiliser d'objets (comme Objet: ...). Va droit au but, commence par "Bonjour ${prospect.name.split(' ')[0] || prospect.name},".
      4. Personnalise le message en utilisant le secteur, l'entreprise ou les notes fournies.
      5. Termine par un appel à l'action très doux (ex: une question ouverte).
      6. Ne mets pas de [Insérer votre nom], termine simplement par "Bien à vous,".
    `;

    const { text } = await generateText({
      model: anthropic('claude-3-5-sonnet-20240620'),
      prompt: prompt,
      temperature: 0.7,
    });

    return { text };
  } catch (error) {
    console.error("Erreur lors de la génération IA:", error);
    return { error: "Impossible de générer le message pour le moment. Vérifie ta clé d'API." };
  }
}
