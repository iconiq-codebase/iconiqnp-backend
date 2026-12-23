import { pool } from "../../config/db.js";
import { parseId } from "../../utils/parseId.js";
import { uniqueSlug } from "../../utils/slug.js";
import { deleteImage } from "../../utils/cloudinaryupload.js";

async function findProject(id) {
  const [rows] = await pool.query("SELECT * FROM projects WHERE id = ?", [id]);
  return rows[0];
}

export async function listProjects(req, res) {
  const { status } = req.query;
  const filtered = status === "draft" || status === "published";

  const [rows] = await pool.query(
    `SELECT * FROM projects ${filtered ? "WHERE status = ?" : ""}
     ORDER BY display_order ASC, id DESC`,
    filtered ? [status] : []
  );

  res.json({ projects: rows });
}

export async function getProject(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const project = await findProject(id);
  if (!project) return res.status(404).json({ message: "Project not found" });

  res.json({ project });
}

export async function createProject(req, res) {
  const d = req.body;
  const slug = await uniqueSlug("projects", d.title);

  const [result] = await pool.query(
    `INSERT INTO projects
      (title, slug, category, description, image_url, image_public_id,
       project_url, year, is_featured, display_order, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      d.title,
      slug,
      d.category,
      d.description,
      d.image_url,
      d.image_public_id,
      d.project_url,
      d.year,
      d.is_featured ? 1 : 0,
      d.display_order,
      d.status,
    ]
  );

  const project = await findProject(result.insertId);
  res.status(201).json({ project });
}

export async function updateProject(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findProject(id);
  if (!existing) return res.status(404).json({ message: "Project not found" });

  const d = req.body;

  await pool.query(
    `UPDATE projects SET
      title = ?, category = ?, description = ?, image_url = ?, image_public_id = ?,
      project_url = ?, year = ?, is_featured = ?, display_order = ?, status = ?
     WHERE id = ?`,
    [
      d.title,
      d.category,
      d.description,
      d.image_url,
      d.image_public_id,
      d.project_url,
      d.year,
      d.is_featured ? 1 : 0,
      d.display_order,
      d.status,
      id,
    ]
  );

  if (existing.image_public_id && existing.image_public_id !== d.image_public_id) {
    await deleteImage(existing.image_public_id);
  }

  const project = await findProject(id);
  res.json({ project });
}

export async function setProjectStatus(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findProject(id);
  if (!existing) return res.status(404).json({ message: "Project not found" });

  await pool.query("UPDATE projects SET status = ? WHERE id = ?", [req.body.status, id]);

  const project = await findProject(id);
  res.json({ project });
}

export async function deleteProject(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findProject(id);
  if (!existing) return res.status(404).json({ message: "Project not found" });

  await pool.query("DELETE FROM projects WHERE id = ?", [id]);
  await deleteImage(existing.image_public_id);

  res.json({ message: "Project deleted" });
}

export async function listPublicProjects(req, res) {
  const featuredOnly = req.query.featured === "1";

  const [rows] = await pool.query(
    `SELECT id, title, slug, category, description, image_url, project_url, year, is_featured
     FROM projects
     WHERE status = 'published' ${featuredOnly ? "AND is_featured = 1" : ""}
     ORDER BY display_order ASC, id DESC`
  );

  res.json({ projects: rows });
}