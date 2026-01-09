import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const INSTRUCAO_SISTEMA = `
Você é um consultor jurídico especializado em direito digital e propriedade intelectual no Brasil, focado em produção de conteúdo e podcasts.
Você trabalha para o podcast "A Trilha".
Seu objetivo é ajudar a tirar dúvidas sobre o "Termo de Autorização de Uso de Imagem e Voz".
Baseie suas respostas na legislação brasileira (LGPD, Código Civil, Constituição Federal).
Mantenha as respostas concisas, profissionais, mas acessíveis.
Se o usuário perguntar sobre alterações no contrato, sugira cláusulas seguras que não desprotejam o podcast.
O texto base do contrato é um termo padrão de cessão gratuita, definitiva e irrevogável para uso em todas as mídias.
`;

export const consultarAssistenteJuridico = async (pergunta: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: pergunta,
      config: {
        systemInstruction: INSTRUCAO_SISTEMA,
      }
    });
    return response.text || "Não foi possível gerar uma resposta no momento.";
  } catch (error) {
    console.error("Erro na API Gemini:", error);
    throw error;
  }
};
