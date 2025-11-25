// src/services/nlp.js
import OpenAI from "openai";
import { config } from "../config/env.js";

const openai = new OpenAI({ apiKey: config.open_ai_apikey });

async function classifyMessage(userMessage) {
  try {

    const systemPrompt = `
You are a classifier for a real WhatsApp assistant.

Return JSON ONLY in this format:
{
  "language": "en" or "ar",
  "intent": "order_status" | "appointment_status" | "cancel_appointment" |
            "product_info" | "faq" | "greeting" | "goodbye" |
            "smalltalk" | "handover_to_human" | "unknown",
  "entities": {
    "order_id": "<order ID if user mentions something like ORD-10293, else null>",
    "appointment_id": "<appointment ID if user mentions something like APT-5551, else null>",
    "name": "<person name if clear, else null>"
  }
}

Consider that orders look like ORD-xxxxx and appointments like APT-xxxxx.
User messages can be in English or Arabic.
`;

    const completion = await openai.chat.completions.create({
      model: config.open_ai_model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage }
      ],
      temperature: 0
    });
    return JSON.parse(completion.choices[0].message.content);
  } catch (error) {
    console.error("Error classifying message:", error);
    throw error;
  }
}


export default classifyMessage;