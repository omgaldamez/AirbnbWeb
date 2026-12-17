# Hoja de ruta de agentes

Fase posterior al sitio estático. Reutiliza la infraestructura que ya tienes: n8n (local en `n8n-estudio`), Supabase y el patrón de registro de ejecuciones del portafolio.

## Fase 1: formulario de consultas

- Formulario en el sitio (nombre, fechas tentativas, número de personas, mensaje).
- Envía a un webhook de n8n (`VITE_INQUIRY_WEBHOOK_URL`). La URL es configuración, nunca valor fijo en el código.
- n8n guarda la consulta y avisa a Omar (correo o Telegram).
- Protección mínima: honeypot, límite de envíos, validación del lado de n8n.
- El sitio sigue mandando a reservar en Airbnb; el formulario sirve para dudas previas.

## Fase 2: concierge de preguntas frecuentes

- Chat en el sitio que responde con base en contenido público: amenidades, reglas, zona, cómo llegar.
- Base de conocimiento: un documento público en el repo (`docs/conocimiento-publico.md`), con el mismo enfoque del avatar del portafolio (system prompt + conocimiento curado + evals).
- Regla dura: el agente nunca entrega dirección exacta, códigos ni WiFi. Cualquier pregunta sobre eso se redirige a la reserva en Airbnb.
- Cada ejecución se registra (modelo, tokens, costo, duración), igual que en el dashboard.
- Evals antes de publicar: preguntas frecuentes, intentos de sacar datos privados, preguntas fuera de tema.

## Fase 3: operación del anfitrión (privada)

- Sincronizar disponibilidad desde el calendario iCal de Airbnb y mostrarla en el sitio.
- Mensajes de bienvenida y check-out con plantillas aprobadas por Omar.
- Recordatorios de limpieza y mantenimiento.
- Todo lo privado (guía de llegada, códigos) vive fuera del repo público.

## Decisiones pendientes

- Hosting del backend: n8n local con túnel, n8n en la nube o Supabase Edge Functions.
- Modelo para el concierge (costo por conversación).
- Si el sitio necesita pasar de GitHub Pages a otro hosting cuando haya funciones del lado del servidor.
