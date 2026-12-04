import "dotenv/config";
import { pool } from "../config/db.js";

const [db] = await pool.query("SELECT DATABASE() AS name");
const [columns] = await pool.query("SHOW COLUMNS FROM admins");

console.log("Connected database:", db[0].name);
console.table(columns.map((c) => ({ field: c.Field, type: c.Type })));

await pool.end();