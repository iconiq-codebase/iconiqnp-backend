import "dotenv/config";
import { pool } from "../config/db.js";
import { services } from "../data/services/index.js";

const [[{ total }]] = await pool.query("SELECT COUNT(*) AS total FROM services");

if (total > 0) {
  console.log("Services already exist, nothing seeded");
  await pool.end();
  process.exit(0);
}

for (const [index, s] of services.entries()) {
  await pool.query(
    `INSERT INTO services
      (slug, title, category, short_description, chips, footer_line, icon_key,
       hero, overview, problems, features, tools, plans, industries, faqs, display_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      s.slug,
      s.title,
      s.category,
      s.short_description,
      JSON.stringify(s.chips),
      s.footer_line,
      s.icon_key,
      JSON.stringify(s.hero),
      JSON.stringify(s.overview),
      JSON.stringify(s.problems),
      JSON.stringify(s.features),
      JSON.stringify(s.tools),
      JSON.stringify(s.plans),
      JSON.stringify(s.industries),
      JSON.stringify(s.faqs),
      index + 1,
    ]
  );
}

console.log(`Seeded ${services.length} services`);
await pool.end();