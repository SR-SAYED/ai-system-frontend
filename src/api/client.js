import { ENV } from "../config/env";
import { logger } from "../utils/logger";

const BASE_URL = ENV.API_URL;

export async function api(path, method = "GET", body, token) {
  const url = `${BASE_URL}${path}`;

  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });

  const data = await res.json();

  logger.api(method, url, body, data);

  return data;
}
