import express from "express";
import type { Express } from "express";

const app: Express = express();
const PORT: number = 8000;

app.listen(PORT, (): void => {
  console.log("Listening on port ", PORT);
});

type Pet = {
  name: string,
  species: string,
  adopted: boolean,
  age: number
}

var pets: Pet[] = [
  {
    name: "Bob",
    species: "Dog",
    adopted: true,
    age: 3
  },
  {
    name: "Alice",
    species: "Cat",
    adopted: false,
    age: 2
  }
]

app.get("/", (req, res): void => {
  res.json(pets);
});
