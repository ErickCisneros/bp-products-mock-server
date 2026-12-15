import { Router } from "express";
import { requireAuthorId } from "../middlewares/require-author-id.js";
import { pickProductFields, toApiProduct } from "../product.mapper.js";
import { validateProduct } from "../product.validation.js";
import { productsStore } from "../store.js";

const NOT_FOUND_MESSAGE = "Not product found with that id";
const NOT_OWNER_MESSAGE = "You must be the owner";

const sendText = (res, status, message) =>
  res.status(status).type("text/plain").send(message);

export const productsRouter = Router();

productsRouter.get("/verification", (req, res) => {
  res.json(productsStore.exists(String(req.query.id ?? "")));
});

productsRouter.get("/", requireAuthorId, (req, res) => {
  const products = productsStore.findByAuthor(res.locals.authorId);
  res.json(products.map(toApiProduct));
});

productsRouter.post("/", requireAuthorId, (req, res) => {
  const errors = validateProduct(req.body);
  if (Object.keys(errors).length > 0) {
    return res.status(206).json(errors);
  }

  const fields = pickProductFields(req.body);
  if (productsStore.exists(fields.id)) {
    return sendText(res, 400, "Product with that id already exists");
  }

  const created = productsStore.add(fields, res.locals.authorId);
  res.json([toApiProduct(created)]);
});

productsRouter.put("/", requireAuthorId, (req, res) => {
  const errors = validateProduct(req.body);
  if (Object.keys(errors).length > 0) {
    return res.status(206).json(errors);
  }

  const fields = pickProductFields(req.body);
  const existing = productsStore.findById(fields.id);

  if (!existing) {
    return sendText(res, 404, NOT_FOUND_MESSAGE);
  }
  if (existing.authorId !== res.locals.authorId) {
    return sendText(res, 401, NOT_OWNER_MESSAGE);
  }

  res.json([toApiProduct(productsStore.update(fields.id, fields))]);
});

productsRouter.delete("/", requireAuthorId, (req, res) => {
  const id = String(req.query.id ?? "");
  const existing = productsStore.findById(id);

  if (!existing || existing.authorId !== res.locals.authorId) {
    return sendText(res, 404, NOT_FOUND_MESSAGE);
  }

  productsStore.remove(id);
  sendText(res, 200, "Product successfully removed");
});
