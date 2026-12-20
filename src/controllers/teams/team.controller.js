import { pool } from "../../config/db.js";
import { deleteImage } from "../../utils/cloudinaryupload.js";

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

function memberValues(d) {
  return [
    d.name,
    d.position,
    d.email,
    d.show_email ? 1 : 0,
    d.description,
    d.image_url,
    d.image_public_id,
    d.facebook_url,
    d.show_facebook ? 1 : 0,
    d.instagram_url,
    d.show_instagram ? 1 : 0,
    d.linkedin_url,
    d.show_linkedin ? 1 : 0,
    d.twitter_url,
    d.show_twitter ? 1 : 0,
    d.display_order,
  ];
}

export async function listPublicMembers(req, res) {
  const [rows] = await pool.query(
    `SELECT id, name, position, description, image_url,
      IF(show_email = 1, email, NULL) AS email,
      IF(show_facebook = 1, facebook_url, NULL) AS facebook_url,
      IF(show_instagram = 1, instagram_url, NULL) AS instagram_url,
      IF(show_linkedin = 1, linkedin_url, NULL) AS linkedin_url,
      IF(show_twitter = 1, twitter_url, NULL) AS twitter_url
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
  const [result] = await pool.query(
    `INSERT INTO teams
      (name, position, email, show_email, description, image_url, image_public_id,
       facebook_url, show_facebook, instagram_url, show_instagram,
       linkedin_url, show_linkedin, twitter_url, show_twitter, display_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    memberValues(req.body)
  );

  const member = await findMember(result.insertId);
  res.status(201).json({ member });
}

export async function updateMember(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findMember(id);
  if (!existing) return res.status(404).json({ message: "Team member not found" });

  await pool.query(
    `UPDATE teams SET
      name = ?, position = ?, email = ?, show_email = ?, description = ?,
      image_url = ?, image_public_id = ?,
      facebook_url = ?, show_facebook = ?, instagram_url = ?, show_instagram = ?,
      linkedin_url = ?, show_linkedin = ?, twitter_url = ?, show_twitter = ?,
      display_order = ?
     WHERE id = ?`,
    [...memberValues(req.body), id]
  );

  if (existing.image_public_id && existing.image_public_id !== req.body.image_public_id) {
    await deleteImage(existing.image_public_id);
  }

  const member = await findMember(id);
  res.json({ member });
}

export async function deleteMember(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findMember(id);
  if (!existing) return res.status(404).json({ message: "Team member not found" });

  await pool.query("DELETE FROM teams WHERE id = ?", [id]);
  await deleteImage(existing.image_public_id);

  res.json({ message: "Team member deleted" });
}