// Cashfree integration.
//
// Cashfree's Orders API refuses browser calls (CORS preflight does not allow
// the x-client-id/x-client-secret headers -> fetch fails with "Failed to
// fetch"), so all order traffic goes through a small Cloudflare Worker proxy
// (server/cashfree/) that adds the credentials server-side. Set
// VITE_CASHFREE_API_BASE to the worker URL; the app id/secret stay on the
// Worker as secrets and never ship in this bundle.
//
// Direct browser mode was removed deliberately: it cannot work against
// Cashfree's CORS policy, and it published the secret key to every visitor.
// The config module leaves browser settings empty in plain Node so the pure
// order-id helpers can be imported in tests.
import { config } from "../config";
import { auth } from "../firebase";

const MODE = (config.cashfree.mode || "").toLowerCase();
const PROXY_BASE = (config.cashfree.apiBase || "").trim().replace(/\/+$/, "");
const API_VERSION = config.cashfree.apiVersion;
const SDK_URL = config.cashfree.sdkUrl;

export const cashfreeMode = MODE;
// Payments require the proxy. Without it we disable the Pay button up front
// rather than failing at click time with an opaque network error.
export const cashfreeConfigured = Boolean(
  PROXY_BASE &&
    API_VERSION &&
    SDK_URL &&
    (MODE === "production" || MODE === "sandbox"),
);

function baseUrl() {
  if (!PROXY_BASE) {
    throw new Error(
      "Cashfree is not configured: VITE_CASHFREE_API_BASE is missing (see server/cashfree/README.md).",
    );
  }
  return PROXY_BASE;
}

async function headers() {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Sign in to use Cashfree payments.");
  }
  return {
    "Content-Type": "application/json",
    "x-api-version": API_VERSION,
    Authorization: `Bearer ${await user.getIdToken()}`,
  };
}

// Cashfree's Create Order API only accepts alphanumeric order ids plus "_"
// and "-" (max 50 chars), while Firestore doc ids are the raw email prefix —
// dots, "+", and whatnot. Everything that mints or checks an order id goes
// through sanitizeOrderPrefix so both sides of that conversion always agree.
export function sanitizeOrderPrefix(value) {
  return String(value ?? "").replace(/[^a-zA-Z0-9_-]/g, "");
}

// orderId must be unique per attempt: <sanitized-prefix>_<timestamp>
export function newOrderId(prefix) {
  const clean = sanitizeOrderPrefix(prefix) || "user";
  return `${clean}_${Date.now()}`;
}

// Inverse of newOrderId: "yamini4241574_1791198253137" -> "yamini4241574".
// Returns null when the id was not minted by newOrderId — the trailing
// timestamp is at least 10 digits, so ad-hoc ids like "test_1" are rejected.
export function orderOwnerPrefix(orderId) {
  const match = /^(.+)_(\d{10,})$/.exec(String(orderId || ""));
  return match ? match[1] : null;
}

// True when orderId was minted for docIdOrPrefix (a users/{docId} id or the
// raw email prefix). Both sides are sanitized and case-folded because
// newOrderId strips characters and caller casing may differ. This is the gate
// that keeps ONE settled payment from activating MULTIPLE accounts that share
// a browser: a pending order for user A must fail this check for user B.
export function orderBelongsToAccount(orderId, docIdOrPrefix) {
  const owner = orderOwnerPrefix(orderId);
  if (owner == null) return false;
  return (
    owner.toLowerCase() === sanitizeOrderPrefix(docIdOrPrefix).toLowerCase()
  );
}

// customerPhone is the payer's REAL mobile number, collected on /payment
// before checkout opens. No dummy default on purpose: a fake number in
// Cashfree's records is worse than none — /payment blocks checkout until a
// valid 10-digit number is entered and stored on the account doc.
export async function createCashfreeOrder({
  orderId,
  amount,
  currency = "INR",
  customerId,
  customerEmail,
  customerPhone,
  customerName = "",
  returnUrl,
}) {
  const res = await fetch(`${baseUrl()}/orders`, {
    method: "POST",
    headers: await headers(),
    body: JSON.stringify({
      order_id: orderId,
      order_amount: Number(amount),
      order_currency: currency,
      customer_details: {
        customer_id: customerId,
        customer_email: customerEmail || undefined,
        customer_phone: customerPhone || undefined,
        customer_name: customerName || undefined,
      },
      order_meta: {
        // Cashfree redirects here after payment; we verify via Get Order.
        return_url: returnUrl,
      },
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(
      data?.message || `Create order failed (${res.status})`,
    );
    err.details = data;
    throw err;
  }
  return data; // { payment_session_id, order_id, cf_order_id, order_status, ... }
}

export async function fetchCashfreeOrder(orderId) {
  const res = await fetch(`${baseUrl()}/orders/${encodeURIComponent(orderId)}`, {
    method: "GET",
    headers: await headers(),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.message || `Get order failed (${res.status})`);
    err.details = data;
    throw err;
  }
  return data; // { order_status: ACTIVE|PAID|EXPIRED|..., cf_order_id, ... }
}

export async function fetchCashfreeOrderStatus(orderId) {
  // Simplified shape from the worker: { order_id, order_status, payment_status,
  // payment_id, success }. `success` is true only once Cashfree reports PAID.
  const res = await fetch(`${baseUrl()}/orders/${encodeURIComponent(orderId)}/status`, {
    method: "GET",
    headers: await headers(),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.message || `Get order status failed (${res.status})`);
    err.details = data;
    throw err;
  }
  return data;
}

let sdkPromise = null;
// Loads https://sdk.cashfree.com/js/v3/cashfree.js once.
export function loadCashfreeSdk() {
  if (typeof window !== "undefined" && window.Cashfree) {
    return Promise.resolve(window.Cashfree);
  }
  if (!sdkPromise) {
    sdkPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      if (!SDK_URL) {
        reject(new Error("Cashfree SDK URL is not configured."));
        return;
      }
      script.src = SDK_URL;
      script.async = true;
      script.onload = () => {
        if (window.Cashfree) resolve(window.Cashfree);
        else reject(new Error("Cashfree SDK failed to load."));
      };
      script.onerror = () => reject(new Error("Cashfree SDK failed to load."));
      document.head.appendChild(script);
    });
  }
  return sdkPromise;
}

// Opens hosted checkout in a new tab (redirect mode) — simplest + reliable
// for static sites. Popup alternative: cashfree.checkout({ paymentSessionId, redirectTarget: "_modal" }).
export async function openCashfreeCheckout({ paymentSessionId, redirectTarget = "_self" }) {
  const Cashfree = await loadCashfreeSdk();
  if (MODE !== "production" && MODE !== "sandbox") {
    throw new Error("Cashfree mode must be configured as production or sandbox.");
  }
  const cashfree = Cashfree({ mode: MODE });
  await cashfree.checkout({ paymentSessionId, redirectTarget });
}
