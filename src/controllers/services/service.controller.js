import { pool } from "../../config/db.js";
import { parseId } from "../../utils/parseId.js";
import { deleteImage } from "../../utils/cloudinaryupload.js";

const columns = [
  "slug",
  "title",
  "category",
  "short_description",
  "chips",
  "footer_line",
  "icon_key",
  "icon_url",
  "icon_public_id",
  "image_url",
  "image_public_id",
  "hero_image_url",
  "hero_image_public_id",
  "hero",
  "overview",
  "problems",
  "features",
  "tools",
  "plans",
  "industries",
  "faqs",
  "display_order",
];

const jsonColumns = [
  "chips",
  "hero",
  "overview",
  "problems",
  "features",
  "tools",
  "plans",
  "industries",
  "faqs",
];

const imageFields = ["icon_public_id", "image_public_id", "hero_image_public_id"];

function toValues(d) {
  return columns.map((column) =>
    jsonColumns.includes(column) ? JSON.stringify(d[column]) : d[column]
  );
}

async function removeOldImages(existing, next = {}) {
  await Promise.all(
    imageFields
      .filter((field) => existing[field] && existing[field] !== next[field])
      .map((field) => deleteImage(existing[field]))
  );
}

async function findService(id) {
  const [rows] = await pool.query("SELECT * FROM services WHERE id = ?", [id]);
  return rows[0];
}

function slugTaken(res) {
  return res.status(409).json({
    message: "Please check the form",
    errors: { slug: "This slug is already used by another service" },
  });
}

export async function listServices(req, res) {
  const [rows] = await pool.query(
    `SELECT id, slug, title, category, short_description, icon_key, icon_url, image_url, display_order
     FROM services ORDER BY display_order ASC, id ASC`
  );
  res.json({ services: rows });
}

export async function getService(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const service = await findService(id);
  if (!service) return res.status(404).json({ message: "Service not found" });

  res.json({ service });
}

export async function createService(req, res) {
  try {
    const [result] = await pool.query(
      `INSERT INTO services (${columns.join(", ")}) VALUES (${columns.map(() => "?").join(", ")})`,
      toValues(req.body)
    );

    const service = await findService(result.insertId);
    res.status(201).json({ service });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") return slugTaken(res);
    throw error;
  }
}

export async function updateService(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findService(id);
  if (!existing) return res.status(404).json({ message: "Service not found" });

  try {
    await pool.query(
      `UPDATE services SET ${columns.map((column) => `${column} = ?`).join(", ")} WHERE id = ?`,
      [...toValues(req.body), id]
    );

    await removeOldImages(existing, req.body);

    const service = await findService(id);
    res.json({ service });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") return slugTaken(res);
    throw error;
  }
}

export async function deleteService(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findService(id);
  if (!existing) return res.status(404).json({ message: "Service not found" });

  await pool.query("DELETE FROM services WHERE id = ?", [id]);
  await removeOldImages(existing);

  res.json({ message: "Service deleted" });
}

export async function listPublicServices(req, res) {
  const [rows] = await pool.query(
    `SELECT id, slug, title, category, short_description, chips, footer_line, icon_key, icon_url, image_url, hero_image_url, display_order
     FROM services ORDER BY display_order ASC, id ASC`
  );
  res.json({ services: rows });
}

export async function getPublicService(req, res) {
  const [rows] = await pool.query("SELECT * FROM services WHERE slug = ?", [req.params.slug]);
  if (!rows[0]) return res.status(404).json({ message: "Service not found" });

  res.json({ service: rows[0] });
}