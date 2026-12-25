import { getDeployStore, getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";

const STORE_NAME = "client-registrations";
const VALID_STATUSES = new Set([
  "new",
  "contacted",
  "in_progress",
  "completed",
  "archived",
]);

interface RegistrationRecord {
  key: string;
  refId: string;
  name: string;
  email: string;
  phone: string;
  services: string[];
  timeline: string;
  budget: string;
  preferredChannel: string;
  projectTitle: string;
  details: string;
  status: string;
  createdAt: string;
}

function getScopedStore(context: Context) {
  // Keep Deploy Previews isolated from production data
  return context.deploy?.context === "production"
    ? getStore(STORE_NAME)
    : getDeployStore(STORE_NAME);
}

function timingSafeEqualStr(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function checkAdminAuth(req: Request): Response | null {
  const configured = Netlify.env.get("ADMIN_API_KEY") ?? "";
  if (!configured) {
    return Response.json(
      {
        error:
          "Admin endpoints disabled. Set ADMIN_API_KEY in Netlify Site Settings -> Environment Variables (Functions scope) and redeploy.",
      },
      { status: 403 }
    );
  }
  const provided = req.headers.get("x-admin-key") ?? "";
  if (!timingSafeEqualStr(provided, configured)) {
    return Response.json(
      { error: "Unauthorized: invalid x-admin-key header." },
      { status: 401 }
    );
  }
  return null;
}

function generateRefId(): string {
  const year = new Date().getFullYear();
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  const num = 1000 + (arr[0] % 9000);
  return `SKP-${year}-${num}`;
}

async function listAll(store: ReturnType<typeof getStore>) {
  const { blobs } = await store.list({ prefix: "reg/" });
  const records = await Promise.all(
    blobs.map(async (b) => {
      const data = await store.get(b.key, { type: "json" });
      return data as RegistrationRecord | null;
    })
  );
  return records
    .filter((r): r is RegistrationRecord => r !== null)
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
}

export default async (req: Request, context: Context) => {
  const store = getScopedStore(context);
  const method = req.method.toUpperCase();
  const refIdParam = context.params?.refId;

  // POST /api/registrations — Public client submission
  if (method === "POST" && !refIdParam) {
    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      return Response.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const projectTitle = String(body.projectTitle ?? "").trim();
    const details = String(body.details ?? "").trim();

    let services: string[] = [];
    if (Array.isArray(body.services)) {
      services = body.services.map((s) => String(s).trim()).filter(Boolean);
    } else if (typeof body.services === "string") {
      services = body.services
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }

    if (!services.length) {
      return Response.json(
        { error: "Please select at least one service." },
        { status: 400 }
      );
    }
    if (!name || !email || !phone || !projectTitle || !details) {
      return Response.json(
        {
          error:
            "All required fields (name, email, phone, projectTitle, details) must be provided.",
        },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const refId = generateRefId();
    const createdAt = new Date().toISOString();
    const key = `reg/${Date.now()}-${refId}`;

    const record: RegistrationRecord = {
      key,
      refId,
      name: name.slice(0, 160),
      email: email.slice(0, 160),
      phone: phone.slice(0, 40),
      services: services.slice(0, 8).map((s) => s.slice(0, 80)),
      timeline: String(body.timeline ?? "Standard (2–4 weeks)")
        .trim()
        .slice(0, 80),
      budget: String(body.budget ?? body.projectType ?? "Let's discuss")
        .trim()
        .slice(0, 120),
      preferredChannel: String(body.preferredChannel ?? "WhatsApp")
        .trim()
        .slice(0, 40),
      projectTitle: projectTitle.slice(0, 200),
      details: details.slice(0, 4000),
      status: "new",
      createdAt,
    };

    await store.setJSON(key, record, {
      metadata: { refId, status: "new", email: record.email },
    });

    return Response.json(
      {
        ok: true,
        storage: "netlify-blobs",
        refId,
        createdAt,
        registration: record,
      },
      { status: 201 }
    );
  }

  // Admin-protected endpoints: GET, PATCH, DELETE
  const authError = checkAdminAuth(req);
  if (authError) return authError;

  // GET /api/registrations
  if (method === "GET" && !refIdParam) {
    const items = await listAll(store);
    return Response.json({
      ok: true,
      storage: "netlify-blobs",
      count: items.length,
      items,
    });
  }

  // PATCH /api/registrations/:refId
  if (method === "PATCH" && refIdParam) {
    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      return Response.json({ error: "Invalid JSON body." }, { status: 400 });
    }
    const status = String(body.status ?? "").trim().toLowerCase();
    if (!VALID_STATUSES.has(status)) {
      return Response.json(
        {
          error: `Invalid status. Allowed: ${Array.from(VALID_STATUSES).join(", ")}`,
        },
        { status: 400 }
      );
    }

    const items = await listAll(store);
    const match = items.find((r) => r.refId === refIdParam);
    if (!match) {
      return Response.json({ error: "Registration not found." }, { status: 404 });
    }
    const updated: RegistrationRecord = { ...match, status };
    await store.setJSON(match.key, updated, {
      metadata: { refId: match.refId, status, email: match.email },
    });
    return Response.json({ ok: true, updated });
  }

  // DELETE /api/registrations/:refId
  if (method === "DELETE" && refIdParam) {
    const items = await listAll(store);
    const match = items.find((r) => r.refId === refIdParam);
    if (!match) {
      return Response.json({ error: "Registration not found." }, { status: 404 });
    }
    await store.delete(match.key);
    return Response.json({ ok: true, deleted: refIdParam });
  }

  return Response.json({ error: "Method not allowed." }, { status: 405 });
};

export const config: Config = {
  path: ["/api/registrations", "/api/registrations/:refId"],
  method: ["GET", "POST", "PATCH", "DELETE"],
  rateLimit: {
    action: "rate_limit",
    aggregateBy: ["ip", "domain"],
    windowSize: 60,
    windowLimit: 30,
  },
};
