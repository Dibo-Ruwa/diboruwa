import { NextResponse } from "next/server";
import { allCountries } from "country-region-data";
import { connectToDatabase } from "@/lib/mongodb";
import { getCareerRole } from "@/lib/career-roles";
import { sendEmail, type LeadEmailTemplate } from "@/lib/email/send-email";
import { consumeSubmissionQuota } from "@/lib/submission-rate-limit";
import { CareerApplication } from "@/models/CareerApplication";

export const runtime = "nodejs";

type EmailNotification = {
  recipient: "admin" | "applicant";
  to: string;
  subject: string;
  template: LeadEmailTemplate;
  replacements: Record<string, string>;
  replyTo?: string;
};

type NotificationStatus = "sent" | "failed";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Please submit a valid application." },
      { status: 400 },
    );
  }

  if (!isRecord(payload)) {
    return NextResponse.json(
      { error: "Please submit a valid application." },
      { status: 400 },
    );
  }

  const data = payload;
  if (
    typeof data.companyWebsite === "string" &&
    data.companyWebsite.trim()
  ) {
    return NextResponse.json(
      { error: "We couldn't accept this application." },
      { status: 400 },
    );
  }

  const fieldErrors: Record<string, string> = {};

  function readText(
    field: string,
    label: string,
    maxLength: number,
    required: boolean,
  ) {
    const rawValue = data[field];
    const value = typeof rawValue === "string" ? rawValue.trim() : "";

    if (required && !value) {
      fieldErrors[field] = `${label} is required.`;
    } else if (value.length > maxLength) {
      fieldErrors[field] = `${label} must be ${maxLength} characters or fewer.`;
    }

    return value;
  }

  const roleSlug = readText("roleSlug", "Role", 100, true);
  const role = getCareerRole(roleSlug);
  if (roleSlug && !role) {
    fieldErrors.roleSlug = "Choose an open role.";
  }

  const name = readText("name", "Name", 120, true);
  const email = readText("email", "Email", 254, true).toLowerCase();
  const phone = readText("phone", "Phone", 40, false);
  const countryCode = readText("countryCode", "Country", 2, true).toUpperCase();
  const state = readText("state", "State or province", 100, true);
  const previousExperience = readText(
    "previousExperience",
    "Previous experience",
    4000,
    true,
  );
  const motivation = readText("motivation", "Motivation", 2000, true);
  const salaryExpectation = readText(
    "salaryExpectation",
    "Salary expectation",
    160,
    true,
  );
  const resumeLink = readText("resumeLink", "Resume link", 2048, true);
  const linkedinUrl = readText("linkedinUrl", "LinkedIn profile", 2048, false);

  const yearsInput = data.yearsExperience;
  const yearsExperience =
    typeof yearsInput === "number"
      ? yearsInput
      : typeof yearsInput === "string" && yearsInput.trim()
        ? Number(yearsInput)
        : Number.NaN;
  if (
    !Number.isInteger(yearsExperience) ||
    yearsExperience < 0 ||
    yearsExperience > 60
  ) {
    fieldErrors.yearsExperience =
      "Years of relevant experience must be a whole number between 0 and 60.";
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = "Enter a valid email address.";
  }

  const country = allCountries.find(([, code]) => code === countryCode);
  if (countryCode && !country) {
    fieldErrors.countryCode = "Choose a valid country.";
  } else if (
    country &&
    country[2].length > 0 &&
    state &&
    !country[2].some(([regionName]) => regionName === state)
  ) {
    fieldErrors.state = "Choose a state or province for the selected country.";
  }

  function isHttpsUrl(value: string) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password;
    } catch {
      return false;
    }
  }

  if (resumeLink && !isHttpsUrl(resumeLink)) {
    fieldErrors.resumeLink = "Enter a valid HTTPS resume link.";
  }

  if (linkedinUrl) {
    let isLinkedInUrl = false;
    try {
      const url = new URL(linkedinUrl);
      isLinkedInUrl =
        isHttpsUrl(linkedinUrl) &&
        (url.hostname === "linkedin.com" || url.hostname === "www.linkedin.com");
    } catch {
      isLinkedInUrl = false;
    }
    if (!isLinkedInUrl) {
      fieldErrors.linkedinUrl = "Enter a valid LinkedIn profile link.";
    }
  }

  if (Object.keys(fieldErrors).length > 0 || !role) {
    return NextResponse.json(
      { error: "Please check the highlighted information.", fieldErrors },
      { status: 400 },
    );
  }

  let application;
  try {
    await connectToDatabase();
    const quota = await consumeSubmissionQuota(request, "career");
    if (!quota.allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait before trying again." },
        {
          status: 429,
          headers: { "Retry-After": String(quota.retryAfterSeconds) },
        },
      );
    }
    application = await CareerApplication.create({
      roleSlug: role.slug,
      roleTitle: role.title,
      name,
      email,
      ...(phone ? { phone } : {}),
      country: country?.[0] ?? "",
      countryCode,
      state,
      yearsExperience,
      previousExperience,
      motivation,
      salaryExpectation,
      resumeLink,
      ...(linkedinUrl ? { linkedinUrl } : {}),
    });
  } catch (error) {
    const errorName = error instanceof Error ? error.name : "UnknownError";
    console.error(
      `Career application could not be processed (${errorName}).`,
    );
    return NextResponse.json(
      {
        error:
          "We couldn't save your application right now. Please try again shortly.",
      },
      { status: 503 },
    );
  }

  const submittedAt = new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date());
  const replacements = {
    roleTitle: role.title,
    submittedAt: `${submittedAt} UTC`,
    name,
    email,
    phone: phone || "Not provided",
    location: `${state}, ${country?.[0] ?? ""}`,
    yearsExperience: String(yearsExperience),
    previousExperience,
    motivation,
    salaryExpectation,
    resumeLink,
    linkedinUrl: linkedinUrl || "Not provided",
    linkedinLink: linkedinUrl || "#",
  };
  const notifications: EmailNotification[] = [
    {
      recipient: "admin",
      to: process.env.LEAD_NOTIFICATION_TO ?? "",
      subject: `New application: ${role.title}`,
      template: "career-application-admin",
      replacements,
      replyTo: email,
    },
    {
      recipient: "applicant",
      to: email,
      subject: `We received your ${role.title} application`,
      template: "career-application-confirmation",
      replacements: { roleTitle: role.title, name },
    },
  ];

  const sendNotification = async (
    notification: EmailNotification,
  ): Promise<NotificationStatus> => {
    try {
      await sendEmail(notification);
      return "sent";
    } catch (error) {
      const errorName = error instanceof Error ? error.name : "UnknownError";
      console.error(
        `Career application ${notification.recipient} email failed for ${application._id} (${errorName}).`,
      );
      return "failed";
    }
  };

  const [adminEmailStatus, applicantEmailStatus] = await Promise.all([
    sendNotification(notifications[0]),
    sendNotification(notifications[1]),
  ]);

  try {
    const updateResult = await CareerApplication.updateOne(
      { _id: application._id },
      {
        $set: {
          "emailNotifications.admin": adminEmailStatus,
          "emailNotifications.applicant": applicantEmailStatus,
        },
      },
    );
    if (updateResult.matchedCount !== 1) {
      throw new Error(
        "Saved career application was not found when updating email status.",
      );
    }
  } catch (error) {
    const errorName = error instanceof Error ? error.name : "UnknownError";
    console.error(
      `Career application email status could not be saved (${errorName}).`,
    );
  }

  const hasEmailFailure =
    adminEmailStatus === "failed" || applicantEmailStatus === "failed";
  return NextResponse.json(
    {
      message: `Thanks for applying for ${role.title}. Your application has been received.`,
      ...(hasEmailFailure
        ? {
            warning:
              "Your application was saved, but one or more email notifications could not be sent.",
          }
        : {}),
    },
    { status: 201 },
  );
}
