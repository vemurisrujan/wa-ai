import { findOrderById, findLatestOrderByPhone } from "../repositories/orderRepo.js";
import { findAppointmentById, findNextAppointmentByPhone } from "../repositories/appointmentRepo.js";
import getAllFaqs from "../repositories/faqRepo.js";
import { config } from "../config/env.js";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: config.open_ai_apikey });

async function generateReply({ fromPhone, userMessage, classification }) {
    try {
        const { language, intent, entities } = classification;
        const langName = language === 'ar' ? 'Arabic' : 'English';

        let dataForLLM = {};

        if (intent === 'order_status') {
            const order =
                entities.order_id
                    ? findOrderById(entities.order_id)
                    : findLatestOrderByPhone(fromPhone);
            dataForLLM.order = order || null;
        }

        if (intent === 'appointment_status') {
            const appt =
                entities.appointment_id
                    ? findAppointmentById(entities.appointment_id)
                    : findNextAppointmentByPhone(fromPhone);
            dataForLLM.appointment = appt || null;
        }

        if (intent === 'faq' || intent === 'product_info') {
            dataForLLM.faqs = getAllFaqs(); // in real app, filter by embeddings/search
        }

        const systemPrompt = `
You are a WhatsApp assistant for:
- CityStore (online shop for electronics, shoes, accessories)
- CityCare Clinic (medical appointments).

Always reply in ${langName}.
Be short, friendly, and clear – 1–3 sentences maximum.
Use context data when available.
If no order/appointment is found, ask the user for their order ID (like ORD-10293) or appointment ID (APT-5551).
If FAQs are provided, use them to answer common questions.

Do NOT invent IDs or dates.
  `.trim();

        const context = {
            intent,
            entities,
            data: dataForLLM
        };

        const completion = await openai.chat.completions.create({
            model: config.open_ai_model,
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'system', content: 'CONTEXT: ' + JSON.stringify(context) },
                { role: 'user', content: userMessage }
            ],
            temperature: 0.3
        });

        return completion.choices[0].message.content.trim();
    } catch (error) {
        console.error("Error generating reply:", error);
        throw error;
    }
}

export default generateReply;
