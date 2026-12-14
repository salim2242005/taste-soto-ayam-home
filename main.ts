import { mkdirSync, writeFileSync } from "node:fs";

// One dish, one trick: fry the paste until the oil separates.
const line =
  "Grandma's soto ayam tastes like home because she fries the spice paste until the oil turns red and separates, adds lime at the table, and pretends she measured nothing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
