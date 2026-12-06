import { pool } from "../../config/db.js";
import { parseId } from "../../utils/parseId.js";
import { uniqueSlug } from "../../utils/slug.js";

async function findTag(id) {
  const [rows] = await pool.query("SELECT * FROM blog_tags WHERE id = ?", [id]);
  return rows[0];
}

async function nameTaken(name, exceptId = 0) {
  const [rows] = await pool.query(
    "SELECT id FROM blog_tags WHERE name = ? AND id <> ?",
    [name, exceptId]
  );
  return rows.length > 0;
}

export async function listTags(req, res) {
  const [rows] = await pool.query(
    `SELECT t.id, t.name, t.slug, COUNT(pt.blog_id) AS post_count
     FROM blog_tags t
     LEFT JOIN blog_post_tags pt ON pt.tag_id = t.id
     GROUP BY t.id
     ORDER BY t.name ASC`
  );
  res.json({ tags: rows });
}

export async function listPublicTags(req, res) {
  const [rows] = await pool.query(
    `SELECT t.id, t.name, t.slug, COUNT(b.id) AS post_count
     FROM blog_tags t
     LEFT JOIN blog_post_tags pt ON pt.tag_id = t.id
     LEFT JOIN blogs b ON b.id = pt.blog_id AND b.status = 'published'
     GROUP BY t.id
     HAVING post_count > 0
     ORDER BY t.name ASC`
  );
  res.json({ tags: rows });
}

export async function getTag(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const tag = await findTag(id);
  if (!tag) return res.status(404).json({ message: "Tag not found" });

  res.json({ tag });
}

export async function createTag(req, res) {
  const { name } = req.body;

  if (await nameTaken(name)) {
    return res.status(409).json({ message: "Tag already exists" });
  }

  const slug = await uniqueSlug("blog_tags", name);

  const [result] = await pool.query(
    "INSERT INTO blog_tags (name, slug) VALUES (?, ?)",
    [name, slug]
  );

  const tag = await findTag(result.insertId);
  res.status(201).json({ tag });
}

export async function updateTag(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findTag(id);
  if (!existing) return res.status(404).json({ message: "Tag not found" });

  const { name } = req.body;

  if (await nameTaken(name, id)) {
    return res.status(409).json({ message: "Tag already exists" });
  }

  await pool.query("UPDATE blog_tags SET name = ? WHERE id = ?", [name, id]);

  const tag = await findTag(id);
  res.json({ tag });
}

export async function deleteTag(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findTag(id);
  if (!existing) return res.status(404).json({ message: "Tag not found" });

  await pool.query("DELETE FROM blog_tags WHERE id = ?", [id]);
  res.json({ message: "Tag deleted" });
}