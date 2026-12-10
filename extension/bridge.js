
(() => {
  if (window.__cantoChordBridge) return;

  const SERVER = "ws://127.0.0.1:8787/rubato";

  let socket = null;
  let originalTakeChord = null;
  let latestChord = null;
  let reconnectTimer = null;
  let hookInstalled = false;

  function connect() {
    if (
      socket &&
      (socket.readyState === WebSocket.OPEN ||
       socket.readyState === WebSocket.CONNECTING)
    ) {
      return;
    }

    socket = new WebSocket(SERVER);

    socket.onopen = () => {
      console.log("Canto Como David: conectado con el servidor.");

      if (latestChord) {
        socket.send(JSON.stringify(latestChord));
      }
    };

    socket.onerror = () => {
      console.warn("Canto Como David: servidor no disponible.");
    };

    socket.onclose = () => {
      socket = null;

      if (!window.__cantoChordBridge) return;

      reconnectTimer = setTimeout(connect, 2000);
    };
  }

  function sendChord(e) {
    const chordName = e.display_name || e.name;

    if (!chordName) return;

    latestChord = {
      type: "chord",
      name: chordName,
      confidence: e.confidence
    };

    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(latestChord));
    }
  }

  function installHook() {
    if (hookInstalled) return true;

    if (typeof takeChord !== "function") {
      return false;
    }

    originalTakeChord = takeChord;

    takeChord = function(e) {
      originalTakeChord(e);
      sendChord(e);
    };

    hookInstalled = true;

    console.log("Canto Como David: detección automática instalada.");

    return true;
  }

  window.__cantoChordBridge = {
    disconnect() {
      window.__cantoChordBridge = null;

      clearTimeout(reconnectTimer);

      if (socket) {
        socket.close();
        socket = null;
      }

      if (hookInstalled) {
        takeChord = originalTakeChord;
        hookInstalled = false;
      }

      console.log("Canto Como David: integración desactivada.");
    }
  };

  connect();

  let attempts = 0;

  const hookTimer = setInterval(() => {
    attempts++;

    if (installHook()) {
      clearInterval(hookTimer);
    }

    if (attempts >= 60) {
      clearInterval(hookTimer);
      console.error("Canto Como David: no se encontró takeChord.");
    }
  }, 1000);
})();
