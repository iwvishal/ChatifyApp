// import { Resend } from "resend";
import { ENV } from "./env.js";

// export const resendClient = new Resend(ENV.RESEND_API_KEY);


// export const sender = {
//   email: ENV.EMAIL_FROM,
//   name: ENV.EMAIL_FROM_NAME,
// };

import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

export const sender = {
  name: process.env.EMAIL_FROM_NAME || "Chatify",
  email: process.env.EMAIL_FROM || process.env.GMAIL_USER,
};
