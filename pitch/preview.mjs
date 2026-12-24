import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
export const previewServer = () =>
  createServer(async (req, res) => {
    try {
      const path = new URL(req.url, "http://localhost").pathname;
      if (!path.startsWith("/adfab/")) throw Error();
      const file = path.slice(7) + (path.endsWith("/") ? "index.html" : "");
      const bytes = await readFile(".output/public/" + file);
      res.setHeader(
        "Content-Type",
        {
          html: "text/html",
          js: "text/javascript",
          css: "text/css",
          woff2: "font/woff2",
          png: "image/png",
          webp: "image/webp",
        }[file.split(".").pop()] || "application/octet-stream",
      );
      res.end(bytes);
    } catch {
      res.writeHead(404).end();
    }
  });
