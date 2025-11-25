import express from "express";
import cors from "cors";
import router from "./routes/index.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();

app.use(cors({ origin: true }));
app.use(express.json());

app.use('/api', router);

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: "WhatsApp AI is running" });
});

app.use(errorHandler);

export default app;