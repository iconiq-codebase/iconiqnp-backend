import { readFile } from "node:fs/promises";
import { pool } from "../config/db.js";
import { deliverMail } from "./mailer.js";

const maxAttempts = 5;
const retryMinutes = 10;
let running = false;

async function processQueue() {
  if (running) return;
  running = true;

  try {
    const [rows] = await pool.query(
      "SELECT * FROM mail_queue WHERE status = 'pending' AND send_at <= NOW() ORDER BY id ASC LIMIT 20"
    );

    for (const mail of rows) {
      try {
        const attachments = mail.attachment_path
          ? [
              {
                filename: mail.attachment_name,
                content: (await readFile(mail.attachment_path)).toString("base64"),
              },
            ]
          : undefined;

        await deliverMail({
          to: mail.to_email,
          subject: mail.subject,
          text: mail.text_body ?? undefined,
          html: mail.html_body ?? undefined,
          attachments,
        });

        await pool.query("UPDATE mail_queue SET status = 'sent' WHERE id = ?", [mail.id]);
      } catch (error) {
        const attempts = mail.attempts + 1;
        const failed = attempts >= maxAttempts;
        console.error(`Mail ${mail.id} failed (attempt ${attempts}):`, error.message);

        await pool.query(
          "UPDATE mail_queue SET attempts = ?, status = ?, send_at = DATE_ADD(NOW(), INTERVAL ? MINUTE) WHERE id = ?",
          [attempts, failed ? "failed" : "pending", retryMinutes, mail.id]
        );
      }
    }
  } catch (error) {
    console.error("Mail queue error:", error.message);
  } finally {
    running = false;
  }
}

export function startMailQueue() {
  processQueue();
  setInterval(processQueue, 60 * 1000);
}