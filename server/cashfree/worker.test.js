import assert from "node:assert/strict";
import { test } from "node:test";
import worker from "./worker.js";

function createEnv() {
  return {
    CASHFREE_APP_ID: "cashfree-app-id",
    CASHFREE_APP_SECRET: "cashfree-app-secret",
    CASHFREE_API_VERSION: "2023-08-01",
    CASHFREE_MODE: "production",
    CASHFREE_PRODUCTION_API_BASE: "https://api.cashfree.com/pg",
    FIREBASE_WEB_API_KEY: "firebase-web-key",
  };
}

function makeRequest(path, { token, body } = {}) {
  const headers = { Origin: "https://bskcoding.com" };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";
  return new Request(`https://worker.example${path}`, {
    method: body === undefined ? "GET" : "POST",
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

test("Cashfree order API rejects requests without Firebase authentication", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    throw new Error("No upstream request should be made");
  };
  try {
    const response = await worker.fetch(
      makeRequest("/orders", {
        body: {
          customer_details: { customer_email: "user@example.com" },
        },
      }),
      createEnv(),
    );
    assert.equal(response.status, 401);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Cashfree order creation is bound to the signed-in email", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    assert.match(String(url), /accounts:lookup/);
    return Response.json({ users: [{ email: "signed-in@example.com" }] });
  };
  try {
    const response = await worker.fetch(
      makeRequest("/orders", {
        token: "valid-firebase-token",
        body: {
          customer_details: { customer_email: "different@example.com" },
        },
      }),
      createEnv(),
    );
    assert.equal(response.status, 403);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Cashfree order status is visible only to its customer", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    if (String(url).includes("accounts:lookup")) {
      return Response.json({ users: [{ email: "signed-in@example.com" }] });
    }
    return Response.json({
      order_id: "order_1",
      order_status: "PAID",
      customer_details: { customer_email: "different@example.com" },
      payments: [],
    });
  };
  try {
    const response = await worker.fetch(
      makeRequest("/orders/order_1/status", { token: "valid-firebase-token" }),
      createEnv(),
    );
    assert.equal(response.status, 404);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
