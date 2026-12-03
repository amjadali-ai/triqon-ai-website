import { randomBytes } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status?: (code: number) => VercelResponse;
  json?: (body: unknown) => void;
}

const DEFAULT_PROJECT_ID = "magnetic-element-t61jg";
const DEFAULT_DATABASE_ID =
  "ai-studio-triqonaiwebsite-83585e76-acaa-461b-8180-13390301e20d";

const ALLOWED_SERVICES = new Set([
  "AI Solutions & Automation",
  "Software & Web Development",
  "Generative AI",
  "Data Science & Analytics",
  "Digital Marketing",
  "Partnership / General Inquiry",
]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_PATTERN = /^https?:\/\/.+/;

function getFirestoreTarget() {
  const projectId =
    process.env.FIREBASE_PROJECT_ID?.trim() || DEFAULT_PROJECT_ID;
  const databaseId =
    process.env.FIREBASE_DATABASE_ID?.trim() || DEFAULT_DATABASE_ID;
  const apiKey = process.env.FIREBASE_API_KEY?.trim() || "";
  return { projectId, databaseId, apiKey };
}

function sendJson(res: VercelResponse, statusCode: number, payload: unknown) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept");
  res.statusCode = statusCode;
  res.end(JSON.stringify(payload));
}

async function parseJsonBody(
  req: VercelRequest
): Promise<Record<string, unknown> | null> {
  if (req.body && typeof req.body === "object") {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      return null;
    }
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
    if (Buffer.concat(chunks).length > 24_576) {
      return null;
    }
  }

  if (chunks.length === 0) return null;
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8")) as Record<
      string,
      unknown
    >;
  } catch {
    return null;
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept");
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== "POST") {
    sendJson(res, 405, { ok: false, error: "Method not allowed. Use POST." });
    return;
  }

  const body = await parseJsonBody(req);
  if (!body) {
    sendJson(res, 400, { ok: false, error: "Invalid JSON payload." });
    return;
  }

  const honeypot = typeof body.honeypot === "string" ? body.honeypot : "";
  if (honeypot.trim().length > 0) {
    sendJson(res, 400, { ok: false, error: "Submission rejected." });
    return;
  }

  const fullName =
    typeof body.fullName === "string" ? body.fullName.trim().slice(0, 120) : "";
  const businessEmail =
    typeof body.businessEmail === "string"
      ? body.businessEmail.trim().slice(0, 254)
      : "";
  const companyName =
    typeof body.companyName === "string"
      ? body.companyName.trim().slice(0, 120)
      : "";
  const service =
    typeof body.service === "string" ? body.service.trim() : "";
  const serviceFocus =
    typeof body.serviceFocus === "string"
      ? body.serviceFocus.trim().slice(0, 160)
      : "";
  const estimatedBudget =
    typeof body.estimatedBudget === "string"
      ? body.estimatedBudget.trim().slice(0, 60)
      : "";
  const recipient =
    typeof body.recipient === "string" && body.recipient.trim().length > 0
      ? body.recipient.trim().slice(0, 80)
      : "TRIQON AI General Inbox";
  const description =
    typeof body.description === "string"
      ? body.description.trim().slice(0, 3000)
      : "";
  const pageUrl =
    typeof body.pageUrl === "string" && URL_PATTERN.test(body.pageUrl.trim())
      ? body.pageUrl.trim().slice(0, 500)
      : "https://triqonai.pages.dev/";

  if (fullName.length < 2) {
    sendJson(res, 400, { ok: false, error: "Full name is required." });
    return;
  }

  if (!EMAIL_PATTERN.test(businessEmail)) {
    sendJson(res, 400, { ok: false, error: "Valid business email is required." });
    return;
  }

  if (!ALLOWED_SERVICES.has(service)) {
    sendJson(res, 400, { ok: false, error: "Invalid service selection." });
    return;
  }

  if (description.length < 10) {
    sendJson(res, 400, {
      ok: false,
      error: "Project description must be at least 10 characters.",
    });
    return;
  }

  try {
    const { projectId, databaseId, apiKey } = getFirestoreTarget();
    const inquiryId = `inq_${Date.now()}_${randomBytes(4).toString("hex")}`;
    const docPath = `projects/${projectId}/databases/${databaseId}/documents/inquiries/${inquiryId}`;
    const baseCommitUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${databaseId}/documents:commit`;
    const commitUrl = apiKey
      ? `${baseCommitUrl}?key=${encodeURIComponent(apiKey)}`
      : baseCommitUrl;

    const firestoreResponse = await fetch(commitUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        writes: [
          {
            update: {
              name: docPath,
              fields: {
                fullName: { stringValue: fullName },
                businessEmail: { stringValue: businessEmail },
                companyName: { stringValue: companyName },
                service: { stringValue: service },
                serviceFocus: { stringValue: serviceFocus },
                estimatedBudget: { stringValue: estimatedBudget },
                recipient: { stringValue: recipient },
                description: { stringValue: description },
                pageUrl: { stringValue: pageUrl },
                status: { stringValue: "new" },
              },
            },
            currentDocument: { exists: false },
            updateTransforms: [
              {
                fieldPath: "createdAt",
                setToServerValue: "REQUEST_TIME",
              },
            ],
          },
        ],
      }),
    });

    if (!firestoreResponse.ok) {
      sendJson(res, 502, {
        ok: false,
        error: "Unable to save your project inquiry right now.",
      });
      return;
    }

    sendJson(res, 201, {
      ok: true,
      id: inquiryId,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    sendJson(res, 500, {
      ok: false,
      error: "Unexpected error while saving project inquiry.",
    });
  }
}
