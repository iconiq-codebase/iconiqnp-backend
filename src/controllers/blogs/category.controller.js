import { pool } from "../../config/db.js";
import { parseId } from "../../utils/parseId.js";
import { uniqueSlug } from "../../utils/slug.js";

async function findCategory(id) {
  const [rows] = await pool.query("SELECT * FROM blog_categories WHERE id = ?", [id]);
  return rows[0];
}

async function nameTaken(name, exceptId = 0) {
  const [rows] = await pool.query(
    "SELECT id FROM blog_categories WHERE name = ? AND id <> ?",
    [name, exceptId]
  );
  return rows.length > 0;
}

export async function listCategories(req, res) {
  const [rows] = await pool.query(
    `SELECT c.id, c.name, c.slug, COUNT(b.id) AS post_count
     FROM blog_categories c
     LEFT JOIN blogs b ON b.category_id = c.id
     GROUP BY c.id
     ORDER BY c.name ASC`
  );
  res.json({ categories: rows });
}

export async function listPublicCategories(req, res) {
  const [rows] = await pool.query(
    `SELECT c.id, c.name, c.slug, COUNT(b.id) AS post_count
     FROM blog_categories c
     LEFT JOIN blogs b ON b.category_id = c.id AND b.status = 'published'
     GROUP BY c.id
     HAVING post_count > 0
     ORDER BY c.name ASC`
  );
  res.json({ categories: rows });
}

export async function getCategory(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const category = await findCategory(id);
  if (!category) return res.status(404).json({ message: "Category not found" });

  res.json({ category });
}

export async function createCategory(req, res) {
  const { name } = req.body;

  if (await nameTaken(name)) {
    return res.status(409).json({ message: "Category already exists" });
  }

  const slug = await uniqueSlug("blog_categories", name);

  const [result] = await pool.query(
    "INSERT INTO blog_categories (name, slug) VALUES (?, ?)",
    [name, slug]
  );

  const category = await findCategory(result.insertId);
  res.status(201).json({ category });
}

export async function updateCategory(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findCategory(id);
  if (!existing) return res.status(404).json({ message: "Category not found" });

  const { name } = req.body;

  if (await nameTaken(name, id)) {
    return res.status(409).json({ message: "Category already exists" });
  }

  await pool.query("UPDATE blog_categories SET name = ? WHERE id = ?", [name, id]);

  const category = await findCategory(id);
  res.json({ category });
}

export async function deleteCategory(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findCategory(id);
  if (!existing) return res.status(404).json({ message: "Category not found" });

  await pool.query("DELETE FROM blog_categories WHERE id = ?", [id]);
  res.json({ message: "Category deleted" });
}