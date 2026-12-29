import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { cert, initializeApp } from "firebase-admin";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const localKeyPath = path.resolve(__dirname, "../serviceAccountKey.json");
const renderSecretPath = "/etc/secrets/serviceAccountKey.json";

const loadServiceAccount = () => {
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
  }

  const filePath = fs.existsSync(renderSecretPath)
    ? renderSecretPath
    : localKeyPath;

  if (!fs.existsSync(filePath)) {
    throw new Error(
      "Firebase credentials missing. Set FIREBASE_SERVICE_ACCOUNT or provide serviceAccountKey.json."
    );
  }

  return JSON.parse(fs.readFileSync(filePath, "utf8"));
};

export const app = initializeApp({
  credential: cert(loadServiceAccount()),
});