import { pool } from "../../config/db.js";
import { parseId } from "../../utils/parseId.js";
import { uniqueSlug } from "../../utils/slug.js";

async function findJob(id) {
  const [rows] = await pool.query("SELECT * FROM jobs WHERE id = ?", [id]);
  return rows[0];
}

export async function listJobs(req, res) {
  const { status } = req.query;
  const filtered = status === "draft" || status === "published";

  const [rows] = await pool.query(
    `SELECT * FROM jobs ${filtered ? "WHERE status = ?" : ""} ORDER BY id DESC`,
    filtered ? [status] : []
  );

  res.json({ jobs: rows });
}

export async function getJob(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const job = await findJob(id);
  if (!job) return res.status(404).json({ message: "Job not found" });

  res.json({ job });
}

export async function createJob(req, res) {
  const d = req.body;
  const slug = await uniqueSlug("jobs", d.title);

  const [result] = await pool.query(
    `INSERT INTO jobs
      (title, slug, level, department, experience, work_mode, employment_type,
       salary, description, requirements, responsibilities, deadline, status, is_open)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      d.title,
      slug,
      d.level,
      d.department,
      d.experience,
      d.work_mode,
      d.employment_type,
      d.salary,
      d.description,
      d.requirements,
      d.responsibilities,
      d.deadline,
      d.status,
      d.is_open ? 1 : 0,
    ]
  );

  const job = await findJob(result.insertId);
  res.status(201).json({ job });
}

export async function updateJob(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findJob(id);
  if (!existing) return res.status(404).json({ message: "Job not found" });

  const d = req.body;

  await pool.query(
    `UPDATE jobs SET
      title = ?, level = ?, department = ?, experience = ?, work_mode = ?,
      employment_type = ?, salary = ?, description = ?, requirements = ?,
      responsibilities = ?, deadline = ?, status = ?, is_open = ?
     WHERE id = ?`,
    [
      d.title,
      d.level,
      d.department,
      d.experience,
      d.work_mode,
      d.employment_type,
      d.salary,
      d.description,
      d.requirements,
      d.responsibilities,
      d.deadline,
      d.status,
      d.is_open ? 1 : 0,
      id,
    ]
  );

  const job = await findJob(id);
  res.json({ job });
}

export async function setJobStatus(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findJob(id);
  if (!existing) return res.status(404).json({ message: "Job not found" });

  await pool.query("UPDATE jobs SET status = ? WHERE id = ?", [req.body.status, id]);

  const job = await findJob(id);
  res.json({ job });
}

export async function setJobOpen(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findJob(id);
  if (!existing) return res.status(404).json({ message: "Job not found" });

  await pool.query("UPDATE jobs SET is_open = ? WHERE id = ?", [req.body.is_open ? 1 : 0, id]);

  const job = await findJob(id);
  res.json({ job });
}

export async function deleteJob(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findJob(id);
  if (!existing) return res.status(404).json({ message: "Job not found" });

  await pool.query("DELETE FROM jobs WHERE id = ?", [id]);
  res.json({ message: "Job deleted" });
}

export async function listPublicJobs(req, res) {
  const [rows] = await pool.query(
    `SELECT id, title, slug, level, department, experience, work_mode,
            employment_type, salary, description, requirements, responsibilities, deadline
     FROM jobs
     WHERE status = 'published' AND is_open = 1
       AND (deadline IS NULL OR deadline >= CURDATE())
     ORDER BY id DESC`
  );

  res.json({ jobs: rows });
}