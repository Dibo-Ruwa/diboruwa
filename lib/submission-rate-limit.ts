import "server-only";

import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { SubmissionRateLimit } from "@/models/SubmissionRateLimit";

const windowMs = 15 * 60 * 1000;
const maxSubmissionsPerWindow = 5;

type SubmissionScope = "lead" | "career";

type SubmissionRateLimitResult = {
  allowed: boolean;
  retryAfterSeconds: number;
};

function getClientIp(request: Request) {
  const forwardedIp = request.headers
    .get("x-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  const realIp = request.headers.get("x-real-ip")?.trim();
  const ip = forwardedIp || realIp;

  if (ip && isIP(ip)) {
    return ip;
  }

  if (process.env.NODE_ENV !== "production") {
    return "127.0.0.1";
  }

  throw new Error("Client IP is unavailable for submission rate limiting.");
}

export async function consumeSubmissionQuota(
  request: Request,
  scope: SubmissionScope,
): Promise<SubmissionRateLimitResult> {
  const secret =
    process.env.RATE_LIMIT_SECRET?.trim() || process.env.MONGO_URI;
  if (!secret) {
    throw new Error("RATE_LIMIT_SECRET or MONGO_URI must be configured.");
  }

  const now = Date.now();
  const windowStart = Math.floor(now / windowMs) * windowMs;
  const clientIp = getClientIp(request);
  const bucketId = createHmac("sha256", secret)
    .update(`${scope}:${clientIp}:${windowStart}`)
    .digest("hex");
  const bucket = await SubmissionRateLimit.findOneAndUpdate(
    { _id: bucketId },
    {
      $inc: { count: 1 },
      $setOnInsert: { expiresAt: new Date(windowStart + windowMs) },
    },
    { upsert: true, new: true },
  );

  if (!bucket) {
    throw new Error("Submission rate limit bucket could not be created.");
  }

  return {
    allowed: bucket.count <= maxSubmissionsPerWindow,
    retryAfterSeconds: Math.max(
      1,
      Math.ceil((windowStart + windowMs - now) / 1000),
    ),
  };
}
