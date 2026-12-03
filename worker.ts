interface AssetFetcher {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: AssetFetcher;
  FIREBASE_PROJECT_ID?: string;
  FIREBASE_DATABASE_ID?: string;
  FIREBASE_API_KEY?: string;
}

const DEFAULT_PROJECT_ID = "magnetic-element-t61jg";
const DEFAULT_DATABASE_ID =
  "ai-studio-triqonaiwebsite-83585e76-acaa-461b-8180-13390301e20d";

const ALLOWED_FEEDBACK_TYPES = new Set([
  "Suggestion",
  "Report an Issue",
  "Content Correction",
]);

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

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept",
};

function jsonResponse(status: number, payload: unknown): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
    },
  });
}

function randomHex(byteLength: number): string {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

async function parseJsonRequest(
  request: Request,
  maxBytes: number
): Promise<{ body: Record<string, unknown> | null; tooLarge: boolean }> {
  try {
    const raw = await request.text();
    if (raw.length > maxBytes) {
      return { body: null, tooLarge: true };
    }
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return { body: parsed as Record<string, unknown>, tooLarge: false };
    }
    return { body: null, tooLarge: false };
  } catch {
    return { body: null, tooLarge: false };
  }
}

async function commitToFirestore(
  env: Env,
  collection: string,
  docId: string,
  fields: Record<string, { stringValue: string }>
): Promise<boolean> {
  const projectId = env.FIREBASE_PROJECT_ID?.trim() || DEFAULT_PROJECT_ID;
  const databaseId = env.FIREBASE_DATABASE_ID?.trim() || DEFAULT_DATABASE_ID;
  const apiKey = env.FIREBASE_API_KEY?.trim() || "";

  const docPath = `projects/${projectId}/databases/${databaseId}/documents/${collection}/${docId}`;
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
            fields,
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

  return firestoreResponse.ok;
}

async function handleFeedback(request: Request, env: Env): Promise<Response> {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (request.method !== "POST") {
    return jsonResponse(405, {
      ok: false,
      error: "Method not allowed. Use POST.",
    });
  }

  const { body, tooLarge } = await parseJsonRequest(request, 16_384);
  if (tooLarge) {
    return jsonResponse(413, { ok: false, error: "Payload too large." });
  }
  if (!body) {
    return jsonResponse(400, { ok: false, error: "Invalid JSON payload." });
  }

  const honeypot =
    typeof body.honeypot === "string"
      ? body.honeypot
      : typeof body._honey === "string"
      ? body._honey
      : "";
  if (honeypot.trim().length > 0) {
    return jsonResponse(400, { ok: false, error: "Submission rejected." });
  }

  const feedbackType =
    typeof body.feedbackType === "string" ? body.feedbackType.trim() : "";
  const pageSection =
    typeof body.pageSection === "string"
      ? body.pageSection.trim().slice(0, 80)
      : "General Website";
  const message =
    typeof body.message === "string" ? body.message.trim() : "";
  const email =
    typeof body.email === "string" ? body.email.trim().slice(0, 254) : "";
  const pageUrl =
    typeof body.pageUrl === "string" && URL_PATTERN.test(body.pageUrl.trim())
      ? body.pageUrl.trim().slice(0, 500)
      : "https://triqonai.pages.dev/";

  if (!ALLOWED_FEEDBACK_TYPES.has(feedbackType)) {
    return jsonResponse(400, { ok: false, error: "Invalid feedbackType." });
  }

  if (pageSection.length < 1 || pageSection.length > 80) {
    return jsonResponse(400, { ok: false, error: "Invalid pageSection." });
  }

  if (message.length < 8 || message.length > 2000) {
    return jsonResponse(400, {
      ok: false,
      error: "Feedback message must be between 8 and 2000 characters.",
    });
  }

  if (email.length > 0 && !EMAIL_PATTERN.test(email)) {
    return jsonResponse(400, { ok: false, error: "Invalid email address." });
  }

  try {
    const feedbackId = `fb_${Date.now()}_${randomHex(4)}`;
    const saved = await commitToFirestore(env, "feedback", feedbackId, {
      feedbackType: { stringValue: feedbackType },
      pageSection: { stringValue: pageSection },
      message: { stringValue: message },
      email: { stringValue: email },
      pageUrl: { stringValue: pageUrl },
      status: { stringValue: "new" },
    });

    if (!saved) {
      return jsonResponse(502, {
        ok: false,
        error: "Unable to persist feedback submission right now.",
      });
    }

    return jsonResponse(201, {
      ok: true,
      id: feedbackId,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return jsonResponse(500, {
      ok: false,
      error: "Unexpected error while saving feedback submission.",
    });
  }
}

async function handleInquiry(request: Request, env: Env): Promise<Response> {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (request.method !== "POST") {
    return jsonResponse(405, {
      ok: false,
      error: "Method not allowed. Use POST.",
    });
  }

  const { body, tooLarge } = await parseJsonRequest(request, 24_576);
  if (tooLarge) {
    return jsonResponse(413, { ok: false, error: "Payload too large." });
  }
  if (!body) {
    return jsonResponse(400, { ok: false, error: "Invalid JSON payload." });
  }

  const honeypot = typeof body.honeypot === "string" ? body.honeypot : "";
  if (honeypot.trim().length > 0) {
    return jsonResponse(400, { ok: false, error: "Submission rejected." });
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
    return jsonResponse(400, { ok: false, error: "Full name is required." });
  }
  if (!EMAIL_PATTERN.test(businessEmail)) {
    return jsonResponse(400, {
      ok: false,
      error: "Valid business email is required.",
    });
  }
  if (!ALLOWED_SERVICES.has(service)) {
    return jsonResponse(400, {
      ok: false,
      error: "Invalid service selection.",
    });
  }
  if (description.length < 10) {
    return jsonResponse(400, {
      ok: false,
      error: "Project description must be at least 10 characters.",
    });
  }

  try {
    const inquiryId = `inq_${Date.now()}_${randomHex(4)}`;
    const saved = await commitToFirestore(env, "inquiries", inquiryId, {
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
    });

    if (!saved) {
      return jsonResponse(502, {
        ok: false,
        error: "Unable to save your project inquiry right now.",
      });
    }

    return jsonResponse(201, {
      ok: true,
      id: inquiryId,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return jsonResponse(500, {
      ok: false,
      error: "Unexpected error while saving project inquiry.",
    });
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/feedback") {
      return handleFeedback(request, env);
    }
    if (url.pathname === "/api/inquiry") {
      return handleInquiry(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
