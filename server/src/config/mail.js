

import nodemailer from "nodemailer";

export default async function sendEmail({ to, subject, html }) {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.verify();

  return transporter.sendMail({
    from: `"LMS Management" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  });
}