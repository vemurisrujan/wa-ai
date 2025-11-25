import Whatsapp from "whatsapp";
async function sendWhatsAppText(to, message) {
    const wa = new Whatsapp();

    const messageBody =
    {
        "body": message,
        "preview_url": false
    };
    await wa.messages.text(messageBody, to);
}

export default sendWhatsAppText;
