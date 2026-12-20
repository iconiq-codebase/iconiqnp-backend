import "dotenv/config";
import { pool } from "../config/db.js";
import { blogs } from "../data//blogs/blogs.js";

const AUTHOR = "Iconiq Agency";

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildContent(blog) {
  const parts = [`<p>${escapeHtml(blog.intro)}</p>`];

  for (const section of blog.sections) {
    parts.push(`<h2>${escapeHtml(section.heading)}</h2>`);
    parts.push(`<p>${escapeHtml(section.text)}</p>`);
  }

  return parts.join("");
}

let created = 0;

for (const [index, blog] of blogs.entries()) {
  const [existing] = await pool.query("SELECT id FROM blogs WHERE slug = ?", [blog.slug]);

  if (existing.length > 0) {
    console.log(`Skipped ${blog.slug}`);
    continue;
  }

  const [categoryRows] = await pool.query("SELECT id FROM blog_categories WHERE slug = ?", [
    blog.category,
  ]);

  if (categoryRows.length === 0) {
    console.error(`Category ${blog.category} not found. Run npm run migrate first.`);
    await pool.end();
    process.exit(1);
  }

  const publishedAt = new Date(Date.UTC(2026, 4, 20 - index * 3, 9, 0, 0));

  await pool.query(
    `INSERT INTO blogs
      (title, slug, excerpt, content, featured_image_url, category_id, author_name, status, published_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, 'published', ?)`,
    [
      blog.title,
      blog.slug,
      blog.excerpt,
      buildContent(blog),
      blog.image,
      categoryRows[0].id,
      AUTHOR,
      publishedAt,
    ]
  );

  created += 1;
}

console.log(`Seeded ${created} blogs`);
await pool.end();