const templates = {
  shortlisted: {
    subject: (job) => `You have been shortlisted: ${job}`,
    message: (job) =>
      `Thank you for applying for ${job} at Iconiq Nepal. We are pleased to tell you that you have been shortlisted. We will contact you soon about the next steps.`,
  },
  hired: {
    subject: (job) => `Congratulations, you are hired: ${job}`,
    message: (job) =>
      `We are happy to tell you that you have been selected for ${job} at Iconiq Nepal. We will contact you soon with joining details.`,
  },
  rejected: {
    subject: (job) => `Update on your application: ${job}`,
    message: (job) =>
      `Thank you for applying for ${job} at Iconiq Nepal and for the time you gave us. After careful review, we will not be moving forward with your application. We wish you the best.`,
  },
};

export function buildApplicationEmail(application, status) {
  const template = templates[status];
  if (!template) return null;

  const job = application.job_title;

  return {
    to: application.email,
    subject: template.subject(job),
    text: `Dear ${application.name},\n\n${template.message(job)}\n\nRegards,\nIconiq Nepal`,
  };
}