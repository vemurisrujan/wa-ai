import dotenv from 'dotenv';
dotenv.config();

export const config = {
    port: process.env.PORT || 3000,
    open_ai_apikey: process.env.OPENAI_API_KEY,
    open_ai_model: process.env.OPENAI_MODEL,
    whatsapp_phone_number_id: process.env.WA_PHONE_NUMBER_ID,
    whatsapp_verify_token: process.env.WA_VERIFY_TOKEN,
    whatsapp_token: process.env.CLOUD_API_ACCESS_TOKEN,
}