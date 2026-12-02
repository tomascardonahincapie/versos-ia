const fs = require('fs');
const path = require('path');
const { crearMundo, guardarMundo, leerMundo } = require('./mundo');
const { escribirVerso } = require('./verso');
const { generarVoz } = require('./voz');

function explicarError(error) {
  if (error.name === 'TimeoutError') return 'El servicio tardó demasiado en responder.';
  if (error instanceof TypeError) return 'No se pudo conectar. Revisa tu internet o la URL.';
  if (error.code === 'ENOENT') return 'No se encontró el archivo .env. Copia .env.example a .env y pon tus claves.';
  if (error.status === 401 || error.status === 403) return 'La API key no es válida. Revisa tu archivo .env.';
  if (error.status === 402 || error.status === 429) return 'Superaste el límite gratuito. Espera un momento e intenta de nuevo.';
  if (error.status === 404 || error.status === 410) return 'El modelo o la URL no existen. Revisa tu configuración.';
  if (error.status === 400) return 'El servicio rechazó la petición. Revisa el modelo, la voz o que el verso no supere los 200 caracteres. Si menciona términos del modelo, acéptalos en la consola de Groq.';
  if (error.status) return `El servicio respondió con el error ${error.status}.`;
  return error.message;
}

async function main() {
  try {
    process.loadEnvFile(path.join(__dirname, '..', '.env'));

    const nuevo = crearMundo(process.argv.slice(2));
    const rutaJson = guardarMundo(nuevo);
    console.log(`Paso 1: mundo guardado en data/mundo_${nuevo.id}.json`);

    const mundo = leerMundo(rutaJson);

    const carpetaVersos = path.join(__dirname, '..', 'versos');
    const rutaVerso = path.join(carpetaVersos, `mundo_${mundo.id}.txt`);
    fs.mkdirSync(carpetaVersos, { recursive: true });
    let verso;
    if (fs.existsSync(rutaVerso)) {
      verso = fs.readFileSync(rutaVerso, 'utf-8');
      console.log('Paso 2: el verso ya existía, no se llamó al modelo de texto.');
    } else {
      verso = await escribirVerso(mundo);
      fs.writeFileSync(rutaVerso, verso, 'utf-8');
      console.log(`Paso 2: verso guardado en versos/mundo_${mundo.id}.txt`);
    }

    const carpetaAudios = path.join(__dirname, '..', 'audios');
    const rutaAudio = path.join(carpetaAudios, `mundo_${mundo.id}.wav`);
    fs.mkdirSync(carpetaAudios, { recursive: true });
    if (fs.existsSync(rutaAudio)) {
      console.log('Paso 3: el audio ya existía, no se llamó al modelo de voz.');
    } else {
      const textoVerso = fs.readFileSync(rutaVerso, 'utf-8');
      const bytes = await generarVoz(textoVerso);
      fs.writeFileSync(rutaAudio, bytes);
      console.log(`Paso 3: audio guardado en audios/mundo_${mundo.id}.wav`);
    }

    console.log('Listo. Escucha la carpeta audios/');
  } catch (error) {
    console.error(explicarError(error));
    process.exitCode = 1;
  }
}

main();
