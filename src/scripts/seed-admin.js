import "dotenv/config"
import bcrypt from "bcryptjs"
import {pool} from  "../config/db.js"

const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD} = process.env

const [supers] = await pool.query("SELECT id FROM admins WHERE is_super = 1 LIMIT 1")

if (supers.length > 0){
    console.log("Super admin already exists.");
    await pool.end();
    process.exit(0);
}

if(!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error("Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in .env")
    process.exit(1);
}

const [rows] = await pool.query("SELECT id FROM admins WHERE email = ?", [ADMIN_EMAIL])

if (rows.length > 0){
    await pool.query("UPDATE admins SET is_super = 1 WHERE id = ?", [rows[0].id])
    console.log("Existing admin set as super admin.");
} else {
    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD,12);
    await pool.query(
        "INSERT INTO admins (name,email,password_hash,is_super) VALUES (?,?,?,1)",
        [ADMIN_NAME,ADMIN_EMAIL,passwordHash]
    )
    console.log("Super admin created.");
}

await pool.end();