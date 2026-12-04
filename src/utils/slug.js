import { pool } from "../config/db.js";

export function slugify(text){
    const slug = text
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 200);

    return slug || "item";
}

export async function uniqueSlug(table,title){
    const base = slugify(title);
    let slug = base;
    let count = 2;

    while(true){
        const [rows] = await pool.query(`SELECT id FROM ${table} WHERE slug = ?`,[slug])
        if(rows.length === 0) return slug;
        slug = `${base}-${count}`
        count += 1;
    }
}