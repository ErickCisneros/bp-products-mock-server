import { PRODUCT_FIELDS } from "./product.mapper.js";

/** Replica las validaciones "no debe ser nulo" que el PDF muestra en el 206. */
export const validateProduct = (body) =>
  Object.fromEntries(
    PRODUCT_FIELDS.filter(
      (field) => body?.[field] === null || body?.[field] === undefined,
    ).map((field) => [field, "no debe ser nulo"]),
  );
