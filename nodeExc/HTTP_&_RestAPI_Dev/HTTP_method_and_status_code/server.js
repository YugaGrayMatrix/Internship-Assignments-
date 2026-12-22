import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const htmlFile = fileURLToPath(import.meta.url);
const __dirname = path.dirname(htmlFile);

// Change 'index.html' if your file has a different name
const htmlFilePath = path.join(__dirname, "index.html");
const PORT = 3000;

const server = http.createServer((req, res) => {
  // Handle GET request to "/"
  if (req.method === "GET" && req.url === "/") {
    fs.readFile(htmlFilePath, "utf8", (err, html) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        return res.end("Error loading HTML file: " + err.message);
      }

      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(html);
    });
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Route not found");
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
