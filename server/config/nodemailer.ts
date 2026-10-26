import { createTransport } from "nodemailer";

// Create a transporter object using SMTP transport
const transporter = createTransport({
  host: "smtp-relay.brevo.com", // Replace with your SMTP server
  port: 587,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const sendEmail = async ({ to, subject, body }: { to: string; subject: string; body: string }) => {
  const response = await transporter.sendMail({
    from: process.env.SENDER_EMAIL,
    to: to,
    subject: subject,
    html: body,
  });

  return response;
};

export default sendEmail;
