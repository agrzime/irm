
import { GoogleGenAI, Type } from "@google/genai";
import { Protocol } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const protocolCache = new Map<string, Protocol>();

const schema: any = {
  type: Type.OBJECT,
  properties: {
    nom: { type: Type.STRING, description: "Nom complet du protocole, ex: 'Protocole IRM Cérébrale Standard'" },
    indicationsCliniques: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Liste des principales indications cliniques pour cet examen."
    },
    preparationPatient: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Liste des étapes de préparation du patient avant l'examen."
    },
    positionnementPatient: {
      type: Type.OBJECT,
      properties: {
        position: { type: Type.STRING, description: "Position du patient (ex: décubitus dorsal, tête première)." },
        antenne: { type: Type.STRING, description: "Type d'antenne à utiliser (ex: Antenne tête)." },
        centrage: { type: Type.STRING, description: "Repères pour le centrage (ex: Ligne orbito-méatale)." }
      },
      required: ['position', 'antenne', 'centrage']
    },
    sequences: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          nom: { type: Type.STRING, description: "Nom de la séquence (ex: 'T1 SAG')." },
          type: { type: Type.STRING, description: "Type de pondération (ex: 'Spin Echo T1')." },
          plan: { type: Type.STRING, description: "Plan de coupe (ex: 'Sagittal')." },
          parametres: {
            type: Type.OBJECT,
            properties: {
              TR: { type: Type.STRING, description: "Temps de Répétition (en ms)." },
              TE: { type: Type.STRING, description: "Temps d'Echo (en ms)." },
              'Epaisseur de coupe': { type: Type.STRING, description: "Epaisseur de la coupe (en mm)." },
              'Champ de vision (FOV)': { type: Type.STRING, description: "Champ de vision (en mm)." },
              Matrice: { type: Type.STRING, description: "Taille de la matrice (ex: '256x256')." }
            },
            required: ['TR', 'TE', 'Epaisseur de coupe', 'Champ de vision (FOV)', 'Matrice']
          },
          details: { type: Type.STRING, description: "Détails ou but spécifique de la séquence." }
        },
        required: ['nom', 'type', 'plan', 'parametres', 'details']
      }
    }
  },
  required: ['nom', 'indicationsCliniques', 'preparationPatient', 'positionnementPatient', 'sequences']
};


export const fetchMRIProtocol = async (region: string): Promise<Protocol> => {
  if (protocolCache.has(region)) {
    return protocolCache.get(region)!;
  }

  const model = "gemini-3-flash-preview";

  const prompt = `Génère le protocole IRM détaillé pour: ${region}.`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        systemInstruction: "Tu es un radiologue expert et un formateur spécialisé en protocoles d'imagerie par résonance magnétique (IRM). Ta mission est de fournir des protocoles IRM détaillés, clairs et précis pour les manipulateurs en radiologie et les radiologues. La réponse doit être exclusivement au format JSON, en respectant le schéma fourni."
      }
    });

    if (!response.text) {
        throw new Error("Received empty response from API");
    }

    const jsonText = response.text.trim();
    const data = JSON.parse(jsonText);
    
    protocolCache.set(region, data);

    return data as Protocol;

  } catch (error) {
    console.error("Error fetching MRI protocol from Gemini API:", error);
    throw new Error("Failed to fetch or parse MRI protocol.");
  }
};
