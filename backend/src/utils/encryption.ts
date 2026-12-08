import { ApiError } from "./ApiError.js";
import { getEnv } from "./env.js";
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

export const encryptText = (content: string) => {
  const { encryptionKey } = getEnv();

  const key = Buffer.from(encryptionKey, "hex");
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);

  const encrypted = Buffer.concat([
    cipher.update(content, "utf-8"),
    cipher.final(),
  ]);

  const authTag = cipher.getAuthTag();

  return `${iv.toString("hex")}:${authTag.toString("hex")}:${encrypted.toString("hex")}`;
};

export const decryptText = (payload: string) => {
  const { encryptionKey } = getEnv();

  const key = Buffer.from(encryptionKey, "hex");

  const [ivHex, authTagHex, encryptedHex] = payload.split(":");

  if (!(ivHex && authTagHex && encryptedHex)) {
    throw new ApiError(500, `Internal Server Error`);
  }

  const iv = Buffer.from(ivHex, "hex");
  const authTag = Buffer.from(authTagHex, "hex");
  const encrypted = Buffer.from(encryptedHex, "hex");

  const decipher = createDecipheriv("aes-256-gcm", key, iv);
  decipher.setAuthTag(authTag);

  const decrypted = Buffer.concat([
    decipher.update(encrypted),
    decipher.final(),
  ]);

  return decrypted.toString("utf-8");
};
