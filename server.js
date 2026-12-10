
const http = require("http");
const fs = require("fs");
const path = require("path");
const WebSocket = require("ws");

const PORT = 8787;
const ROOT = __dirname;
const OVERLAY_DIR = path.join(ROOT, "overlay");
const CHORDS_DIR = "C:\\acordes";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml"
};

const folderRoots = {
  "Do C": "C",
  "Re D": "D",
  "Mi E": "E",
  "Fa F": "F",
  "Sol G": "G",
  "La A": "A",
  "Si B": "B"
};

let currentChord = null;
let chordCatalog = {};
const overlayClients = new Set();

function normalize(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function classifyFilename(folder, filename) {
  const root = folderRoots[folder];
  if (!root) return null;

  const stem = normalize(path.parse(filename).name);

  const sharp = stem.includes("sostenido");
  const minor = stem.includes("menor");
  const has7 = /\b7\b/.test(stem) || stem.includes("septima");
  const has6 = /\b6\b/.test(stem);
  const sus2 = stem.includes("sus2");
  const sus4 = stem.includes("sus4");
  const dim = stem.includes("dim");
  const add9 = stem.includes("add 9") || stem.includes("ad 9");

  let quality = "";

  if (dim && has7) quality = "dim7";
  else if (minor && has7) quality = "m7";
  else if (minor) quality = "m";
  else if (sus2 && has7) quality = "7sus2";
  else if (sus4 && has7) quality = "7sus4";
  else if (sus2) quality = "sus2";
  else if (sus4) quality = "sus4";
  else if (stem.includes("mayor") && has7) quality = "maj7";
  else if (has7) quality = "7";
  else if (add9) quality = "add9";
  else if (has6 && sus2) quality = "6sus2";
  else if (has6) quality = "6";
  else quality = "";

  return root + (sharp ? "#" : "") + quality;
}

function imagePriority(filename) {
  const name = normalize(filename);
  let score = 0;

  if (name.includes("puente")) score += 30;
  if (name.includes("alt") || name.includes("alter")) score += 20;
  if (name.includes("melodico")) score += 15;
  if (name.endsWith(".png")) score += 2;

  return score;
}

function buildChordCatalog() {
  const catalog = {};

  for (const [folder, root] of Object.entries(folderRoots)) {
    const folderPath = path.join(CHORDS_DIR, folder);

    if (!fs.existsSync(folderPath)) continue;

    const files = fs.readdirSync(folderPath, { withFileTypes: true });

    for (const file of files) {
      if (!file.isFile()) continue;

      if (!/\.(jpg|jpeg|png)$/i.test(file.name)) continue;

      const chord = classifyFilename(folder, file.name);
      if (!chord) continue;

      const relativePath = path.join(folder, file.name).split(path.sep).join("/");
      const candidate = {
        chord,
        file: relativePath,
        priority: imagePriority(file.name)
      };

      if (!catalog[chord] || candidate.priority < catalog[chord].priority) {
        catalog[chord] = candidate;
      }
    }
  }

  chordCatalog = catalog;
  console.log(`Catálogo cargado: ${Object.keys(catalog).length} acordes.`);
}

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

  if (pathname === "/api/chords") {
    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    });
    return res.end(JSON.stringify(chordCatalog));
  }

  if (pathname === "/") {
    return serveFile(res, OVERLAY_DIR, "index.html");
  }

  if (pathname.startsWith("/overlay/")) {
    return serveFile(res, OVERLAY_DIR, pathname.slice("/overlay/".length));
  }

  if (pathname.startsWith("/acordes/")) {
    return serveFile(res, CHORDS_DIR, pathname.slice("/acordes/".length));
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

buildChordCatalog();

server.listen(PORT, "127.0.0.1", () => {
  console.log("--------------------------------");
  console.log("Canto Como David - Chord Server");
  console.log("--------------------------------");
  console.log(`Visualizador: http://127.0.0.1:${PORT}`);
  console.log("Servidor WebSocket activo.");
});
