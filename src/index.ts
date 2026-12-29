import express from "express";
import type { Express } from "express";
import { pets } from "./data/pets";

const app: Express = express();
const PORT: number = 8000;

app.listen(PORT, (): void => {
  console.log("Listening on port ", PORT);
});

app.get("/", (req, res): void => {
  res.json(pets);
});
