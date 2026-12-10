# Canto Como David – Visualizador de acordes en vivo

Sistema para detectar acordes de guitarra mediante Rubato y dibujar sus diagramas SVG en OBS.

## 1. Iniciar el servidor local

1. Abre PowerShell.
2. Ejecuta:

```powershell
cd C:\canto-como-david-live-chords
node server.js
```

3. Espera a que aparezca:

```text
--------------------------------
Canto Como David - Chord Server
--------------------------------
Visualizador: http://127.0.0.1:8787
Servidor WebSocket activo.
```

**Importante:** Mantén esta ventana de PowerShell abierta mientras utilizas el sistema.

## 2. Abrir el visualizador

1. Abre Microsoft Edge.
2. Ingresa a:

http://127.0.0.1:8787/

3. Deja abierta esta página.
4. activa la extencion en: edge://extensions/
El visualizador mostrará el mensaje de espera hasta recibir el primer acorde. Si el código del visualizador se actualiza, recarga esta página con `Ctrl + R`.

## 3. Iniciar Rubato

1. Abre Microsoft Edge y entra en:

https://helloparthshah.github.io/rubato/

2. Recarga la página con `Ctrl + R`.
3. Espera a que la extensión se conecte automáticamente.
4. Comprueba que aparezcan estos mensajes en la consola (F12):

```text
Canto Como David: extensión cargada.
Canto Como David: conectado con el servidor.
Canto Como David: detección automática instalada.
```

5. Pulsa el botón **Listen** de Rubato.
6. Toca la guitarra para comenzar a detectar acordes.

Los diagramas aparecerán automáticamente en el visualizador.

## 4. Configurar OBS

1. Abre OBS.
2. Agrega una fuente **Navegador**.
3. Configura la URL:

```text
http://127.0.0.1:8787/
```

4. Ajusta el ancho y alto según el espacio que quieras utilizar para mostrar los acordes.
5. Coloca la fuente en la posición deseada de tu escena.

## 5. Orden correcto para cada transmisión

Cada vez que quieras utilizar el sistema:

1. Ejecutar `node server.js`.
2. Abrir el visualizador local.
3. Abrir Rubato.
4. Recargar Rubato con `Ctrl + R`.
5. Pulsar **Listen**.
6. Comenzar a tocar la guitarra.

## 6. Notas importantes

- No cerrar la ventana de PowerShell mientras se utiliza el sistema.
- No cerrar el visualizador local.
- La extensión de Edge debe permanecer habilitada.
- Las digitaciones verificadas se guardan en `overlay/app.js`; no se cargan imágenes desde `C:\acordes`.
- Si Rubato envía un acorde sin digitación registrada, el visualizador lo indica en pantalla.
- Si Rubato no detecta acordes, comprobar que el botón **Listen** esté activo.
- Si se reinicia el servidor, volver a cargar el visualizador si fuera necesario.

**Dirección del proyecto:** `C:\canto-como-david-live-chords`

**Biblioteca de acordes:** `C:\acordes`