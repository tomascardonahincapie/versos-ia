# PROMPT.md


## C. Prompt inicial completo

Pegué en el chat el enunciado completo del Taller 3 "versos-ia" (situación, resultado esperado, requisitos, reglas, guía de servicios, Partes 1 a 8, entregables y rúbrica), sin ninguna instrucción adicional.



## E. Cambios sobre lo primero que se planteó

1. Se dejó el código sin comentarios y lo más básico posible, por preferencia mía, aunque la rúbrica (criterio 4) da puntos por comentarios numerados.
2. Se eligió Groq + Groq en lugar de Cloudflare, para evitar el Account ID y el token extra, aunque el verso queda en inglés.
3. La IA añadió por su cuenta: quitar símbolos como * # " [ ] del verso antes de enviarlo a la voz, enviar reasoning_effort "low" al modelo, y no sobrescribir el JSON si ya existe para conservar creadoEn.

## F. Línea de código que no entendía

`verso.lastIndexOf('\n', 200)`: busca hacia atrás el último salto de línea que esté en la posición 200 o antes. Si lo encuentra, el verso se corta ahí y queda con líneas completas; si devuelve -1 (no hay ninguno), se corta con slice(0, 200).

## G. Un error y cómo lo resolví

Al probar el programa con un servidor simulado, el comando se quedó colgado y la herramienta lo detuvo por pasar de 300 segundos: el servidor simulado quedaba corriendo en segundo plano. Lo resolví ejecutando todo en un script con `timeout`, y funcionó. Además, al probar sin internet, el programa mostró "No se pudo conectar. Revisa tu internet o la URL.", que es el comportamiento esperado.
