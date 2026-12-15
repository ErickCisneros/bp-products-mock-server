import { app } from "./app.js";
import { BASE_PATH, PORT, SEED_AUTHOR_ID } from "./config.js";

app.listen(PORT, () => {
  console.log(`Mock server listo en http://localhost:${PORT}${BASE_PATH}`);
  console.log(`Productos de prueba asignados al authorId: ${SEED_AUTHOR_ID}`);
});
