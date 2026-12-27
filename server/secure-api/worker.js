const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/";
const FIREBASE_LOOKUP_URL =
  "https://identitytoolkit.googleapis.com/v1/accounts:lookup";
const MAX_BODY_BYTES = 65536;
const MAX_CONTENT_CHARS = 30000;
const PUBLIC_MODELS = ["gemini-flash-lite-latest", "gemini-3.8-flash"];

function allowedOrigins(env) {
  return (env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function corsHeaders(origin, env) {
  if (!origin || !allowedOrigins(env).includes(origin)) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function jsonResponse(data, status, origin, env) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders(origin, env),
    },
  });
}

function modelList(value) {
  return (value || "")
    .split(",")
    .map((model) => model.trim())
    .filter(Boolean);
}

function getAllowedModels(scope, env) {
  if (scope === "portfolio") return PUBLIC_MODELS;
  if (scope === "resume") return modelList(env.GEMINI_RESUME_MODELS);
  if (scope === "jobs") return modelList(env.GEMINI_JOBS_MODELS);
  return [];
}

async function authenticate(request, env) {
  const token = request.headers.get("Authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return { user: null, error: null };
  if (!env.FIREBASE_WEB_API_KEY) {
    return { user: null, error: "Firebase identity verification is not configured." };
  }

  try {
    const response = await fetch(
      `${FIREBASE_LOOKUP_URL}?key=${encodeURIComponent(env.FIREBASE_WEB_API_KEY)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken: token }),
      },
    );
    if (!response.ok) return { user: null, error: null };

    const data = await response.json();
    const user = data.users?.[0];
    if (!user || user.disabled) return { user: null, error: null };
    return { user, error: null };
  } catch {
    return { user: null, error: "Could not verify Firebase identity." };
  }
}

async function parseGeminiRequest(request, scope, env) {
  const allowedModels = getAllowedModels(scope, env);
  if (allowedModels.length === 0) {
    return { error: "AI model allowlist is not configured.", status: 503 };
  }
  const declaredLength = Number(request.headers.get("Content-Length"));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return { error: "Request is too large.", status: 413 };
  }
  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return { error: "Request is too large.", status: 413 };
  }

  let body;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return { error: "Invalid JSON request.", status: 400 };
  }

  if (
    typeof body.model !== "string" ||
    !allowedModels.includes(body.model)
  ) {
    return { error: "Model is not allowed for this feature.", status: 400 };
  }
  if (!Array.isArray(body.contents) || body.contents.length === 0) {
    return { error: "Prompt content is required.", status: 400 };
  }

  let contentLength = 0;
  for (const message of body.contents) {
    if (
      !message ||
      !["user", "model"].includes(message.role) ||
      !Array.isArray(message.parts) ||
      message.parts.length === 0
    ) {
      return { error: "Invalid prompt content.", status: 400 };
    }
    for (const part of message.parts) {
      if (typeof part?.text !== "string") {
        return { error: "Only text prompts are supported.", status: 400 };
      }
      contentLength += part.text.length;
    }
  }
  if (
    typeof body.systemInstruction === "string" &&
    body.systemInstruction.length > 20000
  ) {
    return { error: "System instruction is too large.", status: 413 };
  }
  contentLength += body.systemInstruction?.length || 0;
  if (contentLength > MAX_CONTENT_CHARS) {
    return { error: "Prompt is too large.", status: 413 };
  }

  const generationConfig = {};
  const inputConfig = body.generationConfig || {};
  if (Number.isFinite(inputConfig.temperature)) {
    generationConfig.temperature = Math.max(
      0,
      Math.min(1.5, inputConfig.temperature),
    );
  }
  if (Number.isFinite(inputConfig.topP)) {
    generationConfig.topP = Math.max(0, Math.min(1, inputConfig.topP));
  }
  if (Number.isFinite(inputConfig.topK)) {
    generationConfig.topK = Math.max(1, Math.min(100, inputConfig.topK));
  }
  const maxTokens = scope === "portfolio" ? 1024 : 8192;
  if (Number.isFinite(inputConfig.maxOutputTokens)) {
    generationConfig.maxOutputTokens = Math.max(
      1,
      Math.min(maxTokens, inputConfig.maxOutputTokens),
    );
  } else {
    generationConfig.maxOutputTokens = maxTokens;
  }
  if (inputConfig.responseMimeType === "application/json") {
    generationConfig.responseMimeType = "application/json";
  }

  return {
    model: body.model,
    contents: body.contents,
    generationConfig,
    ...(typeof body.systemInstruction === "string"
      ? { systemInstruction: { parts: [{ text: body.systemInstruction }] } }
      : {}),
  };
}

async function handleGemini(request, env, scope, origin) {
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const overallLimit = await env.REQUEST_LIMITER.limit({ key: ip });
  if (!overallLimit.success) {
    return jsonResponse({ error: "Too many requests." }, 429, origin, env);
  }
  const aiLimit = await env.AI_LIMITER.limit({ key: ip });
  if (!aiLimit.success) {
    return jsonResponse({ error: "Too many AI requests. Try again later." }, 429, origin, env);
  }
  if (scope === "jobs") {
    const identity = await authenticate(request, env);
    if (identity.error) {
      return jsonResponse({ error: identity.error }, 502, origin, env);
    }
    if (!identity.user) {
      return jsonResponse({ error: "Authentication required." }, 401, origin, env);
    }
    if (scope === "jobs" && identity.user.email?.toLowerCase() !== env.ADMIN_EMAIL?.toLowerCase()) {
      return jsonResponse({ error: "Admin access required." }, 403, origin, env);
    }
  }

  if (!env.GEMINI_API_KEY) {
    return jsonResponse({ error: "AI service is not configured." }, 503, origin, env);
  }
  const input = await parseGeminiRequest(request, scope, env);
  if (input.error) {
    return jsonResponse({ error: input.error }, input.status, origin, env);
  }

  let upstream;
  try {
    upstream = await fetch(
      `${GEMINI_URL}${encodeURIComponent(input.model)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      },
    );
  } catch {
    return jsonResponse({ error: "Could not reach the AI service." }, 502, origin, env);
  }

  const result = await upstream.json().catch(() => ({}));
  if (!upstream.ok) {
    return jsonResponse(
      { error: result.error?.message || "AI request failed." },
      upstream.status,
      origin,
      env,
    );
  }
  return jsonResponse(result, 200, origin, env);
}

async function handleGitHubDispatch(request, env, origin) {
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const limit = await env.DISPATCH_LIMITER.limit({ key: ip });
  if (!limit.success) {
    return jsonResponse({ error: "Too many dispatch requests." }, 429, origin, env);
  }

  const identity = await authenticate(request, env);
  if (identity.error) {
    return jsonResponse({ error: identity.error }, 502, origin, env);
  }
  if (!identity.user) {
    return jsonResponse({ error: "Authentication required." }, 401, origin, env);
  }
  if (identity.user.email?.toLowerCase() !== env.ADMIN_EMAIL?.toLowerCase()) {
    return jsonResponse({ error: "Admin access required." }, 403, origin, env);
  }
  if (
    !env.GITHUB_DISPATCH_TOKEN ||
    !env.GITHUB_REPOSITORY ||
    !env.GITHUB_WORKFLOW_FILE ||
    !env.GITHUB_REF
  ) {
    return jsonResponse({ error: "GitHub dispatch is not configured." }, 503, origin, env);
  }

  let upstream;
  try {
    upstream = await fetch(
      `https://api.github.com/repos/${env.GITHUB_REPOSITORY}/actions/workflows/${encodeURIComponent(env.GITHUB_WORKFLOW_FILE)}/dispatches`,
      {
        method: "POST",
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: `Bearer ${env.GITHUB_DISPATCH_TOKEN}`,
          "X-GitHub-Api-Version": env.GITHUB_API_VERSION || "2022-11-28",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ref: env.GITHUB_REF }),
      },
    );
  } catch {
    return jsonResponse({ error: "Could not reach GitHub." }, 502, origin, env);
  }

  if (!upstream.ok) {
    const result = await upstream.json().catch(() => ({}));
    return jsonResponse(
      { error: result.message || `GitHub dispatch failed (${upstream.status}).` },
      upstream.status,
      origin,
      env,
    );
  }
  return jsonResponse({ ok: true }, 200, origin, env);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin");
    if (!origin || !allowedOrigins(env).includes(origin)) {
      return new Response("Forbidden", { status: 403 });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders(origin, env),
      });
    }
    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed." }, 405, origin, env);
    }

    if (url.pathname === "/api/jobs/dispatch") {
      return handleGitHubDispatch(request, env, origin);
    }
    const geminiRoute = url.pathname.match(/^\/api\/gemini\/(portfolio|resume|jobs)$/);
    if (geminiRoute) {
      return handleGemini(request, env, geminiRoute[1], origin);
    }
    return jsonResponse({ error: "Not found." }, 404, origin, env);
  },
};
