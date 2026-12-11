# Ficha de salida: Juego de integración TI

Fecha: 2026-12-11

## Identificación

- Caso en ServiClic: pendiente
- Iniciativa en Atlas: no aplica todavía
- Ruta: Build (prototipo para un evento interno)
- Modo: pendiente de confirmar (desarrollador del área de Tecnología o citizen developer)
- Dueño del proceso: área de Tecnología (persona pendiente)
- Dueño de la aplicación: pendiente
- Custodio: pendiente
- Revisor asignado según la política: pendiente

## Datos

- Fuentes que consume: ninguna fuente corporativa. Usa solo su propia base en Supabase.
- Clasificación más alta que toca: Público. Las preguntas son genéricas.
- ¿Incluye datos personales?: mínimo. Guarda el nombre o apodo que cada jugador escribe, sin correo, documento ni cuenta. Se borra solo a los 2 días. No se escaló a Cumplimiento.
- ¿Escribe en algún sistema fuente?: no.
- Datos de prueba: sintéticos.

## Uso de IA

- En el desarrollo: Claude generó todo el código, los textos y el SQL. La revisión línea por línea está pendiente.
- Dentro de la aplicación: ninguno.
- ¿Ejecuta acciones autónomas?: no.

## Verificación contra GUARDRAILS

| Regla o riesgo | Estado | Evidencia |
| --- | --- | --- |
| 3 · SSO | incumple | No tiene inicio de sesión: los jugadores entran con un código de 4 dígitos. Para un evento puntual se puede mitigar con la protección de despliegue de Vercel o retirándolo después del evento. |
| 4 · Secretos fuera del código | cumple | La URL y la llave se leen de variables de entorno (`api/config.js`). La llave es la pública (anon/publishable). No se usa service_role. |
| 5 · Datos mínimos | cumple | Solo guarda nombre o apodo, respuestas y puntajes, y los borra a los 2 días (`juego_crear`). |
| 6 · Nombres de tablas y campos | parcial | Tablas y campos en minúsculas, con comentarios y llaves. El proyecto de Supabase no sigue el patrón `apl_*_dev/_prod`, y no hay ambientes separados. |
| 6 · Sin `SELECT *`, con LIMIT y parametrizado | cumple | Todas las consultas nombran columnas y usan `limit`. Las funciones SQL usan parámetros. |
| 6 / A01 · Control de acceso | cumple | RLS activo. Hay permisos de solo lectura por columna. Las escrituras pasan solo por funciones con token secreto, guardado en tablas sin acceso público (probado localmente). |
| 6 / A04 · Lógica del juego | parcial | El tiempo de respuesta y los puntos se calculan en el servidor. Las respuestas correctas están en `app.js`, que es público: alguien técnico podría verlas. Es aceptable para un juego interno. |
| 8 · HTTPS y HSTS | cumple | Vercel sirve por HTTPS y redirige HTTP. HSTS de 1 año en `vercel.json`. |
| 8 · CSP | parcial | Sin `unsafe-inline`, `unsafe-eval`, `data:` ni comodines, y con `default-src` y `frame-ancestors`. Falta `report-to` porque no hay un endpoint de reportes. |
| 8 · nosniff, X-Frame-Options, X-XSS-Protection, Referrer-Policy | cumple | En `vercel.json`. |
| 8 · Cookies y CSRF | no aplica | No usa cookies ni sesiones. |
| A03 · Inyección y XSS | cumple | Los nombres de los jugadores se escapan antes de mostrarse (`esc`). El SQL es parametrizado y se limpian los caracteres de control. |
| 9 · Pruebas | parcial | Se hizo una prueba de punta a punta local (Postgres 16 + navegador con 3 jugadores): unirse, responder, puntaje por rapidez, revelado automático y podio. No hay pruebas unitarias automatizadas. |
| 7 · WAF Cloudflare | no aplica | No es un sitio crítico ni una API expuesta. |

## Excepciones pendientes de aprobación

- SSO (GUARDRAILS 3) para un juego de un solo evento, sin datos corporativos. Registrada el 2026-12-11 y pendiente de aprobación por el Gerente de Seguridad de la Información.
- `report-to` en la CSP (GUARDRAILS 8). Registrada el 2026-12-11 y pendiente.

## Pendientes antes de producción

- [ ] Validación de seguridad del código generado con IA (Ingeniero de Seguridad TI)
- [ ] Control de cambios en ServiClic
- [ ] Quality gate y escaneo del pipeline
- [ ] Retirar el despliegue y borrar las tablas después del evento (ver el final de `supabase.sql`)

> Esta ficha prepara la revisión de Seguridad y el pipeline; no los reemplaza.
