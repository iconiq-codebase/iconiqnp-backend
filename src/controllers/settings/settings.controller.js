import { pool } from "../../config/db.js";
import { deleteImage } from "../../utils/cloudinaryupload.js";

const fields = [
  "site_name",
  "logo_url",
  "logo_public_id",
  "footer_text",
  "phones",
  "email",
  "address",
  "map_url",
  "facebook_url",
  "instagram_url",
  "linkedin_url",
  "tiktok_url",
  "whatsapp",
];

async function findSettings() {
  const [rows] = await pool.query("SELECT * FROM site_settings WHERE id = 1");
  const row = rows[0];
  if (!row) return null;

  const phones = typeof row.phones === "string" ? JSON.parse(row.phones) : row.phones;
  return { ...row, phones: phones || [] };
}

export async function getSettings(req, res) {
  const settings = await findSettings();
  res.json({ settings: settings || {} });
}

export async function getPublicSettings(req, res) {
  const { id, logo_public_id, updated_at, ...settings } = (await findSettings()) || {};
  res.json({ settings });
}

export async function updateSettings(req, res) {
  const existing = await findSettings();
  const values = fields.map((field) =>
    field === "phones" ? JSON.stringify(req.body.phones) : req.body[field]
  );

  await pool.query(
    `INSERT INTO site_settings (id, ${fields.join(", ")})
     VALUES (1, ${fields.map(() => "?").join(", ")})
     ON DUPLICATE KEY UPDATE ${fields.map((field) => `${field} = ?`).join(", ")}`,
    [...values, ...values]
  );

  if (existing?.logo_public_id && existing.logo_public_id !== req.body.logo_public_id) {
    await deleteImage(existing.logo_public_id);
  }

  const settings = await findSettings();
  res.json({ settings });
}