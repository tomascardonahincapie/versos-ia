# versos-ia

Programa de consola que recibe una situación, un mundo y 3 sentimientos, los guarda en un JSON, pide a un modelo de lenguaje un verso literario y lo convierte en audio.

## Configuración

1. `npm install`
2. Copiar `.env.example` a `.env`
3. Pegar tu clave de Groq en `TEXTO_API_KEY` y `VOZ_API_KEY` (es la misma clave)

## Uso

```
npm start -- "Una tormenta eléctrica amenaza la ciudad flotante" "Aerópolis, un archipiélago de islas que flotan sobre las nubes" nostalgia miedo esperanza
```

Si repites el mismo comando, no se llama a ninguna API.

## Estructura

```
versos-ia/
├── src/
│   ├── index.js
│   ├── mundo.js
│   ├── verso.js
│   └── voz.js
├── data/
├── versos/
├── audios/
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Servicios

- Texto: [Groq](https://console.groq.com/docs/overview) con el modelo `openai/gpt-oss-20b`
- Voz: [Groq Orpheus V1 English](https://console.groq.com/docs/text-to-speech/orpheus) con la voz `hannah` (el verso sale en inglés)

## Experimento con npm publish --dry-run

Con `.gitignore` se publican 6 archivos: `.env.example`, `package.json` y los 4 de `src/`.

Con el `.gitignore` renombrado a `.gitignore.off` se publican 8 archivos y aparece `.env`. Es peligroso porque el `.env` contiene las claves reales y quedarían públicas en npm para cualquiera que descargue el paquete.

## Preguntas de reflexión

1. El id se calcula sin la fecha porque la fecha cambia en cada ejecución. Si la incluyera, el mismo mundo tendría un id distinto cada vez y nunca reutilizaría los archivos ya generados, gastando cuota.
2. El idioma del verso debe coincidir con el de la voz porque el modelo de voz solo sabe pronunciar su idioma. Un verso en español con Orpheus inglés suena con acento extraño o ininteligible. No hice la prueba de escuchar un verso en español con la voz en inglés.
3. Una respuesta JSON de texto se lee con `respuesta.json()` y son caracteres. El audio son bytes que se leen con `arrayBuffer()`. Base64 es una forma de escribir bytes usando solo letras y números, para poder enviarlos dentro de un texto o JSON.
4. Si guardo el audio con `utf-8`, los bytes se tratan como texto y se alteran los que no son caracteres válidos, así que el archivo se daña y no se reproduce.
5. Consumen cuota el paso 2 (texto) y el paso 3 (voz). Se evita con `fs.existsSync`: si el `.txt` o el `.wav` ya existen, no se llama a la API.
6. Lo más difícil fue pedir algo simple que además cumpliera la rúbrica: yo pedí código sin comentarios y la rúbrica pide comentarios numerados. Lo que hubo que corregir fue el servidor simulado de las pruebas, que se colgaba, y se arregló con timeout.
