import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini AI Client
  const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY is not defined in environment.');
    }
    return new GoogleGenAI({
      apiKey: apiKey || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  };

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'BacPlus Guide Benin Server' });
  });

  // AI Orientation Counselor Route
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history, userProfile } = req.body;

      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'Le message est requis.' });
      }

      const ai = getGeminiClient();

      const systemInstruction = `Tu es l'assistant IA officiel de "Bac+bénin", expert certifié en orientation universitaire au Bénin.
Tu conseilles les nouveaux bacheliers sur le choix de leurs filières dans les universités publiques du Bénin (UAC - Université d'Abomey-Calavi, UP - Université de Parakou, UNSTIM, UNA) et les établissements privés agréés par le Ministère de l'Enseignement Supérieur et de la Recherche Scientifique (MESRS Bénin).

INFORMATIONS DE CONTEXTE DÉJÀ FOURNIES PAR L'UTILISATEUR:
${userProfile ? JSON.stringify(userProfile, null, 2) : "Aucun profil BAC spécifié pour le moment."}

RÈGLES D'ORIENTATION AU BÉNIN À RESPECTER STRICTEMENT:
1. Séries du BAC:
   - Séries C, D: Éligibles aux sciences médicales (FSS Cotonou, FM Parakou), polytechnique (EPAC, INSTI), agronomie (FSA, FA), informatique (IFRI), sciences dures (FAST).
   - Séries E, F1, F2, F3, F4: Éligibles aux filières techniques, génie civil, électrotechnique, mécanique, informatique.
   - Séries A1, A2: Éligibles au Droit (FADESP, FDSE), Lettres (FLLAC), Sciences Humaines (FASHS), Langues, Communication, Journalisme.
   - Séries B, G1, G2, G3: Éligibles à la Gestion, Finance-Comptabilité (ENEAM), Marketing, Commerce, Économie (FASEG).
2. Moyenne de Classement:
   - Explique que la sélection nationale du MESRS se fait selon la formule: Moyenne de classement = SUM(Note_Matiere * Coeff) / SUM(Coeffs).
   - Précise la différence entre les étudiants Boursiers/Secourus (sélectionnés par l'État) et Payants (à titre payant).
3. Ton et Style:
   - Réponds en français clair, chaleureux, bienveillant, encourageant et très structuré.
   - Utilise des puces et des puces en gras pour rendre les réponses très lisibles.
   - Propose toujours des conseils pratiques adaptés au marché de l'emploi au Bénin et en Afrique de l'Ouest.`;

      // Build contents parameter with system instruction
      const contentsParts = [];

      if (Array.isArray(history) && history.length > 0) {
        for (const h of history) {
          contentsParts.push({
            role: h.sender === 'user' ? 'user' : 'model',
            parts: [{ text: h.text }]
          });
        }
      }

      contentsParts.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: contentsParts,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "Désolé, je n'ai pas pu générer de réponse pour le moment.";

      return res.json({ reply: replyText });
    } catch (error: any) {
      console.error('Error in /api/chat Gemini request:', error);
      return res.status(500).json({ 
        error: "Erreur lors du traitement par l'assistant IA d'orientation.",
        details: error?.message || String(error)
      });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Serveur BacPlus Guide démarré sur http://localhost:${PORT}`);
  });
}

startServer();
