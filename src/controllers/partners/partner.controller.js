import { pool } from "../../config/db.js";
import { parseId } from "../../utils/parseId.js";
import { deleteImage } from "../../utils/cloudinaryupload.js";

async function findPartner(id) {
  const [rows] = await pool.query("SELECT * FROM partners WHERE id = ?", [id]);
  return rows[0];
}

export async function listPartners(req, res) {
  const [rows] = await pool.query(
    "SELECT * FROM partners ORDER BY display_order ASC, id ASC"
  );
  res.json({ partners: rows });
}

export async function listPublicPartners(req, res) {
  const [rows] = await pool.query(
    `SELECT id, name, logo_url, website_url
     FROM partners
     WHERE status = 'published'
     ORDER BY display_order ASC, id ASC`
  );
  res.json({ partners: rows });
}

export async function getPartner(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const partner = await findPartner(id);
  if (!partner) return res.status(404).json({ message: "Partner not found" });

  res.json({ partner });
}

export async function createPartner(req, res) {
  const d = req.body;

  const [result] = await pool.query(
    `INSERT INTO partners
      (name, logo_url, logo_public_id, website_url, display_order, status)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [d.name, d.logo_url, d.logo_public_id, d.website_url, d.display_order, d.status]
  );

  const partner = await findPartner(result.insertId);
  res.status(201).json({ partner });
}

export async function updatePartner(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findPartner(id);
  if (!existing) return res.status(404).json({ message: "Partner not found" });

  const d = req.body;

  await pool.query(
    `UPDATE partners SET
      name = ?, logo_url = ?, logo_public_id = ?, website_url = ?,
      display_order = ?, status = ?
     WHERE id = ?`,
    [d.name, d.logo_url, d.logo_public_id, d.website_url, d.display_order, d.status, id]
  );

  if (existing.logo_public_id && existing.logo_public_id !== d.logo_public_id) {
    await deleteImage(existing.logo_public_id);
  }

  const partner = await findPartner(id);
  res.json({ partner });
}

export async function setPartnerStatus(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findPartner(id);
  if (!existing) return res.status(404).json({ message: "Partner not found" });

  await pool.query("UPDATE partners SET status = ? WHERE id = ?", [req.body.status, id]);

  const partner = await findPartner(id);
  res.json({ partner });
}

export async function deletePartner(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findPartner(id);
  if (!existing) return res.status(404).json({ message: "Partner not found" });

  await pool.query("DELETE FROM partners WHERE id = ?", [id]);
  await deleteImage(existing.logo_public_id);

  res.json({ message: "Partner deleted" });
}