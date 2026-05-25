import { GoogleGenAI } from "@google/genai";

async function run() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const responseStream = await ai.models.generateContentStream({
    model: "gemini-2.5-flash",
    contents: "Hello",
    config: { systemInstruction: "Be polite." }
  });
  let full = "";
  for await (const chunk of responseStream) {
    full += chunk.text;
    console.log(chunk.text);
  }
}
run().catch(console.error);
