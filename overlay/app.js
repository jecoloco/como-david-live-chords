
const svg = document.getElementById("chord-diagram");
const status = document.getElementById("status");
const svgNamespace = "http://www.w3.org/2000/svg";

// String positions are ordered from low E to high E; 0 is open and "x" is muted.
const chordFingerings = {
  C: {
    title: "DoM",
    label: "C",
    startFret: 1,
    strings: ["x", 3, 2, 0, 1, 0]
  },
  Cadd9: {
    title: "Do add9",
    label: "C add9",
    startFret: 1,
    strings: ["x", 3, 2, 0, 3, 3]
  },
  Cm: {
    title: "Dom",
    label: "Cm",
    startFret: 2,
    fretNumber: 3,
    strings: ["x", 3, 5, 5, 4, 3],
    barre: { fret: 3, from: 1, to: 5 }
  },
  C7: {
    title: "Do7",
    label: "C7",
    startFret: 2,
    fretNumber: 3,
    strings: ["x", 3, 5, 3, 5, 3],
    barre: { fret: 3, from: 1, to: 5 }
  },
  "Cm7#": {
    title: "Dom7#",
    label: "Cm7#",
    startFret: 3,
    fretNumber: 4,
    strings: ["x", 4, 6, 4, 5, 4],
    barre: { fret: 4, from: 1, to: 5 }
  },
  Bm: {
    title: "Sim",
    label: "Bm",
    startFret: 1,
    fretNumber: 2,
    strings: ["x", 2, 4, 4, 3, 2],
    barre: { fret: 2, from: 1, to: 5 }
  },
  D: {
    title: "ReM",
    label: "D",
    startFret: 1,
    strings: ["x", "x", 0, 2, 3, 2]
  },
  Em: {
    title: "Mim",
    label: "Em",
    startFret: 1,
    strings: [0, 2, 2, 0, 0, 0]
  },
  G: {
    title: "SolM",
    label: "G",
    startFret: 1,
    strings: [3, 2, 0, 0, 0, 3]
  },
  Am: {
    title: "Lam",
    label: "Am",
    startFret: 1,
    strings: ["x", 0, 2, 2, 1, 0]
  },
  "F#m": {
    title: "Fam#",
    label: "Fm#",
    startFret: 2,
    fretNumber: 2,
    strings: [2, 4, 4, 2, 2, 2],
    barre: { fret: 2, from: 0, to: 5 }
  },
  Dm7: {
    title: "Rem7",
    label: "Dm7",
    startFret: 1,
    strings: ["x", "x", 0, 2, 1, 1]
  },
  A: {
    title: "LaM",
    label: "A",
    startFret: 1,
    strings: ["x", 0, 2, 2, 2, 0]
  },
  "A#": {
    title: "La#",
    label: "A#",
    startFret: 1,
    fretNumber: 1,
    strings: ["x", 1, 3, 3, 3, 1],
    barre: { fret: 1, from: 1, to: 5 }
  },
  "A#7": {
    title: "La7#",
    label: "A#7",
    startFret: 1,
    fretNumber: 1,
    strings: ["x", 1, 3, 1, 3, 1],
    barre: { fret: 1, from: 1, to: 5 }
  },
  "A#7sus2": {
    title: "La 7sus2#",
    label: "A#7sus2",
    startFret: 1,
    fretNumber: 1,
    strings: ["x", 1, 3, 1, 1, 1],
    barre: { fret: 1, from: 1, to: 5 }
  },
  "A#m": {
    title: "Lam#",
    label: "A#m",
    startFret: 1,
    fretNumber: 1,
    strings: ["x", 1, 3, 3, 2, 1],
    barre: { fret: 1, from: 1, to: 5 }
  },
  "A#m7": {
    title: "Lam7#",
    label: "A#m7",
    startFret: 1,
    fretNumber: 1,
    strings: ["x", 1, 3, 1, 2, 1],
    barre: { fret: 1, from: 1, to: 5 }
  },
  "A#sus2": {
    title: "La sus2#",
    label: "A#sus2",
    startFret: 1,
    fretNumber: 1,
    strings: ["x", 1, 3, 3, 1, 1],
    barre: { fret: 1, from: 1, to: 5 }
  },
  A7: {
    title: "La7",
    label: "A7",
    startFret: 1,
    strings: ["x", 0, 2, 0, 2, 0]
  },
  A7sus2: {
    title: "La 7sus2",
    label: "A7sus2",
    startFret: 1,
    strings: ["x", 0, 2, 0, 0, 0]
  },
  A7sus4: {
    title: "La 7sus4",
    label: "A7sus4",
    startFret: 1,
    strings: ["x", 0, 2, 2, 3, 3]
  },
  Am7: {
    title: "Lam7",
    label: "Am7",
    startFret: 1,
    strings: ["x", 0, 2, 0, 1, 0]
  },
  Asus2: {
    title: "La sus2",
    label: "Asus2",
    startFret: 1,
    strings: ["x", 0, 2, 2, 0, 0]
  },
  Asus4: {
    title: "La sus4",
    label: "Asus4",
    startFret: 1,
    strings: ["x", 0, 2, 2, 3, 0]
  },
  B: {
    title: "SiM",
    label: "B",
    startFret: 1,
    fretNumber: 2,
    strings: ["x", 2, 4, 4, 4, 2],
    barre: { fret: 2, from: 1, to: 5 }
  },
  B7: {
    title: "Si7",
    label: "B7",
    startFret: 1,
    strings: ["x", 2, 1, 2, 0, 2]
  },
  Bm7: {
    title: "Sim7",
    label: "Bm7",
    startFret: 1,
    fretNumber: 2,
    strings: ["x", 2, 4, 2, 3, 2],
    barre: { fret: 2, from: 1, to: 5 }
  },
  "C#": {
    title: "Do#",
    label: "C#",
    startFret: 3,
    fretNumber: 4,
    strings: ["x", 4, 6, 6, 6, 4],
    barre: { fret: 4, from: 1, to: 5 }
  },
  "C#7": {
    title: "Do7#",
    label: "C#7",
    startFret: 3,
    fretNumber: 4,
    strings: ["x", 4, 6, 4, 6, 4],
    barre: { fret: 4, from: 1, to: 5 }
  },
  "C#m": {
    title: "Dom#",
    label: "C#m",
    startFret: 3,
    fretNumber: 4,
    strings: ["x", 4, 6, 6, 5, 4],
    barre: { fret: 4, from: 1, to: 5 }
  },
  "C#m7": {
    title: "Dom7#",
    label: "C#m7",
    startFret: 3,
    fretNumber: 4,
    strings: ["x", 4, 6, 4, 5, 4],
    barre: { fret: 4, from: 1, to: 5 }
  },
  Cm7: {
    title: "Dom7",
    label: "Cm7",
    startFret: 2,
    fretNumber: 3,
    strings: ["x", 3, 5, 3, 4, 3],
    barre: { fret: 3, from: 1, to: 5 }
  },
  "D#": {
    title: "Re#",
    label: "D#",
    startFret: 5,
    fretNumber: 6,
    strings: ["x", 6, 8, 8, 8, 6],
    barre: { fret: 6, from: 1, to: 5 }
  },
  "D#7": {
    title: "Re7#",
    label: "D#7",
    startFret: 5,
    fretNumber: 6,
    strings: ["x", 6, 8, 6, 8, 6],
    barre: { fret: 6, from: 1, to: 5 }
  },
  "D#dim7": {
    title: "Re dim7#",
    label: "D#dim7",
    startFret: 1,
    fretNumber: 1,
    strings: ["x", "x", 1, 2, 1, 2]
  },
  "D#m": {
    title: "Rem#",
    label: "D#m",
    startFret: 5,
    fretNumber: 6,
    strings: ["x", 6, 8, 8, 7, 6],
    barre: { fret: 6, from: 1, to: 5 }
  },
  "D#m7": {
    title: "Rem7#",
    label: "D#m7",
    startFret: 5,
    fretNumber: 6,
    strings: ["x", 6, 8, 6, 7, 6],
    barre: { fret: 6, from: 1, to: 5 }
  },
  D7: {
    title: "Re7",
    label: "D7",
    startFret: 1,
    strings: ["x", "x", 0, 2, 1, 2]
  },
  Dm: {
    title: "Rem",
    label: "Dm",
    startFret: 1,
    strings: ["x", "x", 0, 2, 3, 1]
  },
  Dsus2: {
    title: "Re sus2",
    label: "Dsus2",
    startFret: 1,
    strings: ["x", "x", 0, 2, 3, 0]
  },
  Dsus4: {
    title: "Re sus4",
    label: "Dsus4",
    startFret: 1,
    strings: ["x", "x", 0, 2, 3, 3]
  },
  E: {
    title: "MiM",
    label: "E",
    startFret: 1,
    strings: [0, 2, 2, 1, 0, 0]
  },
  E7: {
    title: "Mi7",
    label: "E7",
    startFret: 1,
    strings: [0, 2, 0, 1, 0, 0]
  },
  Em7: {
    title: "Mim7",
    label: "Em7",
    startFret: 1,
    strings: [0, 2, 0, 0, 0, 0]
  },
  F: {
    title: "FaM",
    label: "F",
    startFret: 1,
    fretNumber: 1,
    strings: [1, 3, 3, 2, 1, 1],
    barre: { fret: 1, from: 0, to: 5 }
  },
  "F#": {
    title: "Fa#",
    label: "F#",
    startFret: 2,
    fretNumber: 2,
    strings: [2, 4, 4, 3, 2, 2],
    barre: { fret: 2, from: 0, to: 5 }
  },
  "F#7": {
    title: "Fa7#",
    label: "F#7",
    startFret: 2,
    fretNumber: 2,
    strings: [2, 4, 4, 3, 5, 2],
    barre: { fret: 2, from: 0, to: 5 }
  },
  "F#m7": {
    title: "Fam7#",
    label: "F#m7",
    startFret: 2,
    fretNumber: 2,
    strings: [2, 4, 2, 2, 2, 2],
    barre: { fret: 2, from: 0, to: 5 }
  },
  F7: {
    title: "Fa7",
    label: "F7",
    startFret: 1,
    fretNumber: 1,
    strings: [1, 3, 1, 2, 1, 1],
    barre: { fret: 1, from: 0, to: 5 }
  },
  Fm: {
    title: "Fam",
    label: "Fm",
    startFret: 1,
    fretNumber: 1,
    strings: [1, 3, 3, 1, 1, 1],
    barre: { fret: 1, from: 0, to: 5 }
  },
  Fm7: {
    title: "Fam7",
    label: "Fm7",
    startFret: 1,
    fretNumber: 1,
    strings: [1, 3, 1, 1, 1, 1],
    barre: { fret: 1, from: 0, to: 5 }
  },
  "G#": {
    title: "Sol#",
    label: "G#",
    startFret: 4,
    fretNumber: 4,
    strings: [4, 6, 6, 5, 4, 4],
    barre: { fret: 4, from: 0, to: 5 }
  },
  "G#7": {
    title: "Sol7#",
    label: "G#7",
    startFret: 4,
    fretNumber: 4,
    strings: [4, 6, 4, 5, 4, 4],
    barre: { fret: 4, from: 0, to: 5 }
  },
  "G#m": {
    title: "Solm#",
    label: "G#m",
    startFret: 4,
    fretNumber: 4,
    strings: [4, 6, 6, 4, 4, 4],
    barre: { fret: 4, from: 0, to: 5 }
  },
  "G#m7": {
    title: "Solm7#",
    label: "G#m7",
    startFret: 4,
    fretNumber: 4,
    strings: [4, 6, 4, 4, 4, 4],
    barre: { fret: 4, from: 0, to: 5 }
  },
  G6: {
    title: "Sol6",
    label: "G6",
    startFret: 1,
    strings: [3, 2, 0, 0, 3, 0]
  },
  G7: {
    title: "Sol7",
    label: "G7",
    startFret: 1,
    strings: [3, 2, 0, 0, 0, 1]
  },
  G7sus2: {
    title: "Sol 7sus2",
    label: "G7sus2",
    startFret: 1,
    strings: [3, 0, 0, 0, 3, 2]
  },
  Gm: {
    title: "Solm",
    label: "Gm",
    startFret: 3,
    fretNumber: 3,
    strings: [3, 5, 5, 3, 3, 3],
    barre: { fret: 3, from: 0, to: 5 }
  },
  Gm7: {
    title: "Solm7",
    label: "Gm7",
    startFret: 3,
    fretNumber: 3,
    strings: [3, 5, 3, 3, 3, 3],
    barre: { fret: 3, from: 0, to: 5 }
  },
  Gsus2: {
    title: "Sol 6sus2",
    label: "Gsus2",
    startFret: 1,
    strings: [3, 0, 0, 2, 3, 0]
  }
};

