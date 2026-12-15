import cors from "cors";
import express from "express";
import { BASE_PATH } from "./config.js";
import { latency } from "./middlewares/latency.js";
import { productsRouter } from "./routes/products.routes.js";

export const app = express();

app.use(cors());
app.use(express.json());

/** Logos de prueba: círculo amarillo con las iniciales del producto. */
app.get("/assets/logos/:initials.svg", (req, res) => {
  const initials = req.params.initials
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, 3)
    .toUpperCase();
  res
    .type("image/svg+xml")
    .set("Cache-Control", "public, max-age=86400")
    .send(
      `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80">` +
        `<rect width="80" height="80" rx="40" fill="#ffdd00"/>` +
        `<text x="50%" y="50%" dy=".35em" text-anchor="middle" font-family="Arial, sans-serif" ` +
        `font-size="28" font-weight="700" fill="#0b1f5c">${initials}</text></svg>`,
    );
});

app.use(`${BASE_PATH}/bp/products`, latency, productsRouter);

app.use((req, res) => {
  res.status(404).type("text/plain").send("Not found");
});

// eslint-disable-next-line no-unused-vars
app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).type("text/plain").send("Invalid JSON body");
  }
  console.error(error);
  res.status(500).type("text/plain").send("Internal server error");
});
