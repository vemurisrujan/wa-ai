import app from "./app.js";
import { config } from "./config/env.js";

const port = config.port;

async function start() {
    try {
        app.listen(port, () => {
            console.log(`Server is running on http://localhost:${port}`);
        });
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

start();
