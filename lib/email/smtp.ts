import "server-only";

import nodemailer, { type Transporter } from "nodemailer";

let transporter: Transporter | undefined;

export function getZeptoMailTransporter() {
  const apiKey = process.env.ZEPTOMAIL_API_KEY;
  if (!apiKey) {
    throw new Error("ZEPTOMAIL_API_KEY is not configured.");
  }

  transporter ??= nodemailer.createTransport({
    host: "smtp.zeptomail.com",
    port: 465,
    secure: true,
    auth: {
      user: "emailapikey",
      pass: apiKey,
    },
  });

  return transporter;
}
