import cloudinary from "../../config/cloudinary/cloudinary.js";
import { pool } from "../../config/db.js";

async function loadPopup() {
  const [settings] = await pool.query("SELECT is_active FROM popup_settings WHERE id = 1");
  const [slides] = await pool.query(
    `SELECT id, image_url, image_public_id, link_url, display_order
     FROM popup_slides
     ORDER BY display_order ASC, id ASC`
  );
  return { is_active: Boolean(settings[0]?.is_active), slides };
}

export async function getPopup(req, res) {
  res.json({ popup: await loadPopup() });
}

export async function getPublicPopup(req, res) {
  const popup = await loadPopup();

  if (!popup.is_active || popup.slides.length === 0) {
    return res.json({ popup: null });
  }

  res.json({
    popup: {
      slides: popup.slides.map((slide) => ({
        id: slide.id,
        image_url: slide.image_url,
        link_url: slide.link_url,
      })),
    },
  });
}

export async function savePopup(req, res) {
  const { is_active, slides } = req.body;

  const [previous] = await pool.query("SELECT image_public_id FROM popup_slides");

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();
    await connection.query("UPDATE popup_settings SET is_active = ? WHERE id = 1", [
      is_active ? 1 : 0,
    ]);
    await connection.query("DELETE FROM popup_slides");

    for (const [index, slide] of slides.entries()) {
      await connection.query(
        `INSERT INTO popup_slides (image_url, image_public_id, link_url, display_order)
         VALUES (?, ?, ?, ?)`,
        [slide.image_url, slide.image_public_id, slide.link_url, index]
      );
    }

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }

  const kept = new Set(slides.map((slide) => slide.image_public_id));

  await Promise.all(
    previous
      .filter((row) => !kept.has(row.image_public_id))
      .map((row) =>
        cloudinary.uploader
          .destroy(row.image_public_id, { resource_type: "image" })
          .catch(() => {})
      )
  );

  res.json({ popup: await loadPopup() });
}

export async function setPopupStatus(req, res) {
  const { is_active } = req.body;

  if (is_active) {
    const [rows] = await pool.query("SELECT COUNT(*) AS total FROM popup_slides");

    if (rows[0].total === 0) {
      return res
        .status(400)
        .json({ message: "Add at least one slide before turning the popup on" });
    }
  }

  await pool.query("UPDATE popup_settings SET is_active = ? WHERE id = 1", [
    is_active ? 1 : 0,
  ]);

  res.json({ popup: await loadPopup() });
}