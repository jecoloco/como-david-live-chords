
const http = require("http");
const fs = require("fs");
const path = require("path");
const WebSocket = require("ws");

const PORT = 8787;
const ROOT = __dirname;
const OVERLAY_DIR = path.join(ROOT, "overlay");
const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8"
};

let currentChord = null;
const overlayClients = new Set();

function serveFile(res, baseDir, relativePath) {
  const filePath = path.resolve(baseDir, relativePath);
  const safeBase = path.resolve(baseDir) + path.sep;

  if (!filePath.startsWith(safeBase)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(err.code === "ENOENT" ? 404 : 500);
      return res.end("File not found");
    }

    const type = mimeTypes[path.extname(filePath).toLowerCase()]
      || "application/octet-stream";

    res.writeHead(200, {
      "Content-Type": type,
      "Cache-Control": "no-store"
    });

    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  let pathname;

  try {
    pathname = decodeURIComponent(
      new URL(req.url, "http://localhost").pathname
    );
  } catch {
    res.writeHead(400);
    return res.end("Bad request");
  }

  if (pathname === "/") {
    return serveFile(res, OVERLAY_DIR, "index.html");
  }

  if (pathname.startsWith("/overlay/")) {
    return serveFile(res, OVERLAY_DIR, pathname.slice("/overlay/".length));
  }

  res.writeHead(404);
  res.end("Not found");
});

const wss = new WebSocket.Server({ noServer: true });

server.on("upgrade", (req, socket, head) => {
  const pathname = new URL(req.url, "http://localhost").pathname;

  if (pathname !== "/rubato" && pathname !== "/overlay") {
    socket.destroy();
    return;
  }

  wss.handleUpgrade(req, socket, head, (ws) => {
    ws.route = pathname;
    wss.emit("connection", ws);
  });
});

wss.on("connection", (ws) => {
  if (ws.route === "/overlay") {
    overlayClients.add(ws);
    console.log("Visualizador conectado.");

    if (currentChord) {
      ws.send(JSON.stringify(currentChord));
    }

    ws.on("close", () => overlayClients.delete(ws));
    return;
  }

  console.log("Rubato conectado.");

  ws.on("message", (raw) => {
    try {
      const data = JSON.parse(raw.toString());

      if (data.type !== "chord" || typeof data.name !== "string") {
        return;
      }

      currentChord = {
        type: "chord",
        name: data.name,
        confidence: data.confidence
      };

      console.log("Acorde recibido:", data.name);

      for (const client of overlayClients) {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify(currentChord));
        }
      }
    } catch {
      console.log("Mensaje no válido recibido.");
    }
  });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log("--------------------------------");
  console.log("Canto Como David - Chord Server");
  console.log("--------------------------------");
  console.log(`Visualizador: http://127.0.0.1:${PORT}`);
  console.log("Servidor WebSocket activo.");
});