function normalizeChord(name) {
  let chord = name.trim().replace(/\s+/g, "");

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

function addSvgElement(name, attributes, text) {
  const element = document.createElementNS(svgNamespace, name);

  for (const [attribute, value] of Object.entries(attributes)) {
    element.setAttribute(attribute, value);
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  svg.appendChild(element);
  return element;
}

function drawChord(name, fingering) {
  svg.replaceChildren();
  svg.setAttribute("aria-label", `Diagrama de ${name}`);

  const left = 60;
  const stringGap = 60;
  const top = 135;
  const fretHeight = 70;
  const fretCount = 4;
  const right = left + stringGap * 5;
  const bottom = top + fretHeight * fretCount;
  const stringX = index => left + stringGap * index;
  const fretY = fret => top + (fret - fingering.startFret + 0.5) * fretHeight;

  addSvgElement("rect", {
    x: 0,
    y: 0,
    width: 420,
    height: 560,
    fill: "#fff"
  });

  addSvgElement("text", {
    x: 210,
    y: 72,
    "text-anchor": "middle",
    "font-family": "Arial, sans-serif",
    "font-size": 48,
    "font-weight": "bold",
    fill: "#000"
  }, fingering.title);

  for (let fret = 0; fret < fretCount; fret += 1) {
    addSvgElement("rect", {
      x: left,
      y: top + fret * fretHeight,
      width: right - left,
      height: fretHeight,
      fill: fret % 2 === 1 ? "#d9d9d9" : "#fff"
    });
  }

  for (let fret = 1; fret <= fretCount; fret += 1) {
    addSvgElement("line", {
      x1: left,
      y1: top + fret * fretHeight,
      x2: right,
      y2: top + fret * fretHeight,
      stroke: "#333",
      "stroke-width": 1.5
    });
  }

  for (let string = 0; string < 6; string += 1) {
    addSvgElement("line", {
      x1: stringX(string),
      y1: top,
      x2: stringX(string),
      y2: bottom,
      stroke: "#333",
      "stroke-width": 2.5
    });
  }

  addSvgElement("rect", {
    x: left,
    y: top - 7,
    width: right - left,
    height: 14,
    fill: "#000"
  });

  if (fingering.fretNumber) {
    addSvgElement("text", {
      x: left - 28,
      y: fretY(fingering.fretNumber) + 8,
      "text-anchor": "middle",
      "font-family": "Arial, sans-serif",
      "font-size": 28,
      fill: "#000"
    }, String(fingering.fretNumber));
  }

  fingering.strings.forEach((fret, string) => {
    if (fret === "x") {
      const x = stringX(string);
      const y = top + 8;
      addSvgElement("circle", {
        cx: x,
        cy: y,
        r: 17,
        fill: "#ff3b45"
      });
      addSvgElement("path", {
        d: `M ${x - 8} ${y - 8} L ${x + 8} ${y + 8} M ${x + 8} ${y - 8} L ${x - 8} ${y + 8}`,
        stroke: "#fff",
        "stroke-width": 4,
        "stroke-linecap": "round"
      });
    } else if (fret === 0) {
      addSvgElement("text", {
        x: stringX(string),
        y: top - 18,
        "text-anchor": "middle",
        "font-family": "Arial, sans-serif",
        "font-size": 24,
        "font-weight": "bold",
        fill: "#000"
      }, "O");
    }
  });

  if (fingering.barre) {
    const barre = fingering.barre;
    const x1 = stringX(barre.from);
    const x2 = stringX(barre.to);
    const y = fretY(barre.fret);

    addSvgElement("rect", {
      x: x1 - 7,
      y: y - 8,
      width: x2 - x1 + 14,
      height: 16,
      rx: 8,
      fill: "#000"
    });
  }

  fingering.strings.forEach((fret, string) => {
    if (
      typeof fret !== "number" ||
      fret === 0 ||
      (fingering.barre &&
        fret === fingering.barre.fret &&
        string >= fingering.barre.from &&
        string <= fingering.barre.to)
    ) {
      return;
    }

    addSvgElement("circle", {
      cx: stringX(string),
      cy: fretY(fret),
      r: 17,
      fill: "#000"
    });
  });

  addSvgElement("text", {
    x: 210,
    y: 490,
    "text-anchor": "middle",
    "font-family": "Arial, sans-serif",
    "font-size": 60,
    "font-weight": "bold",
    fill: "#000"
  }, fingering.label);
}

function showChord(name) {
  if (!name || /^N\.C\.?$/i.test(name.trim())) {
    svg.replaceChildren();
    svg.removeAttribute("aria-label");
    status.textContent = "";
    return;
  }

  const chord = normalizeChord(name);
  const fingering = chordFingerings[chord];

  if (!fingering) {
    svg.replaceChildren();
    svg.removeAttribute("aria-label");
    status.textContent = `Digitación no disponible para ${name}`;
    return;
  }

  drawChord(name, fingering);
  status.textContent = "";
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

function start() {
  connect();
}

start();
