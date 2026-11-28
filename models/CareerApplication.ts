import { model, models, Schema } from "mongoose";
import { careerRoles } from "@/lib/career-roles";

type NotificationStatus = "pending" | "sent" | "failed";

type CareerApplicationRecord = {
  roleSlug: (typeof careerRoles)[number]["slug"];
  roleTitle: string;
  name: string;
  email: string;
  phone?: string;
  country: string;
  countryCode: string;
  state: string;
  yearsExperience: number;
  previousExperience: string;
  motivation: string;
  salaryExpectation: string;
  resumeLink: string;
  linkedinUrl?: string;
  emailNotifications?: {
    admin: NotificationStatus;
    applicant: NotificationStatus;
  };
};

const careerApplicationSchema = new Schema<CareerApplicationRecord>(
  {
    roleSlug: {
      type: String,
      enum: careerRoles.map(({ slug }) => slug),
      required: true,
    },
    roleTitle: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 40,
    },
    country: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    countryCode: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      minlength: 2,
      maxlength: 2,
    },
    state: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    yearsExperience: {
      type: Number,
      required: true,
      min: 0,
      max: 60,
    },
    previousExperience: {
      type: String,
      required: true,
      trim: true,
      maxlength: 4000,
    },
    motivation: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },
    salaryExpectation: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    resumeLink: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2048,
    },
    linkedinUrl: {
      type: String,
      trim: true,
      maxlength: 2048,
    },
    emailNotifications: {
      admin: {
        type: String,
        enum: ["pending", "sent", "failed"],
        default: "pending",
      },
      applicant: {
        type: String,
        enum: ["pending", "sent", "failed"],
        default: "pending",
      },
    },
  },
  {
    timestamps: true,
    collection: "drone_career_applications",
  },
);

export const CareerApplication =
  models.CareerApplication ||
  model<CareerApplicationRecord>("CareerApplication", careerApplicationSchema);
