import Groq from "groq-sdk";
import { getEnv } from "../utils/env.js";

const { groqKey } = getEnv();

export const groq = new Groq({ apiKey: groqKey });
