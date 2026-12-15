import { LATENCY_MS } from "../config.js";

export const latency = (req, res, next) => {
  if (LATENCY_MS > 0) {
    setTimeout(next, LATENCY_MS);
  } else {
    next();
  }
};
