import cloudinary from "../../config/cloudinary/cloudinary.js";
import { pool } from "../../config/db.js";

function todayInNepal() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(new Date());
}

function getStatus(startDate, endDate, slideCount) {
  if (!startDate || !endDate || slideCount === 0) return "off";

  const today = todayInNepal();

  if (today < startDate) return "scheduled";
  if (today > endDate) return "ended";
  return "live";
}

async function loadPopup() {
  const [settings] = await pool.query(
    `SELECT DATE_FORMAT(start_date, '%Y-%m-%d') AS start_date,
            DATE_FORMAT(end_date, '%Y-%m-%d') AS end_date
     FROM popup_settings
     WHERE id = 1`
  );
  const [slides] = await pool.query(
    `SELECT id, image_url, image_public_id, link_url, display_order
     FROM popup_slides
     ORDER BY display_order ASC, id ASC`
  );

  const startDate = settings[0]?.start_date ?? null;
  const endDate = settings[0]?.end_date ?? null;

  return {
    start_date: startDate,
    end_date: endDate,
    status: getStatus(startDate, endDate, slides.length),
    slides,
  };
}

export async function getPopup(req, res) {
  res.json({ popup: await loadPopup() });
}

export async function getPublicPopup(req, res) {
  const popup = await loadPopup();

  if (popup.status !== "live") {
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
  const { start_date, end_date, slides } = req.body;

  const [previous] = await pool.query("SELECT image_public_id FROM popup_slides");

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();
    await connection.query(
      "UPDATE popup_settings SET start_date = ?, end_date = ? WHERE id = 1",
      [start_date, end_date]
    );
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