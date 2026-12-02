async function generarVoz(verso) {
  const respuesta = await fetch(process.env.VOZ_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.VOZ_API_KEY}`,
    },
    body: JSON.stringify({
      model: process.env.VOZ_MODELO,
      input: verso,
      voice: process.env.VOZ_NOMBRE,
      response_format: 'wav',
    }),
    signal: AbortSignal.timeout(60000),
  });

  if (!respuesta.ok) {
    const error = new Error('Error HTTP');
    error.status = respuesta.status;
    throw error;
  }

  const bytes = Buffer.from(await respuesta.arrayBuffer());

  if (bytes.length === 0 || bytes.toString('ascii', 0, 4) !== 'RIFF') {
    throw new Error('El servicio de voz no devolvió un audio WAV válido.');
  }

  return bytes;
}

module.exports = { generarVoz };
