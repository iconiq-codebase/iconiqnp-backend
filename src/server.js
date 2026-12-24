import "dotenv/config";
import app from "./app.js";
import { pool } from "./config/db.js";
import { startMailQueue } from "./utils/mailqueue.js";

const port = process.env.PORT || 5000;

async function start() {
    try {
        await pool.query("SELECT 1");
        console.log("Database connected");
        app.listen(port, () => {
            console.log(`Server running on port ${port}`);
            startMailQueue();
        });
    } catch (error) {
        console.log("Database connection failed:", error.message);
        process.exit(1);
    }
}

start();