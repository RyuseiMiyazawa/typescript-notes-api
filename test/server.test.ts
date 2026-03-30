import assert from "node:assert/strict";
import http from "node:http";
import { createServer } from "../src/server.js";

const server = createServer();
await new Promise<void>((resolve) => server.listen(0, resolve));
const port = (server.address() as { port: number }).port;

const body = await new Promise<string>((resolve, reject) => {
  http.get(`http://127.0.0.1:${port}/notes`, (res) => {
    let data = "";
    res.on("data", (chunk) => {
      data += chunk;
    });
    res.on("end", () => resolve(data));
  }).on("error", reject);
});

server.close();

assert.ok(body.includes("\"title\":\"backend\""));
console.log("OK");
