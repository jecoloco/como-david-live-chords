
const image = document.getElementById("chord-image");
const status = document.getElementById("status");

let chordImages = {};

async function loadChordCatalog() {
  try {
    const response = await fetch("/api/chords");

    if (!response.ok) {
      throw new Error("No se pudo cargar el catálogo.");
    }

    chordImages = await response.json();

    console.log(
      "Catálogo de acordes cargado:",
      Object.keys(chordImages).length
    );

    status.textContent = "Catálogo cargado. Esperando acorde...";
  } catch (error) {
    console.error(error);
    status.textContent = "Error al cargar los acordes.";
  }
}

function normalizeChord(name) {
  let chord = name.trim().replace(/\s+/g, "");

  // Convertimos bemoles a su equivalente sostenido.
  const flats = {
    Bb: "A#",
    Db: "C#",
    Eb: "D#",
    Gb: "F#",
    Ab: "G#"
  };

  for (const [flat, sharp] of Object.entries(flats)) {
    if (chord.startsWith(flat)) {
      chord = sharp + chord.slice(flat.length);
      break;
    }
  }

  return chord;
}

function showChord(name) {
  if (!name || /^N\.?C\.?$/i.test(name.trim())) {
    return;
  }

  const chord = normalizeChord(name);
  const entry = chordImages[chord];

  if (!entry) {
    status.textContent = `Sin diagrama para ${name}`;
    console.warn("Acorde sin imagen:", name);
    return;
  }

  const url = "/acordes/" +
    entry.file.split("/").map(encodeURIComponent).join("/");

  image.onload = () => {
    image.style.display = "block";
    status.textContent = "";
  };

  image.onerror = () => {
    status.textContent = `No se pudo cargar ${name}`;
    console.error("Error cargando:", url);
  };

  image.src = url;
}

function connect() {
  const socket = new WebSocket("ws://127.0.0.1:8787/overlay");

  socket.onopen = () => {
    status.textContent = "Conectado. Esperando acorde...";
  };

  socket.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);

      if (data.type === "chord") {
        showChord(data.name);
      }
    } catch (error) {
      console.error("Mensaje inválido:", error);
    }
  };

  socket.onclose = () => {
    status.textContent = "Reconectando...";
    setTimeout(connect, 2000);
  };

  socket.onerror = () => socket.close();
}

async function start() {
  await loadChordCatalog();
  connect();
}

start();
