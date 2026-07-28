import { NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

// On s'assure de ne pas instancier le client si la clé n'est pas dispo (bien que dans ton cas elle y soit)
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function POST(request) {
  try {
    // 1. Validation de la requête
    const body = await request.json();
    const { prospect, canal, ton } = body;

    if (!prospect || !prospect.name) {
      return NextResponse.json(
        { error: "Les informations du prospect (au minimum le nom) sont requises." },
        { status: 400 }
      );
    }
    if (!canal || !['linkedin', 'email'].includes(canal)) {
      return NextResponse.json(
        { error: "Le canal doit être précisé ('linkedin' ou 'email')." },
        { status: 400 }
      );
    }
    if (!ton || !['direct', 'chaleureux', 'expert'].includes(ton)) {
      return NextResponse.json(
        { error: "Le ton doit être précisé ('direct', 'chaleureux' ou 'expert')." },
        { status: 400 }
      );
    }

    // 2. Préparation du contexte
    const maxLength = canal === 'linkedin' ? 400 : 800;
    const prenom = prospect.name.split(' ')[0] || prospect.name;

    const systemPrompt = `Tu es un expert en prospection B2B (Business Developer).
Ta mission est de rédiger exactement 2 variantes de message d'accroche pour contacter un prospect.

RÈGLES STRICTES ET IMPÉRATIVES :
1. Le canal choisi est : ${canal}. Les messages doivent faire MOINS DE ${maxLength} caractères.
2. Le ton doit être : ${ton}. Garde un style naturel, "humain à humain", en français.
3. BANNIS TOUS les adjectifs creux et clichés de vente (ex: dynamique, passionné, innovant, leader, synergie, révolutionnaire).
4. L'accroche de chaque message doit être ultra-personnalisée en utilisant le secteur, l'entreprise ou les notes fournies.
5. Termine chaque message par UNE question ouverte, douce, pour engager la conversation. Pas de pitch agressif (pas de "Êtes-vous disponible mardi à 14h ?").
6. Ne mets pas d'objet (même pour un email). Commence directement par "Bonjour ${prenom},".
7. Tu dois répondre UNIQUEMENT au format JSON avec cette structure exacte :
{
  "variantes": [
    "Texte du premier message ici...",
    "Texte du deuxième message ici..."
  ]
}`;

    const userPrompt = `
Voici les informations du prospect :
- Nom : ${prospect.name}
- Entreprise : ${prospect.company || 'Non renseignée'}
- Secteur : ${prospect.sector || 'Non renseigné'}
- Notes/Contexte : ${prospect.notes || 'Aucun contexte spécifique'}

Génère les 2 variantes au format JSON maintenant.`;

    // 3. Appel à l'API Claude (modèle Haiku pour la rapidité/économie)
    const response = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1024,
      system: systemPrompt,
      messages: [
        { role: "user", content: userPrompt }
      ]
    });

    // 4. Extraction du texte et parsing JSON
    const responseText = response.content[0].text;
    
    // On nettoie la réponse au cas où Claude aurait ajouté du texte avant ou après le JSON
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    
    if (!jsonMatch) {
      throw new Error("Claude n'a pas retourné un JSON valide.");
    }

    const parsedData = JSON.parse(jsonMatch[0]);

    if (!parsedData.variantes || !Array.isArray(parsedData.variantes) || parsedData.variantes.length !== 2) {
      throw new Error("Le format des variantes n'est pas respecté par l'IA.");
    }

    return NextResponse.json({ variantes: parsedData.variantes }, { status: 200 });

  } catch (error) {
    console.error("Erreur API génération message :", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de la génération du message par l'IA." },
      { status: 500 }
    );
  }
}
