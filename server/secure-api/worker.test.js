import assert from "node:assert/strict";
import { test } from "node:test";
import worker from "./worker.js";

const origin = "https://bskcoding.com";

function createEnv(overrides = {}) {
  const allow = { limit: async () => ({ success: true }) };
  return {
    ALLOWED_ORIGINS: origin,
    ADMIN_EMAIL: "admin@example.com",
    FIREBASE_WEB_API_KEY: "firebase-web-key",
    GEMINI_API_KEY: "server-gemini-secret",
    GEMINI_JOBS_MODELS: "gemini-test",
    GEMINI_RESUME_MODELS: "gemini-test",
    GITHUB_DISPATCH_TOKEN: "server-github-secret",
    GITHUB_REPOSITORY: "owner/repo",
    GITHUB_WORKFLOW_FILE: "fetch-jobs.yml",
    GITHUB_REF: "main",
    REQUEST_LIMITER: allow,
    AI_LIMITER: allow,
    DISPATCH_LIMITER: allow,
    ...overrides,
  };
}

function makeRequest(path, { token, body } = {}) {
  const headers = { Origin: origin };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";
  return new Request(`https://worker.example${path}`, {
    method: "POST",
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

test("admin AI endpoint rejects unauthenticated requests", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    throw new Error("Identity provider should not be called without a token");
  };
  try {
    const response = await worker.fetch(
      makeRequest("/api/gemini/jobs", {
        body: { model: "gemini-test", contents: [{ role: "user", parts: [{ text: "hi" }] }] },
      }),
      createEnv(),
    );
    assert.equal(response.status, 401);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("admin AI endpoint rejects a valid token for a non-admin user", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    assert.match(String(url), /accounts:lookup/);
    return Response.json({ users: [{ email: "user@example.com" }] });
  };
  try {
    const response = await worker.fetch(
      makeRequest("/api/gemini/jobs", {
        token: "valid-firebase-token",
        body: { model: "gemini-test", contents: [{ role: "user", parts: [{ text: "hi" }] }] },
      }),
      createEnv(),
    );
    assert.equal(response.status, 403);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Gemini endpoint rejects models outside its server allowlist", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    if (String(url).includes("accounts:lookup")) {
      return Response.json({ users: [{ email: "admin@example.com" }] });
    }
    throw new Error("Gemini should not be called for a disallowed model");
  };
  try {
    const response = await worker.fetch(
      makeRequest("/api/gemini/jobs", {
        token: "valid-firebase-token",
        body: { model: "unapproved-model", contents: [{ role: "user", parts: [{ text: "hi" }] }] },
      }),
      createEnv(),
    );
    assert.equal(response.status, 400);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Gemini credential stays server-side for authorized requests", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    if (String(url).includes("accounts:lookup")) {
      return Response.json({ users: [{ email: "admin@example.com" }] });
    }
    assert.match(String(url), /key=server-gemini-secret/);
    return Response.json({
      candidates: [{ content: { parts: [{ text: "generated" }] } }],
    });
  };
  try {
    const response = await worker.fetch(
      makeRequest("/api/gemini/jobs", {
        token: "valid-firebase-token",
        body: { model: "gemini-test", contents: [{ role: "user", parts: [{ text: "hi" }] }] },
      }),
      createEnv(),
    );
    const result = await response.text();
    assert.equal(response.status, 200);
    assert.match(result, /generated/);
    assert.doesNotMatch(result, /server-gemini-secret/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("resume AI remains available without sign-in", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    assert.match(String(url), /generativelanguage\.googleapis\.com/);
    return Response.json({
      candidates: [{ content: { parts: [{ text: "resume result" }] } }],
    });
  };
  try {
    const response = await worker.fetch(
      makeRequest("/api/gemini/resume", {
        body: { model: "gemini-test", contents: [{ role: "user", parts: [{ text: "hi" }] }] },
      }),
      createEnv(),
    );
    assert.equal(response.status, 200);
    assert.match(await response.text(), /resume result/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("GitHub workflow dispatch is admin-only and does not return its token", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    if (String(url).includes("accounts:lookup")) {
      return Response.json({ users: [{ email: "admin@example.com" }] });
    }
    assert.match(String(url), /api\.github\.com\/repos\/owner\/repo/);
    assert.equal(
      new Headers(init.headers).get("Authorization"),
      "Bearer server-github-secret",
    );
    return new Response(null, { status: 204 });
  };
  try {
    const response = await worker.fetch(
      makeRequest("/api/jobs/dispatch", { token: "valid-firebase-token" }),
      createEnv(),
    );
    const result = await response.text();
    assert.equal(response.status, 200);
    assert.doesNotMatch(result, /server-github-secret/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
