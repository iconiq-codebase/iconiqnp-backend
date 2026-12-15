import { fileURLToPath } from "node:url";
import { sendMail } from "./mailer.js";

const pdfPath = fileURLToPath(new URL("../assets/iconiq-services.pdf", import.meta.url));

const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => entities[char]);
}

export async function sendInquiryMail({ name, email, service }) {
  const intro = service
    ? `Thank you for your inquiry about ${service}.`
    : "Thank you for your inquiry.";
  const body = `${intro} We have received your message and our team will get back to you shortly. Please find our services attached.`;

  const text = `Hello ${name},

${body}

Regards,
Iconiq NP
info@iconiqnp.com
+977 986-468-7572 / +977 970-533-7437`;

  const html = `
    <div style="font-family: Arial, sans-serif; font-size: 15px; line-height: 1.6; color: #222222; max-width: 560px;">
      <img src="https://iconiqnp.com/logo.png" alt="Iconiq NP" width="140" style="display: block; margin-bottom: 24px;">
      <p>Hello ${escapeHtml(name)},</p>
      <p>${escapeHtml(body)}</p>
      <p>Regards,<br>Iconiq NP<br>info@iconiqnp.com<br>+977 986-468-7572 / +977 970-533-7437</p>
    </div>
  `;

  await sendMail({
    to: email,
    subject: "Thank you for contacting Iconiq NP",
    text,
    html,
    attachmentPath: pdfPath,
    attachmentName: "Iconiq-Services.pdf",
  });
}