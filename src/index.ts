import { greet } from "./greet.js";

const name = process.env.GREETING_NAME?.trim() || "TypeScript";
console.log(greet(name));
