import { api } from "./client";

export const chat = (prompt, token) =>
  api("/chat", "POST", { prompt }, token);
