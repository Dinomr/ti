# Juego de integración TI

Juego por rondas para la sesión virtual del área de Tecnología:

- **Ronda 1 · Emoji Tech** (22 preguntas): adivinar una app o un concepto básico de TI a partir de emojis.
- **Ronda 2 · Traductor de TI a humano** (13 preguntas): qué quiere decir de verdad una frase típica de TI.

Tiene dos modos:

- **En vivo** (recomendado): cada persona entra desde su celular a `/jugar.html`, escribe el código y su nombre, y responde. El servidor calcula los puntos: 500 por acierto y hasta 500 más por rapidez. La pregunta se revela sola al acabar el tiempo o cuando todos respondieron.
- **Por equipos** (respaldo sin conexión): el presentador suma los puntos con los botones + y −, o con las teclas 1 a 6.

## Puesta en marcha (unos 10 minutos)

1. **Supabase:** abre *SQL Editor*, pega todo `supabase.sql` y ejecútalo. Copia la *Project URL* y la *anon key* (o *publishable key*) de *Project Settings → API*. Nunca uses la *service_role* ni la *secret key*.
2. **vercel.json:** cambia `TU-PROYECTO` por el identificador de tu proyecto de Supabase (la parte antes de `.supabase.co`).
3. **Vercel:** crea el proyecto con esta carpeta (arrastrándola en vercel.com/new, o con `vercel --prod`). En *Settings → Environment Variables*, agrega:
   - `SUPABASE_URL` = `https://TU-PROYECTO.supabase.co`
   - `SUPABASE_ANON_KEY` = la anon o publishable key

   Luego vuelve a desplegar para que tomen efecto.
4. **Prueba:** abre la página principal y crea una partida. Desde tu celular, entra a `/jugar.html` con el código.

## Durante la sesión

- Comparte la pantalla de la página principal y pulsa **Crear partida**. Aparecen el código y la dirección para entrar.
- Cuando estén todos, pulsa **Empezar juego**. Cada pregunta abre sola con su temporizador.
- Usa **Siguiente** para avanzar. Al final de la ronda 1 pasa a la ronda 2, y al final aparece el podio.
- El botón **Resultados** muestra la tabla sin terminar la partida.
- Atajos: `Espacio` revela, `→` y `←` navegan, `P` da la pista, `T` controla el temporizador y `F` activa la pantalla completa.

## Archivos

| Archivo | Para qué |
| --- | --- |
| `index.html`, `app.js` | Pantalla del presentador y banco de preguntas |
| `jugar.html`, `jugar.js` | Pantalla del jugador (celular) |
| `comun.js`, `styles.css` | Conexión a Supabase y estilos con los colores corporativos |
| `music.js` | Música de fondo y efectos, generados en el navegador (sin archivos de audio) |
| `api/config.js` | Entrega la URL y la llave pública desde las variables de entorno |
| `supabase.sql` | Tablas, permisos (RLS) y funciones del juego |
| `vercel.json` | Encabezados de seguridad (CSP, HSTS, etc.) |

## Uso de IA

Claude (Anthropic) generó todo el código, los textos y el script SQL. Una persona debe revisarlo antes de pasarlo a producción.
Ver `FICHA_SALIDA.md`.
