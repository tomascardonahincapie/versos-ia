const fs = require('fs');
const path = require('path');
const hash = require('object-hash');

const USO = 'Uso: npm start -- "<situación>" "<mundo>" <sentimiento1> <sentimiento2> <sentimiento3>\nEjemplo: npm start -- "Una tormenta amenaza la ciudad" "Aerópolis, islas sobre las nubes" nostalgia miedo esperanza';

function crearMundo(args) {
  if (args.length !== 5) {
    throw new Error(`Deben llegar exactamente 5 argumentos y llegaron ${args.length}. Recuerda las comillas.\n${USO}`);
  }
  const limpios = args.map((a) => a.trim());
  if (limpios.some((a) => a === '')) {
    throw new Error(`Ningún argumento puede estar vacío.\n${USO}`);
  }
  const [situacion, mundo, ...sentimientos] = limpios;
  const distintos = new Set(sentimientos.map((s) => s.toLowerCase()));
  if (distintos.size !== 3) {
    throw new Error(`Los 3 sentimientos deben ser distintos.\n${USO}`);
  }
  const id = hash({ situacion, mundo, sentimientos }).slice(0, 8);
  return { id, situacion, mundo, sentimientos, creadoEn: new Date().toISOString() };
}

function guardarMundo(mundo) {
  const carpeta = path.join(__dirname, '..', 'data');
  fs.mkdirSync(carpeta, { recursive: true });
  const ruta = path.join(carpeta, `mundo_${mundo.id}.json`);
  if (!fs.existsSync(ruta)) {
    fs.writeFileSync(ruta, JSON.stringify(mundo, null, 2), 'utf-8');
  }
  return ruta;
}

function leerMundo(ruta) {
  return JSON.parse(fs.readFileSync(ruta, 'utf-8'));
}

module.exports = { crearMundo, guardarMundo, leerMundo };
