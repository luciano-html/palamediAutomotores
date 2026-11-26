# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Vite + React + TypeScript (heredado de la arquitectura base aprobada, con rutas relativas y deploy automático en GitHub Pages).

## Users

1. **Compradores de vehículos 0KM y usados seleccionados en Santo Tomé y Gran Santa Fe:** Llegan principalmente desde Instagram `@palamediautomotores` (donde hoy tocan `wa.link/yquxr5`) o buscando la agencia en Google. Necesitan ver rápido el stock real disponible en Av. Luján 3822 sin comentar *"Precio?"* uno por uno ni chocar con muros de login, filtrar por categoría (`Auto`, `SUV`, `Pick-up`), marca, año o kilometraje, recorrer fotos reales del salón y abrir WhatsApp con el vehículo exacto prearmado.
2. **Equipo comercial de Palamedi Automotores:** Más de 35 años de trayectoria en Santo Tomé con alta rotación semanal (vehículos 0KM, seminuevos en garantía y usados seleccionados). Necesitan publicar ingresos desde el celular en menos de un minuto, actualizar estados (`Disponible / Listo para transferir`, `Reservado`, `Vendido`) en un toque y ordenar las unidades `Destacadas` de portada.

## Product Purpose

Potenciar el enlace actual de la bio de `@palamediautomotores` (`wa.link/yquxr5`) convirtiéndolo en un catálogo web propio, veloz y filtrable que muestre la vidriera real de **Av. Luján 3822, Santo Tomé, Santa Fe** y derive consultas calificadas directo al WhatsApp **`342 612-7827`** (con respaldo de línea fija **`0342 474-5891`**), acompañado de un panel de gestión mobile-first.

## Positioning

A diferencia de un link directo vacío a WhatsApp (`wa.link`), donde el cliente tiene que preguntar qué autos hay y el vendedor responder precios y fotos manualmente, este catálogo propio mantiene el foco en el inventario real de Palamedi Automotores (0KM, seminuevos en garantía, usados seleccionados, canje, financiación y consignación) y dispara conversaciones de WhatsApp ya contextualizadas con la unidad elegida.

## Operating Context

- **Escena comercial real:** Concesionaria multimarca consolidada (+35 años en el rubro, >10.100 seguidores en Instagram) ubicada en **Av. Luján 3822, Santo Tomé, Santa Fe**, con fachada en carbón/antracita, columnas rojas y franjas diagonales naranja-rojo bermellón (`0 Km | Usados`).
- **Modo de demostración comercial:** El Panel de Gestión (`#admin`) permanece accesible sin login en esta demo con persistencia local (`palamedi_vehicles_v1`), acompañado de documentación técnica de pase a producción (`PRODUCCION.md`). *(Nota de proceso: producto y re-brand inferidos y ejecutados directamente bajo directiva explícita del usuario `"hacelo vos"` reutilizando el layout base aprobado).*

## Capabilities and Constraints

- **Catálogo público mobile-first:**
  - Vitrina protagonista + grilla de `Destacados de Salón` + `Catálogo Completo` con buscador y filtros por categoría (`Auto`, `SUV`, `Pick-up`), marca, año mínimo, kilometraje máximo y conmutador `Ocultar vendidos`.
  - Tarjetas con indicadores claros de estado (`Listo para transferir`, `Reservado`, `Vendido`), `AÑO`, `KM` y acceso a ficha modal con carrusel de fotos reales limpias y CTA directo a WhatsApp.
  - Mapa interactivo centrado en **Av. Luján 3822, Santo Tomé, Santa Fe**, horarios reales (`Lun a Vie 08:00 a 12:30 y 16:00 a 20:00 hs · Sáb 09:00 a 12:00 hs`), teléfono fijo (`0342 474-5891`), WhatsApp (`342 612-7827`) y enlace a `@palamediautomotores`.
- **Panel de Gestión (`#admin`):**
  - Alta y edición rápida con compresión de fotos desde el celular, cambio de estado en 1 clic, ordenamiento de `Destacados` y configuración en vivo del número de WhatsApp receptor.
- **Restricciones de veracidad:** Usar exclusivamente fotografías reales limpias extraídas de `@palamediautomotores` (sin imágenes generadas), respetar las descripciones reales de cada publicación y mantener `"Consultar"` en unidades sin precio publicado.

## Brand Commitments

- **Nombre:** **Palamedi Automotores** (`@palamediautomotores`).
- **Propuesta:** *"0KM y Usados Seleccionados · Con más de 35 años en el rubro · Canje, Financiación y Consignación."*
- **Identidad visual vinculante (reemplaza la paleta carmesí anterior manteniendo el layout):** Carbón/antracita oscuro (`#0d0f12`, `#15181e`, `#1e222a`), **naranja-rojo bermellón vibrante (`#e8431b` / `#ff5a2f`)** como acento principal de marca, blanco nítido (`#ffffff`) y logotipo geométrico ancho `PALAMEDI AUTOMOTORES`.

## Evidence on Hand

- Relevamiento directo de `https://www.instagram.com/palamediautomotores/` (bio, historias destacadas `0KM!!`, `Horarios`, `WhatsApp 📲`, `Nosotros 👥` y publicaciones de vehículos).
- Coordenadas verificadas en OpenStreetMap para Av. Nuestra Señora de Luján 3822, Santo Tomé (`-31.6817592, -60.7761155`).
- Fotografías reales limpias y descripciones extraídas de las publicaciones recientes de `@palamediautomotores` (almacenadas en `public/vehicles/`).

## Product Principles

1. **Del perfil de Instagram al WhatsApp con contexto:** Convertir el clic genérico de `wa.link` en una consulta específica por marca, modelo, año y kilómetros.
2. **Fidelidad inmediata a la fachada de Av. Luján 3822:** Respetar su combinación carbón/antracita y naranja-rojo bermellón junto a su tipografía ancha deportiva para que los titulares reconozcan su marca al abrir el enlace.
3. **Cero fricción operativa:** Cualquier ingreso nuevo o cambio a `Vendido` se resuelve en segundos desde el teléfono.
