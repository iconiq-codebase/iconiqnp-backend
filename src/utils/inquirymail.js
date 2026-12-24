import { fileURLToPath } from "node:url";
import { deliverMail, sendMail } from "./mailer.js";

const pdfPath = fileURLToPath(new URL("../assets/iconiq-services.pdf", import.meta.url));

const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

const signature = `Iconiq NP
info@iconiqnp.com
+977 986-468-7572 / +977 970-533-7437`;

const statusMails = {
  read: {
    subject: "We have reviewed your inquiry",
    body: "Our team has received and reviewed your message. We will get back to you shortly.",
  },
  replied: {
    subject: "We have responded to your inquiry",
    body: "Our team has responded to your inquiry. If you have not heard from us or have more questions, please contact us using the details below.",
  },
};

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => entities[char]);
}

function buildMail(name, body) {
  const text = `Hello ${name},

${body}

Regards,
${signature}`;

  const html = `
    <div style="font-family: Arial, sans-serif; font-size: 15px; line-height: 1.6; color: #222222; max-width: 560px;">
      <img src="https://iconiqnp.com/logo.png" alt="Iconiq NP" width="140" style="display: block; margin-bottom: 24px;">
      <p>Hello ${escapeHtml(name)},</p>
      <p>${escapeHtml(body)}</p>
      <p>Regards,<br>${signature.replace(/\n/g, "<br>")}</p>
    </div>
  `;

  return { text, html };
}

export async function sendInquiryMail({ name, email, service }) {
  const intro = service && service !== "Other"
    ? `Thank you for your inquiry about ${service}.`
    : "Thank you for your inquiry.";
  const body = `${intro} We have received your message and our team will get back to you shortly. Please find our services attached.`;

  await sendMail({
    to: email,
    subject: "Thank you for contacting Iconiq NP",
    ...buildMail(name, body),
    attachmentPath: pdfPath,
    attachmentName: "Iconiq-Services.pdf",
  });
}

export async function sendInquiryStatusMail({ name, email }, status) {
  const mail = statusMails[status];
  if (!mail) return;

  await deliverMail({
    to: email,
    subject: mail.subject,
    ...buildMail(name, mail.body),
  });
}