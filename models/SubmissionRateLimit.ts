import { model, models, Schema } from "mongoose";

type SubmissionRateLimitRecord = {
  _id: string;
  count: number;
  expiresAt: Date;
};

const submissionRateLimitSchema = new Schema<SubmissionRateLimitRecord>(
  {
    _id: {
      type: String,
      required: true,
    },
    count: {
      type: Number,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    collection: "submission_rate_limits",
    versionKey: false,
  },
);

submissionRateLimitSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const SubmissionRateLimit =
  models.SubmissionRateLimit ||
  model<SubmissionRateLimitRecord>(
    "SubmissionRateLimit",
    submissionRateLimitSchema,
  );
