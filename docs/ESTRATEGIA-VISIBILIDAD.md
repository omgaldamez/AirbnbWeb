# Estrategia de visibilidad: Casa de Angélica

Última actualización: 2026-12-16

## Objetivo

Que Casa de Angélica aparezca cuando alguien busca hospedaje en Huatulco y La Crucecita, y que cada visita termine en una reserva. El canal principal es Airbnb. Booking y otras plataformas se suman después. Home Exchange se mantiene, con prioridad para rentar.

## Datos base

- Nombre público: Casa de Angélica.
- Zona pública: La Crucecita, Huatulco, Oaxaca. Nunca la dirección exacta.
- 4 habitaciones independientes con la misma configuración: baño propio, entrada separada, terraza, aire acondicionado y dos camas individuales que se unen en king. Alberca compartida de 12 x 3 m con jets e iluminación nocturna, palapa, jardín y cocina común. Grupo de hasta 8 personas reservando las 4.
- Anfitriona: Angélica (Superhost). Coanfitrión: Roberto.
- Calificaciones en Airbnb: 4.96 (56), 4.96 (94), 4.93 (61), 4.97 (69). Revisar estas cifras antes de publicarlas.
- Habitación 1: https://www.airbnb.mx/rooms/46625675
- Habitación 2: https://www.airbnb.mx/rooms/46772860
- Habitación 3: https://www.airbnb.mx/rooms/46856882
- Habitación 4: https://www.airbnb.mx/rooms/46927938

## Roles

- Angélica administra las cuentas (Google, Airbnb, Booking) y responde a los huéspedes.
- Omar lleva la parte técnica: sitio, SEO, datos estructurados, sincronización de calendarios.
- Las cuentas se crean a nombre de Angélica. Omar entra como administrador o colaborador.

## Orden de trabajo

### Fase 1. Landing page (en curso)

1. Elegir la dirección de UI (ver `docs/UI-REFERENCIAS.md`).
2. Reestructurar el contenido como una casa con 4 habitaciones: portada, tarjeta por habitación con enlace a su anuncio, sección para grupos, alberca y áreas comunes, zona, reglas y reseñas reales.
3. Cambiar el JSON-LD de `VacationRental` a `BedAndBreakfast` (o `LodgingBusiness`) con las 4 habitaciones.
4. Palabras clave objetivo: "Casa de Angélica Huatulco", "habitación con alberca La Crucecita", "hospedaje con desayuno Huatulco", "habitación para grupo Huatulco". La búsqueda "airbnb huatulco" se gana dentro de Airbnb, con el anuncio.
5. Publicar en GitHub Pages y dar de alta en Search Console.

### Fase 2. Perfil de Negocio en Google

1. Angélica crea el perfil como bed and breakfast en La Crucecita y lo verifica.
2. Sitio web del perfil: la landing.
3. Fotos, horarios de check-in y check-out, amenidades y respuestas a reseñas.
4. Pedir a huéspedes satisfechos una reseña en Google, además de la de Airbnb.

### Fase 3. Mejoras en Airbnb

1. Una foto de portada distinta por habitación.
2. Agregar "Huatulco" o "La Crucecita" a los títulos.
3. Aclarar las condiciones del desayuno para que el título y la descripción digan lo mismo.
4. Corregir la alberca: algunos anuncios la marcan como privada y la descripción dice que es de uso común.
5. Detectores de humo y monóxido de carbono aparecen como no disponibles. Instalarlos y marcarlos mejora la seguridad y la confianza del huésped.

### Fase 4. Booking.com y viajeros de negocio

1. Registrar la casa en Booking con las 4 habitaciones.
2. Sincronizar calendarios por iCal entre Airbnb, Booking y Home Exchange.
3. Concur: no tiene registro directo. Su inventario llega de GDS y agregadores como Booking, según cómo lo configure cada empresa. Para un cliente corporativo concreto, su administrador puede dar de alta la casa manualmente en su Concur Travel.
4. Agregar en la landing el enlace "También en Booking".

### Fase 5. Más adelante

- Channel manager si crecen los canales (necesario para Google Vacation Rentals).
- Agentes de `docs/AGENTES.md`: concierge de preguntas frecuentes y captura de consultas.

## Pendientes de Angélica u Omar

- Fotos originales en alta resolución de cada habitación, de la alberca, de la palapa y de la zona (sin placas ni números visibles).
- Confirmar las condiciones del desayuno.
- Reseñas reales elegidas para el sitio, con nombre de pila y fecha.
- Clip de 6 a 10 s de la alberca al atardecer con luces y jets (para el motion de la portada).
- Correo de contacto público (opcional, sin teléfono personal en el repo).
