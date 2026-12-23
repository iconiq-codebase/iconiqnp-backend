import { pool } from "../../config/db.js";
import { deleteImage } from "../../utils/cloudinaryupload.js";

const defaults = {
  site_name: "Iconiq NP",
  footer_text:
    "We build fast, beautiful websites and digital products that help businesses grow online and reach more customers.",
  phones: ["+977 986-468-7572", "+977 970-533-7437"],
  email: "info@iconiqnp.com",
  address: "Jana Sahayogi Marga, New Baneshwor, Kathmandu, Nepal",
  facebook_url: "https://www.facebook.com/iconiqnep",
  instagram_url: "https://www.instagram.com/iconiqnep",
  linkedin_url: "https://www.linkedin.com/in/iconiq",
  tiktok_url: "https://www.tiktok.com/@iconiqnep",
  whatsapp: "+9779864687572",
};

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

function withDefaults(row) {
  const settings = { ...row };

  for (const [key, value] of Object.entries(defaults)) {
    if (!settings[key] || settings[key].length === 0) settings[key] = value;
  }

  return settings;
}

export async function getSettings(req, res) {
  res.json({ settings: withDefaults(await findSettings()) });
}

export async function getPublicSettings(req, res) {
  const { id, logo_public_id, updated_at, ...settings } = withDefaults(await findSettings());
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

  res.json({ settings: withDefaults(await findSettings()) });
}