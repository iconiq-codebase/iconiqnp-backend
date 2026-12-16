import { pool } from "../../config/db.js";

async function findPhoto() {
  const [rows] = await pool.query(
    "SELECT image_url, image_public_id FROM team_settings WHERE id = 1"
  );
  return rows[0] || { image_url: null, image_public_id: null };
}

export async function getGroupPhoto(req, res) {
  const photo = await findPhoto();
  res.json({ photo });
}

export async function updateGroupPhoto(req, res) {
  const { image_url, image_public_id } = req.body;

  await pool.query(
    `INSERT INTO team_settings (id, image_url, image_public_id)
     VALUES (1, ?, ?)
     ON DUPLICATE KEY UPDATE
      image_url = VALUES(image_url),
      image_public_id = VALUES(image_public_id)`,
    [image_url, image_public_id]
  );

  const photo = await findPhoto();
  res.json({ photo });
}