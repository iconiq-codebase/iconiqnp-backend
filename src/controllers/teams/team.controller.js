import { pool } from "../../config/db.js";

function parseId(req, res) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    res.status(400).json({ message: "Invalid id" });
    return null;
  }

  return id;
}

async function findMember(id) {
  const [rows] = await pool.query("SELECT * FROM teams WHERE id = ?", [id]);
  return rows[0];
}

export async function listPublicMembers(req, res) {
  const [rows] = await pool.query(
    `SELECT id, name, position, email, description, image_url,
      facebook_url, instagram_url, linkedin_url, twitter_url
     FROM teams
     ORDER BY display_order ASC, id ASC`
  );
  res.json({ members: rows });
}

export async function listMembers(req, res) {
  const [rows] = await pool.query(
    "SELECT * FROM teams ORDER BY display_order ASC, id ASC"
  );
  res.json({ members: rows });
}

export async function getMember(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const member = await findMember(id);
  if (!member) return res.status(404).json({ message: "Team member not found" });

  res.json({ member });
}

export async function createMember(req, res) {
  const d = req.body;

  const [result] = await pool.query(
    `INSERT INTO teams
      (name, position, email, description, image_url, image_public_id,
       facebook_url, instagram_url, linkedin_url, twitter_url, display_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      d.name,
      d.position,
      d.email,
      d.description,
      d.image_url,
      d.image_public_id,
      d.facebook_url,
      d.instagram_url,
      d.linkedin_url,
      d.twitter_url,
      d.display_order,
    ]
  );

  const member = await findMember(result.insertId);
  res.status(201).json({ member });
}

export async function updateMember(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findMember(id);
  if (!existing) return res.status(404).json({ message: "Team member not found" });

  const d = req.body;

  await pool.query(
    `UPDATE teams SET
      name = ?, position = ?, email = ?, description = ?, image_url = ?, image_public_id = ?,
      facebook_url = ?, instagram_url = ?, linkedin_url = ?, twitter_url = ?,
      display_order = ?
     WHERE id = ?`,
    [
      d.name,
      d.position,
      d.email,
      d.description,
      d.image_url,
      d.image_public_id,
      d.facebook_url,
      d.instagram_url,
      d.linkedin_url,
      d.twitter_url,
      d.display_order,
      id,
    ]
  );

  const member = await findMember(id);
  res.json({ member });
}

export async function deleteMember(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findMember(id);
  if (!existing) return res.status(404).json({ message: "Team member not found" });

  await pool.query("DELETE FROM teams WHERE id = ?", [id]);
  res.json({ message: "Team member deleted" });
}