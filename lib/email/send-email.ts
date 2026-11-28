import "server-only";

import { readFile } from "node:fs/promises";
import path from "node:path";
import { getZeptoMailTransporter } from "@/lib/email/smtp";

export type LeadEmailTemplate =
  | "lead-admin"
  | "lead-confirmation"
  | "career-application-admin"
  | "career-application-confirmation";

type SendEmailOptions = {
  to: string;
  subject: string;
  template: LeadEmailTemplate;
  replacements: Record<string, string>;
  replyTo?: string;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

async function renderTemplate(
  template: LeadEmailTemplate,
  replacements: Record<string, string>,
) {
  const templatePath = path.join(
    process.cwd(),
    "email-templates",
    `${template}.html`,
  );
  const source = await readFile(templatePath, "utf8");

  return source.replace(/{{(\w+)}}/g, (placeholder, key: string) => {
    if (!(key in replacements)) {
      throw new Error(`Missing email template replacement: ${key}`);
    }

    return escapeHtml(replacements[key]);
  });
}

export async function sendEmail({
  to,
  subject,
  template,
  replacements,
  replyTo,
}: SendEmailOptions) {
  const from = process.env.EMAIL_FROM;
  if (!from) {
    throw new Error("EMAIL_FROM is not configured.");
  }
  if (!to.trim()) {
    throw new Error("Email recipient is not configured.");
  }

  const html = await renderTemplate(template, replacements);
  await getZeptoMailTransporter().sendMail({
    from: {
      name: "Diboruwa Drone Delivery",
      address: from,
    },
    to,
    subject,
    html,
    ...(replyTo ? { replyTo } : {}),
  });
}
