import { auth } from "../firebase";
import { config } from "../config";

const generationConfigKeys = [
  "temperature",
  "maxOutputTokens",
  "topP",
  "topK",
  "responseMimeType",
];

export async function generateGeminiContent({
  scope,
  model,
  contents,
  config: options = {},
  signal,
}) {
  const baseUrl = config.secureApi.baseUrl?.replace(/\/+$/, "");
  if (!baseUrl) {
    throw new Error("Secure AI service is not configured.");
  }

  const headers = { "Content-Type": "application/json" };
  if (scope === "jobs") {
    const user = auth.currentUser;
    if (!user) throw new Error("Sign in to use this AI feature.");
    headers.Authorization = `Bearer ${await user.getIdToken()}`;
  }

  const generationConfig = Object.fromEntries(
    generationConfigKeys
      .filter((key) => options[key] !== undefined)
      .map((key) => [key, options[key]]),
  );
  const body = { model, contents };
  if (Object.keys(generationConfig).length) {
    body.generationConfig = generationConfig;
  }
  if (options.systemInstruction) {
    body.systemInstruction = options.systemInstruction;
  }

  const response = await fetch(`${baseUrl}/api/gemini/${scope}`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
    signal,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `AI request failed (${response.status}).`);
  }

  return {
    text:
      data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("") || "",
  };
}
