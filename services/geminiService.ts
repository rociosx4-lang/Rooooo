import { GoogleGenAI, Type, Schema } from "@google/genai";
import { VOCABULARY_LIST, GRAMMAR_POINTS } from "../constants";
import { QuizQuestion, Vocabulary, GrammarPoint } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const modelId = "gemini-2.5-flash";

const exerciseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    exercises: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          type: { type: Type.STRING, enum: ["fill-blank", "grammar"] },
          question: { type: Type.STRING },
          options: { type: Type.ARRAY, items: { type: Type.STRING } },
          correctAnswer: { type: Type.STRING },
          explanation: { type: Type.STRING },
        },
        required: ["id", "type", "question", "options", "correctAnswer", "explanation"],
      },
    },
  },
  required: ["exercises"],
};

export const generateExercises = async (
  targetVocabulary: Vocabulary[] = [], 
  targetGrammar: GrammarPoint[] = []
): Promise<QuizQuestion[]> => {
  
  const hasVocab = targetVocabulary.length > 0;
  const hasGrammar = targetGrammar.length > 0;

  // Construct prompt context
  let vocabContext = "";
  if (hasVocab) {
    vocabContext = `VOCABULARIO OBJETIVO:\n${targetVocabulary.map(v => `- ${v.hanzi} (${v.pinyin} - ${v.spanish})`).join("\n")}`;
  }

  let grammarContext = "";
  if (hasGrammar) {
    grammarContext = `GRAMÁTICA OBJETIVO:\n${targetGrammar.map(g => `- ID: ${g.id} | Título: ${g.title} | Estructura: ${g.structure}`).join("\n")}`;
  }

  const prompt = `
    Actúa como un profesor experto de chino mandarín. Genera un examen mixto de la Lección 20.
    
    ${vocabContext}
    
    ${grammarContext}
    
    REQUISITOS ESTRICTOS:
    1. Genera un total de ${targetVocabulary.length + targetGrammar.length} preguntas.
    
    2. PARA CADA palabra del "VOCABULARIO OBJETIVO":
       - Crea 1 pregunta tipo "fill-blank".
       - La frase debe estar en chino (Hanzi) con un hueco exacto de 6 guiones bajos: "______".
       - El hueco DEBE corresponder a la palabra objetivo.
       - Opciones: La palabra correcta y 3 distractores lógicos (aunque en el modo práctica se usará un banco de palabras).
    
    3. PARA CADA punto de la "GRAMÁTICA OBJETIVO":
       - Crea 1 pregunta tipo "grammar".
       - La pregunta debe evaluar el uso correcto de la estructura indicada.
       - Puede ser "Elige la frase gramaticalmente correcta" o "Completa la frase con la partícula correcta".
       - Opciones: 1 correcta y 3 incorrectas (errores comunes).
    
    4. GENERAL:
       - Idioma de las explicaciones: Español.
       - La explicación debe ser educativa y clara.
       - Devuelve JSON válido.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: exerciseSchema,
        temperature: 0.8, // Slightly higher creativity for question variety
      },
    });

    const data = JSON.parse(response.text || "{}");
    return data.exercises || [];
  } catch (error) {
    console.error("Error generating exercises:", error);
    // Fallback static exercises
    return [
      {
        id: "fallback-1",
        type: "fill-blank",
        question: "我______去那家快餐店吃午饭。",
        options: ["经常", "往往", "有名", "外卖"],
        correctAnswer: "经常",
        explanation: "'经常' (jīngcháng) significa 'frecuentemente'."
      }
    ];
  }
};