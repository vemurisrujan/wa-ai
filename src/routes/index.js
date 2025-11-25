import sendWhatsAppText from '../Helpers/whatsapp.js';
import classifyMessage from "../services/nlp.js";
import generateReply from "../services/replyService.js";
import { config } from "../config/env.js";
import { Router } from 'express';
const router = Router();

router.get('/webhook', (req, res) => {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode === 'subscribe' && token === config.whatsapp_verify_token) {
        console.log('Webhook verified');
        return res.status(200).send(challenge);
    } else {
        return res.sendStatus(403);
    }
});

router.post('/webhook', async (req, res) => {
    try {
        const body = req.body;
        if (body.object === 'whatsapp_business_account') {
            const entry = body.entry?.[0];
            const change = entry?.changes?.[0];
            const msg = change?.value?.messages?.[0];

            if (msg && msg.type === 'text') {
                const from = msg.from;
                const text = msg.text.body;

                const classification = await classifyMessage(text);
                const replyText = await generateReply({ fromPhone: from, userMessage: text, classification });
                await sendWhatsAppText(from, replyText);
                console.log(replyText);
            }
        }
        res.sendStatus(200);
    } catch (error) {
        console.log(error);
        res.sendStatus(500);
    }
});


export default router;