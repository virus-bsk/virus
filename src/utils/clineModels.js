// Firebase utils for managing the list of Cline models with failover.
// Path: clineModels/global (single doc, updated by admin, read by cline service)
import {
  getDocument,
  setDocument,
  serverTimestamp,
} from "./firestore";
import { config } from "../config";

export const CLINE_MODELS_PATH = "clineModels/global";

export const DEFAULT_CLINE_MODELS = config.cline.models;

// Reads the cline models config doc from Firestore.
export async function getClineModels() {
  const res = await getDocument(CLINE_MODELS_PATH);
  if (!res.ok || !res.exists) return DEFAULT_CLINE_MODELS;
  return res.value?.models?.length ? res.value.models : DEFAULT_CLINE_MODELS;
}

// Writes (merges) the models list to Firestore.
export async function setClineModels(models) {
  return await setDocument(
    CLINE_MODELS_PATH,
    { models, updatedAt: serverTimestamp() },
    { merge: true },
  );
}

export default {
  CLINE_MODELS_PATH,
  DEFAULT_CLINE_MODELS,
  getClineModels,
  setClineModels,
};