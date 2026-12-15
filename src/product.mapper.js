export const PRODUCT_FIELDS = [
  "id",
  "name",
  "description",
  "logo",
  "date_release",
  "date_revision",
];

const toApiDate = (value) => `${String(value).slice(0, 10)}T00:00:00.000+00:00`;

export const pickProductFields = (source) =>
  Object.fromEntries(PRODUCT_FIELDS.map((field) => [field, source?.[field]]));

export const toApiProduct = (product) => {
  const fields = pickProductFields(product);
  return {
    ...fields,
    date_release: toApiDate(fields.date_release),
    date_revision: toApiDate(fields.date_revision),
  };
};
