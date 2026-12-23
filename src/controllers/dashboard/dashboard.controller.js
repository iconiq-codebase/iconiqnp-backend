import { pool } from "../../config/db.js";

const DAYS = 14;

const countQueries = [
  ["projects", "projects", "SELECT COUNT(*) AS total FROM projects"],
  ["teams", "teams", "SELECT COUNT(*) AS total FROM teams"],
  ["openJobs", "careers", "SELECT COUNT(*) AS total FROM jobs WHERE status = 'published' AND is_open = 1"],
  ["applications", "careers", "SELECT COUNT(*) AS total FROM applications"],
  ["inquiries", "inquiries", "SELECT COUNT(*) AS total FROM contact_inquiries"],
  ["reviews", "reviews", "SELECT COUNT(*) AS total FROM reviews"],
  ["partners", "partners", "SELECT COUNT(*) AS total FROM partners"],
  ["blogs", "blogs", "SELECT COUNT(*) AS total FROM blogs"],
  ["services", "services", "SELECT COUNT(*) AS total FROM services"],
];

const trends = [
  ["applications", "careers", "applications"],
  ["inquiries", "inquiries", "contact_inquiries"],
];

const recentQueries = [
  [
    "applications",
    "careers",
    "SELECT id, name, email, job_title, status, created_at FROM applications ORDER BY created_at DESC LIMIT 5",
  ],
  [
    "inquiries",
    "inquiries",
    "SELECT id, name, email, message, status, created_at FROM contact_inquiries ORDER BY created_at DESC LIMIT 5",
  ],
];

const getLastDays = (today) =>
  Array.from({ length: DAYS }, (_, index) => {
    const date = new Date(`${today}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() - (DAYS - 1 - index));
    return date.toISOString().slice(0, 10);
  });

export const getDashboard = async (req, res, next) => {
  try {
    const canView = (moduleName) =>
      req.admin.is_super || req.admin.permissions[moduleName]?.includes("view");

    const counts = {};

    for (const [key, moduleName, sql] of countQueries) {
      if (!canView(moduleName)) continue;
      const [rows] = await pool.query(sql);
      counts[key] = rows[0].total;
    }

    const [dateRows] = await pool.query("SELECT DATE_FORMAT(CURDATE(), '%Y-%m-%d') AS today");
    const daily = getLastDays(dateRows[0].today).map((date) => ({ date }));
    const statuses = {};

    for (const [key, moduleName, table] of trends) {
      if (!canView(moduleName)) continue;

      const [dayRows] = await pool.query(
        `SELECT DATE_FORMAT(created_at, '%Y-%m-%d') AS date, COUNT(*) AS total
         FROM ${table}
         WHERE created_at >= CURDATE() - INTERVAL ? DAY
         GROUP BY date`,
        [DAYS - 1]
      );

      const totals = new Map(dayRows.map((row) => [row.date, row.total]));

      daily.forEach((day) => {
        day[key] = totals.get(day.date) || 0;
      });

      const [statusRows] = await pool.query(
        `SELECT status, COUNT(*) AS total FROM ${table} GROUP BY status`
      );

      statuses[key] = statusRows;
    }

    const recent = {};

    for (const [key, moduleName, sql] of recentQueries) {
      if (!canView(moduleName)) continue;
      const [rows] = await pool.query(sql);
      recent[key] = rows;
    }

    res.json({ counts, daily, statuses, recent });
  } catch (error) {
    next(error);
  }
};