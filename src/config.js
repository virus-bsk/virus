const env =
  typeof window === "undefined"
    ? {}
    : {
        VITE_FIREBASE_API_KEY: import.meta.env.VITE_FIREBASE_API_KEY,
        VITE_FIREBASE_AUTH_DOMAIN: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
        VITE_FIREBASE_DATABASE_URL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
        VITE_FIREBASE_PROJECT_ID: import.meta.env.VITE_FIREBASE_PROJECT_ID,
        VITE_FIREBASE_STORAGE_BUCKET:
          import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
        VITE_FIREBASE_MESSAGING_SENDER_ID:
          import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
        VITE_FIREBASE_APP_ID: import.meta.env.VITE_FIREBASE_APP_ID,
        VITE_FIREBASE_MEASUREMENT_ID: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
        VITE_RECAPTCHA_ENTERPRISE_SITE_KEY:
          import.meta.env.VITE_RECAPTCHA_ENTERPRISE_SITE_KEY,
        VITE_USE_AUTH_EMULATOR: import.meta.env.VITE_USE_AUTH_EMULATOR,
        VITE_AUTH_EMULATOR_HOST: import.meta.env.VITE_AUTH_EMULATOR_HOST,
        VITE_GEMINI_API_KEY: import.meta.env.VITE_GEMINI_API_KEY,
        VITE_ADMIN_JOBS_GEMINI_MODELS:
          import.meta.env.VITE_ADMIN_JOBS_GEMINI_MODELS,
        VITE_RESUME_BUILDER_GEMINI_MODELS:
          import.meta.env.VITE_RESUME_BUILDER_GEMINI_MODELS,
        VITE_EMAILJS_SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        VITE_EMAILJS_PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        VITE_CASHFREE_MODE: import.meta.env.VITE_CASHFREE_MODE,
        VITE_CASHFREE_API_BASE: import.meta.env.VITE_CASHFREE_API_BASE,
        VITE_CASHFREE_PROXY_TOKEN: import.meta.env.VITE_CASHFREE_PROXY_TOKEN,
        VITE_CASHFREE_API_VERSION: import.meta.env.VITE_CASHFREE_API_VERSION,
        VITE_CASHFREE_SDK_URL: import.meta.env.VITE_CASHFREE_SDK_URL,
        VITE_CLINEC_BASE_URL: import.meta.env.VITE_CLINEC_BASE_URL,
        VITE_CLINEC_MODEL: import.meta.env.VITE_CLINEC_MODEL,
        VITE_CLINEC_MODELS: import.meta.env.VITE_CLINEC_MODELS,
        VITE_GITHUB_REPO: import.meta.env.VITE_GITHUB_REPO,
        VITE_GITHUB_DISPATCH_TOKEN: import.meta.env.VITE_GITHUB_DISPATCH_TOKEN,
        VITE_GITHUB_API_BASE_URL:
          import.meta.env.VITE_GITHUB_API_BASE_URL,
        VITE_GITHUB_WEB_BASE_URL:
          import.meta.env.VITE_GITHUB_WEB_BASE_URL,
        VITE_GITHUB_FETCH_WORKFLOW_FILE:
          import.meta.env.VITE_GITHUB_FETCH_WORKFLOW_FILE,
        VITE_GITHUB_REF: import.meta.env.VITE_GITHUB_REF,
        VITE_GITHUB_API_VERSION: import.meta.env.VITE_GITHUB_API_VERSION,
      };

const parseList = (value) =>
  (value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

export const config = Object.freeze({
  firebase: Object.freeze({
    apiKey: env.VITE_FIREBASE_API_KEY,
    authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
    databaseURL: env.VITE_FIREBASE_DATABASE_URL,
    projectId: env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: env.VITE_FIREBASE_APP_ID,
    measurementId: env.VITE_FIREBASE_MEASUREMENT_ID,
    recaptchaEnterpriseSiteKey: env.VITE_RECAPTCHA_ENTERPRISE_SITE_KEY,
    useAuthEmulator: env.VITE_USE_AUTH_EMULATOR === "true",
    authEmulatorHost: env.VITE_AUTH_EMULATOR_HOST,
  }),
  gemini: Object.freeze({
    apiKey: env.VITE_GEMINI_API_KEY,
    adminJobsModels: parseList(env.VITE_ADMIN_JOBS_GEMINI_MODELS),
    resumeBuilderModels: parseList(env.VITE_RESUME_BUILDER_GEMINI_MODELS),
  }),
  emailjs: Object.freeze({
    serviceId: env.VITE_EMAILJS_SERVICE_ID,
    templateId: env.VITE_EMAILJS_TEMPLATE_ID,
    publicKey: env.VITE_EMAILJS_PUBLIC_KEY,
  }),
  cashfree: Object.freeze({
    mode: env.VITE_CASHFREE_MODE,
    apiBase: env.VITE_CASHFREE_API_BASE,
    proxyToken: env.VITE_CASHFREE_PROXY_TOKEN,
    apiVersion: env.VITE_CASHFREE_API_VERSION,
    sdkUrl: env.VITE_CASHFREE_SDK_URL,
  }),
  cline: Object.freeze({
    baseUrl: env.VITE_CLINEC_BASE_URL,
    model: env.VITE_CLINEC_MODEL,
    models: parseList(env.VITE_CLINEC_MODELS),
  }),
  github: Object.freeze({
    repository: env.VITE_GITHUB_REPO,
    dispatchToken: env.VITE_GITHUB_DISPATCH_TOKEN,
    apiBaseUrl: env.VITE_GITHUB_API_BASE_URL,
    webBaseUrl: env.VITE_GITHUB_WEB_BASE_URL,
    fetchWorkflowFile: env.VITE_GITHUB_FETCH_WORKFLOW_FILE,
    ref: env.VITE_GITHUB_REF,
    apiVersion: env.VITE_GITHUB_API_VERSION,
  }),
});
