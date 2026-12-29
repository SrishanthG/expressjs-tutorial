import express from "express";
import type { Express, Request, Response } from "express";
import cors from "cors";

import { pets } from "./data/pets";

const app: Express = express();
const PORT: number = 8000;

app.use(cors());

app.listen(PORT, (): void => {
  console.log("Listening on port ", PORT);
});

app.get("/", (req: Request, res: Response): void => {
  res.json(pets);
});

app.use((req: Request, res: Response): void => {
  res.status(404);
  res.json("Error 404: Could not find path");
});
