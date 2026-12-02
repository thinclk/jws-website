import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "./config.js";
import { initializeDatabase } from "./db.js";
import { routeApiRequest } from "./server/routes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, "..", "..", "web", "dist");
const storageDir = path.resolve(__dirname, "storage");

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": config.frontendUrl,
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
  });
  response.end(JSON.stringify(payload));
}

function notFound(response) {
  sendJson(response, 404, { message: "Endpoint not found" });
}

function serveStaticFile(rootDir, requestPath, response, cacheControl = "public, max-age=31536000, immutable") {
  const safePath = path.normalize(decodeURIComponent(requestPath)).replace(/^(\.\.[/\\])+/, "");
  const requestedPath = path.join(rootDir, safePath);
  const resolvedPath = requestedPath.startsWith(rootDir) ? requestedPath : rootDir;
  if (!fs.existsSync(resolvedPath) || !fs.statSync(resolvedPath).isFile()) {
    notFound(response);
    return;
  }

  const ext = path.extname(resolvedPath).toLowerCase();
  response.writeHead(200, {
    "Content-Type": mimeTypes[ext] || "application/octet-stream",
    "Cache-Control": cacheControl,
  });
  fs.createReadStream(resolvedPath).pipe(response);
}

function serveStaticAsset(requestPath, response) {
  const safePath = path.normalize(decodeURIComponent(requestPath)).replace(/^(\.\.[/\\])+/, "");
  const requestedPath = path.join(publicDir, safePath === "/" ? "index.html" : safePath);
  const resolvedPath = requestedPath.startsWith(publicDir) ? requestedPath : path.join(publicDir, "index.html");
  const filePath = fs.existsSync(resolvedPath) && fs.statSync(resolvedPath).isFile()
    ? resolvedPath
    : path.join(publicDir, "index.html");

  if (!fs.existsSync(filePath)) {
    notFound(response);
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  response.writeHead(200, {
    "Content-Type": mimeTypes[ext] || "application/octet-stream",
    "Cache-Control": filePath.endsWith("index.html") ? "no-cache" : "public, max-age=31536000, immutable",
  });
  fs.createReadStream(filePath).pipe(response);
}

const server = http.createServer(async (request, response) => {
  try {
    if (request.method === "OPTIONS") {
      sendJson(response, 204, {});
      return;
    }

    const url = new URL(request.url || "/", `http://${request.headers.host}`);
    if (url.pathname.startsWith("/api")) {
      const handled = await routeApiRequest(request, response);
      if (!handled) {
        notFound(response);
      }
      return;
    }

    if (url.pathname.startsWith("/storage/") && (request.method === "GET" || request.method === "HEAD")) {
      serveStaticFile(storageDir, url.pathname.replace(/^\/storage\/?/, ""), response);
      return;
    }

    if (request.method === "GET" || request.method === "HEAD") {
      serveStaticAsset(url.pathname, response);
      return;
    }

    notFound(response);
  } catch (error) {
    console.error(error);
    sendJson(response, 500, { message: "Internal server error." });
  }
});

initializeDatabase()
  .then(() => {
    server.listen(config.port, () => {
      console.log(`JWS API running at http://localhost:${config.port}`);
    });
  })
  .catch((error) => {
    console.error("Failed to initialize database.");
    console.error(error);
    process.exit(1);
  });
