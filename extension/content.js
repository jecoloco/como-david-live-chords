
(() => {
  if (window.__cantoExtensionLoaded) return;

  window.__cantoExtensionLoaded = true;

  const script = document.createElement("script");

  script.src = chrome.runtime.getURL("bridge.js");
  script.onload = () => script.remove();

  (document.head || document.documentElement).appendChild(script);

  console.log("Canto Como David: extensión cargada.");
})();
