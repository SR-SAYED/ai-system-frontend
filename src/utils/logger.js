export const logger = {
  info: (msg, data) => {
    console.log(`[INFO] ${msg}`, data || "");
  },

  error: (msg, err) => {
    console.error(`[ERROR] ${msg}`, err);
  },

  api: (method, url, req, res) => {
    console.log("━━━━━━━━ API LOG ━━━━━━━━");
    console.log("METHOD:", method);
    console.log("URL:", url);
    console.log("REQUEST:", req);
    console.log("RESPONSE:", res);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━");
  }
};
