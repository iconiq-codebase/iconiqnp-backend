import { pool } from "../config/db.js";

export async function deliverMail({ to, subject, text, html, attachments }) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.MAIL_FROM,
      to,
      subject,
      text,
      html,
      attachments,
    }),
    signal: AbortSignal.timeout(attachments ? 60000 : 10000),
  });

  if (!response.ok) {
    throw new Error(`Resend error ${response.status}: ${await response.text()}`);
  }
}

export async function sendMail({ to, subject, text, html, attachmentPath, attachmentName }) {
  await pool.query(
    `INSERT INTO mail_queue
      (to_email, subject, text_body, html_body, attachment_path, attachment_name, send_at)
     VALUES (?, ?, ?, ?, ?, ?, DATE_ADD(NOW(), INTERVAL 1 HOUR))`,
    [to, subject, text ?? null, html ?? null, attachmentPath ?? null, attachmentName ?? null]
  );
}