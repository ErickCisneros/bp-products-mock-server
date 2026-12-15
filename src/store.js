import { SEED_AUTHOR_ID } from "./config.js";
import { seedProducts } from "./data/seed-products.js";

class ProductsStore {
  #products = seedProducts.map((product) => ({
    ...product,
    authorId: SEED_AUTHOR_ID,
  }));

  findByAuthor(authorId) {
    return this.#products.filter((product) => product.authorId === authorId);
  }

  findById(id) {
    return this.#products.find((product) => product.id === id);
  }

  exists(id) {
    return this.#products.some((product) => product.id === id);
  }

  add(product, authorId) {
    const created = { ...product, authorId };
    this.#products.push(created);
    return created;
  }

  update(id, changes) {
    const index = this.#products.findIndex((product) => product.id === id);
    this.#products[index] = { ...this.#products[index], ...changes };
    return this.#products[index];
  }

  remove(id) {
    this.#products = this.#products.filter((product) => product.id !== id);
  }
}

export const productsStore = new ProductsStore();
