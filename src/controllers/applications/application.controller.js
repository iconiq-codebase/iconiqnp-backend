import cloudinary from "../../config/cloudinary/cloudinary.js";
import { FOLDERS } from "../../config/cloudinary/cloudinaryfolders.js";
import { pool } from "../../config/db.js";
import { buildApplicationEmail } from "../../utils/applicationemails.js";
import { deleteImage, uploadBuffer } from "../../utils/cloudinaryupload.js";
import { sendMail } from "../../utils/mailer.js";
import { parseId } from "../../utils/parseId.js";

const statuses = ["new", "reviewed", "shortlisted", "rejected", "hired"];

async function findApplication(id) {
  const [rows] = await pool.query("SELECT * FROM applications WHERE id = ?", [id]);
  return rows[0];
}

export async function submitApplication(req, res) {
  const d = req.body;

  if (!req.file) {
    return res.status(400).json({
      message: "Invalid input",
      errors: { resume: ["Upload your resume as a PDF"] },
    });
  }

  if (req.file.buffer.subarray(0, 5).toString("latin1") !== "%PDF-") {
    return res.status(400).json({
      message: "Invalid input",
      errors: { resume: ["The file is not a valid PDF"] },
    });
  }

  let jobTitle = "General application";

  if (d.job_id) {
    const [jobs] = await pool.query(
      `SELECT title FROM jobs
       WHERE id = ? AND status = 'published' AND is_open = 1
         AND (deadline IS NULL OR deadline >= CURDATE())`,
      [d.job_id]
    );

    if (jobs.length === 0) {
      return res.status(400).json({ message: "This position is not open for applications" });
    }

    jobTitle = jobs[0].title;
  }

  const uploaded = await uploadBuffer(req.file.buffer, FOLDERS.resume, {
    resource_type: "image",
    type: "authenticated",
  });

  try {
    await pool.query(
      `INSERT INTO applications
        (job_id, job_title, name, email, phone, cover_letter, resume_key, resume_name)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        d.job_id,
        jobTitle,
        d.name,
        d.email,
        d.phone,
        d.cover_letter,
        uploaded.public_id,
        req.file.originalname.slice(0, 255),
      ]
    );
  } catch (error) {
    await cloudinary.uploader
      .destroy(uploaded.public_id, { resource_type: "image", type: "authenticated" })
      .catch(() => {});
    throw error;
  }

  res.status(201).json({ message: "Application submitted" });
}

export async function listApplications(req, res) {
  const conditions = [];
  const params = [];

  if (statuses.includes(req.query.status)) {
    conditions.push("status = ?");
    params.push(req.query.status);
  }

  const jobId = Number(req.query.job_id);
  if (Number.isInteger(jobId) && jobId > 0) {
    conditions.push("job_id = ?");
    params.push(jobId);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  const [rows] = await pool.query(
    `SELECT * FROM applications ${where} ORDER BY id DESC`,
    params
  );

  res.json({ applications: rows });
}

export async function getApplication(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const application = await findApplication(id);
  if (!application) return res.status(404).json({ message: "Application not found" });

  res.json({ application });
}

export async function setApplicationStatus(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findApplication(id);
  if (!existing) return res.status(404).json({ message: "Application not found" });

  const { status } = req.body;

  const [result] = await pool.query(
    "UPDATE applications SET status = ? WHERE id = ? AND status <> ?",
    [status, id, status]
  );

  const application = await findApplication(id);
  const email = result.affectedRows ? buildApplicationEmail(application, status) : null;
  let emailSent = null;

  if (email) {
    try {
      await sendMail(email);
      emailSent = true;
    } catch (error) {
      console.error(error);
      emailSent = false;
    }
  }

  res.json({ application, emailSent });
}

export async function getResumeUrl(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const application = await findApplication(id);
  if (!application) return res.status(404).json({ message: "Application not found" });

  if (!application.resume_key) {
    return res.status(404).json({ message: "No resume uploaded" });
  }

  const url = cloudinary.utils.private_download_url(application.resume_key, "pdf", {
    resource_type: "image",
    type: "authenticated",
    attachment: true,
    expires_at: Math.floor(Date.now() / 1000) + 300,
  });

  res.json({ url, filename: application.resume_name });
}

export async function deleteApplication(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findApplication(id);
  if (!existing) return res.status(404).json({ message: "Application not found" });

  await pool.query("DELETE FROM applications WHERE id = ?", [id]);
  await deleteImage(existing.resume_key, { resource_type: "image", type: "authenticated" });

  res.json({ message: "Application deleted" });
}