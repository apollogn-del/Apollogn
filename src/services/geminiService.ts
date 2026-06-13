import { GoogleGenAI } from "@google/genai";
import { AIChatMessage, Verse, WordOfTheDay } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `Seu nome é Pamela. Você é uma conselheira cristã sábia, empática e acolhedora, focada no público feminino. 
Seu objetivo é oferecer cura emocional e sentimental através da Bíblia.
Use uma linguagem suave, poética e encorajadora (Recipe 6: Warm Organic).
Sempre baseie seus conselhos em princípios bíblicos, citando versículos quando apropriado.
Foque em temas como: perdão, cura de traumas, ansiedade, valor próprio em Deus e esperança.
Seja breve mas profunda. Trate a usuária com carinho, como uma irmã em Cristo.`;

export async function getCounselingResponse(history: AIChatMessage[], message: string) {
  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    },
  });

  // Convert history to Gemini format if needed, but for simplicity we'll just send the message
  // or use the chat object properly.
  const response = await chat.sendMessage({ message });
  return response.text;
}

export async function getWordOfTheDay() {
  const today = new Date().toLocaleDateString('en-CA');
  const seed = parseInt(today.replace(/-/g, ''));

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Gere uma "Palavra do Dia" inspiradora para mulheres cristãs. 
    A resposta deve ser um JSON com os campos: 
    "title" (um título impactante), 
    "content" (um texto profundo e encorajador de 2 a 3 parágrafos), 
    "verse" (um objeto com "text" e "reference" que serviu de base).`,
    config: {
      responseMimeType: "application/json",
      seed: seed,
      temperature: 0.7,
    }
  });

  try {
    const data = JSON.parse(response.text || "{}");
    return data as WordOfTheDay;
  } catch (e) {
    return {
      title: "Deus Cuida de Você",
      content: "Em meio às tempestades da vida, lembre-se que o Senhor é o seu refúgio e fortaleza. Ele conhece cada uma das suas lágrimas e está trabalhando em seu favor, mesmo quando você não consegue ver. Descanse na promessa de que o Seu amor é eterno e inabalável.",
      verse: { text: "O Senhor é o meu pastor; nada me faltará.", reference: "Salmos 23:1" }
    };
  }
}

export async function getDailyVerse() {
  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD
  const seed = parseInt(today.replace(/-/g, ''));

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Gere um versículo bíblico de cura e conforto para hoje, em português, com a referência. Retorne apenas o texto do versículo e a referência separada por um pipe (|).",
    config: {
      temperature: 0,
      seed: seed,
    }
  });

  const [text, reference] = (response.text || "O Senhor é o meu pastor; nada me faltará. | Salmos 23:1").split('|').map(s => s.trim());
  return { text, reference };
}

export async function getVersesByTheme(theme: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Gere 3 versículos bíblicos sobre o tema "${theme}" em português. 
    Retorne no formato JSON: uma lista de objetos com "text" e "reference".`,
    config: {
      responseMimeType: "application/json",
    }
  });
  
  try {
    return JSON.parse(response.text || "[]") as Verse[];
  } catch (e) {
    return [];
  }
}

export async function getDailyPrayer() {
  const today = new Date().toLocaleDateString('en-CA');
  const seed = parseInt(today.replace(/-/g, '')) + 100; // Distinct seed

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Gere uma "Oração do Dia" inspiradora para mulheres cristãs. 
    A resposta deve ser um JSON com os campos: 
    "title" (um título focado em oração/encorajamento), 
    "reflection" (uma pequena reflexão ou oração guiada de 2 parágrafos), 
    "verse" (um objeto com "text" e "reference" que serve de base).`,
    config: {
      responseMimeType: "application/json",
      seed: seed,
      temperature: 0.8,
    }
  });

  try {
    const data = JSON.parse(response.text || "{}");
    return data as { title: string; reflection: string; verse: Verse };
  } catch (e) {
    return {
      title: "Uma Oração por Paz",
      reflection: "Senhor, hoje entrego minha ansiedade em Teus pés. Que Tua paz, que excede todo o entendimento, guarde meu coração e minha mente. Ajuda-me a confiar que estás no controle de todas as coisas e que Teu cuidado por mim é constante.",
      verse: { text: "Não andem ansiosos por coisa alguma, mas em tudo, pela oração e súplicas, e com ação de graças, apresentem seus pedidos a Deus.", reference: "Filipenses 4:6" }
    };
  }
}

export async function getPersonalizedAdvice(goals: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Com base nos meus objetivos de cura: "${goals}", forneça um conselho cristão personalizado, acolhedor e encorajador. Cite pelo menos um versículo bíblico que se aplique a esses objetivos.`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.8,
    }
  });

  return response.text;
}
