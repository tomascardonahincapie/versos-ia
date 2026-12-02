async function escribirVerso(mundo) {
  const sistema = `Eres un poeta. Escribe un solo verso literario de 2 a 4 líneas en ${process.env.VERSO_IDIOMA}. Máximo 180 caracteres en total, contando espacios y saltos de línea. Evoca la situación y el mundo con imágenes y metáforas, y sugiere los 3 sentimientos con imágenes, sin nombrarlos como una lista. Responde solo con el verso: sin título, sin markdown, sin comillas, sin corchetes, sin emojis y sin notas.`;

  const respuesta = await fetch(process.env.TEXTO_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.TEXTO_API_KEY}`,
    },
    body: JSON.stringify({
      model: process.env.TEXTO_MODELO,
      reasoning_effort: 'low',
      messages: [
        { role: 'system', content: sistema },
        { role: 'user', content: JSON.stringify(mundo) },
      ],
    }),
    signal: AbortSignal.timeout(30000),
  });

  if (!respuesta.ok) {
    const error = new Error('Error HTTP');
    error.status = respuesta.status;
    throw error;
  }

  const datos = await respuesta.json();
  let verso = datos.choices?.[0]?.message?.content ?? '';
  verso = verso.replace(/[*#"\[\]_`]/g, '').trim();

  if (verso === '') {
    throw new Error('El modelo de texto devolvió una respuesta vacía. Intenta de nuevo.');
  }

  if (verso.length > 200) {
    const corte = verso.lastIndexOf('\n', 200);
    verso = corte > 0 ? verso.slice(0, corte) : verso.slice(0, 200);
    console.log('Aviso: el verso superaba los 200 caracteres y fue recortado.');
  }

  return verso;
}

module.exports = { escribirVerso };
