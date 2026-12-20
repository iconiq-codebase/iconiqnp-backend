import { pool } from "../../config/db.js";
import { deleteImage } from "../../utils/cloudinaryupload.js";
import { parseId } from "../../utils/parseId.js";

async function findReview(id) {
  const [rows] = await pool.query("SELECT * FROM reviews WHERE id = ?", [id]);
  return rows[0];
}

export async function submitReview(req, res) {
  const d = req.body;

  await pool.query(
    `INSERT INTO reviews (client_name, client_role, review_text, rating, status)
     VALUES (?, ?, ?, ?, 'draft')`,
    [d.client_name, d.client_role, d.review_text, d.rating]
  );

  res.status(201).json({ message: "Thank you, your review was submitted for approval" });
}

export async function listReviews(req, res) {
  const [rows] = await pool.query(
    "SELECT * FROM reviews ORDER BY display_order ASC, id ASC"
  );
  res.json({ reviews: rows });
}

export async function listPublicReviews(req, res) {
  const [rows] = await pool.query(
    `SELECT id, client_name, client_role, review_text, rating, image_url
     FROM reviews
     WHERE status = 'published'
     ORDER BY display_order ASC, id ASC`
  );
  res.json({ reviews: rows });
}

export async function getReview(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const review = await findReview(id);
  if (!review) return res.status(404).json({ message: "Review not found" });

  res.json({ review });
}

export async function createReview(req, res) {
  const d = req.body;

  const [result] = await pool.query(
    `INSERT INTO reviews
      (client_name, client_role, review_text, rating, image_url, image_public_id, display_order, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      d.client_name,
      d.client_role,
      d.review_text,
      d.rating,
      d.image_url,
      d.image_public_id,
      d.display_order,
      d.status,
    ]
  );

  const review = await findReview(result.insertId);
  res.status(201).json({ review });
}

export async function updateReview(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findReview(id);
  if (!existing) return res.status(404).json({ message: "Review not found" });

  const d = req.body;

  await pool.query(
    `UPDATE reviews SET
      client_name = ?, client_role = ?, review_text = ?, rating = ?,
      image_url = ?, image_public_id = ?, display_order = ?, status = ?
     WHERE id = ?`,
    [
      d.client_name,
      d.client_role,
      d.review_text,
      d.rating,
      d.image_url,
      d.image_public_id,
      d.display_order,
      d.status,
      id,
    ]
  );

  if (existing.image_public_id && existing.image_public_id !== d.image_public_id) {
    await deleteImage(existing.image_public_id);
  }

  const review = await findReview(id);
  res.json({ review });
}

export async function setReviewStatus(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findReview(id);
  if (!existing) return res.status(404).json({ message: "Review not found" });

  await pool.query("UPDATE reviews SET status = ? WHERE id = ?", [req.body.status, id]);

  const review = await findReview(id);
  res.json({ review });
}

export async function deleteReview(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findReview(id);
  if (!existing) return res.status(404).json({ message: "Review not found" });

  await pool.query("DELETE FROM reviews WHERE id = ?", [id]);
  await deleteImage(existing.image_public_id);

  res.json({ message: "Review deleted" });
}