import "dotenv/config"
import bcrypt from "bcryptjs"
import {pool} from  "../config/db.js"

const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD} = process.env

if(!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error("Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in .env")
    process.exit(1);
}

const [rows] = await pool.query("SELECT id FROM admins WHERE email = ?", [ADMIN_EMAIL])

if (rows.length > 0){
    console.log("Admin already exists");
    await pool.end();
    process.exit(0);
}

const passwordHash = await bcrypt.hash(ADMIN_PASSWORD,12);

await pool.query(
    "INSERT INTO admins (name,email,password_hash) VALUES (?,?,?)",
    [ADMIN_NAME,ADMIN_EMAIL,passwordHash]
)

console.log("Admin created.");
await pool.end();