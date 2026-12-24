import { pool } from "../../config/db.js";
import { parseId } from "../../utils/parseId.js";
import { sendInquiryMail, sendInquiryStatusMail } from "../../utils/inquiryMail.js";

const statuses = ["new", "read", "replied"];

async function findInquiry(id) {
  const [rows] = await pool.query("SELECT * FROM contact_inquiries WHERE id = ?", [id]);
  return rows[0];
}

export async function submitInquiry(req, res) {
  const d = req.body;

  await pool.query(
    "INSERT INTO contact_inquiries (name, email, phone, service, message) VALUES (?, ?, ?, ?, ?)",
    [d.name, d.email, d.phone, d.service, d.message]
  );

  res.status(201).json({ message: "Message sent" });

  try {
    await sendInquiryMail(d);
  } catch (error) {
    console.error("Inquiry email failed:", error.message);
  }
}

export async function listInquiries(req, res) {
  const filtered = statuses.includes(req.query.status);

  const [rows] = await pool.query(
    `SELECT * FROM contact_inquiries ${filtered ? "WHERE status = ?" : ""} ORDER BY id DESC`,
    filtered ? [req.query.status] : []
  );

  res.json({ inquiries: rows });
}

export async function getInquiry(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const inquiry = await findInquiry(id);
  if (!inquiry) return res.status(404).json({ message: "Inquiry not found" });

  res.json({ inquiry });
}

export async function setInquiryStatus(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findInquiry(id);
  if (!existing) return res.status(404).json({ message: "Inquiry not found" });

  const { status } = req.body;
  let leftNew = false;

  if (status !== "new") {
    const [result] = await pool.query(
      "UPDATE contact_inquiries SET status = ? WHERE id = ? AND status = 'new'",
      [status, id]
    );
    leftNew = result.affectedRows === 1;
  }

  if (!leftNew) {
    await pool.query("UPDATE contact_inquiries SET status = ? WHERE id = ?", [status, id]);
  }

  const inquiry = await findInquiry(id);
  let email = null;

  if (leftNew) {
    try {
      await sendInquiryStatusMail(inquiry, status);
      email = "ok";
    } catch (error) {
      console.error("Inquiry status email failed:", error.message);
      email = "failed";
    }
  }

  res.json({ inquiry, email });
}

export async function deleteInquiry(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findInquiry(id);
  if (!existing) return res.status(404).json({ message: "Inquiry not found" });

  await pool.query("DELETE FROM contact_inquiries WHERE id = ?", [id]);
  res.json({ message: "Inquiry deleted" });
}