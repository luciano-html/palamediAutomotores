# Guía de Transición: De Demo Comercial a Producción Real — Palamedi Automotores

Este documento detalla qué decisiones se tomaron para la **demostración comercial en vivo** frente a **Palamedi Automotores** (`@palamediautomotores`, Av. Luján 3822, Santo Tomé, Santa Fe) y qué cambios técnicos corresponden al pasar a la **versión productiva real**.

---

## 1. Resumen comparativo (Demo vs. Producción)

| Módulo | Comportamiento actual en la Demo | Arquitectura obligatoria en Producción |
| :--- | :--- | :--- |
| **Acceso al Panel de Gestión** | Abierto en 1 clic (`Panel Gestión` / `#admin`) sin usuario ni contraseña para probar altas y cambios de estado sin fricción durante la demostración. | Ruta `/admin` protegida por autenticación real (correo + contraseña con **Supabase Auth**), sesiones JWT y bloqueo ante intentos fallidos. |
| **Base de Datos de Vehículos** | Persistencia local en el navegador (`localStorage` bajo `palamedi_vehicles_v1`) con botón `"Restaurar stock original de Instagram"`. | Base de datos **PostgreSQL** en la nube (**Supabase**) sincronizada en tiempo real para todos los visitantes y dispositivos. |
| **Seguridad de Escritura** | Validación de formulario en cliente. | **Row-Level Security (RLS)** y validación en servidor: lectura pública (`SELECT`) para el catálogo; `INSERT`, `UPDATE` y `DELETE` restringidos a usuarios autenticados. |
| **Carga de Fotografías** | Compresión instantánea en cliente (`<canvas>` JPEG) guardada localmente para demostrar la subida desde el celular en menos de 1 minuto. | Subida directa al bucket público **Supabase Storage** (`vehicle-photos`) o **Cloudflare R2** con optimización automática WebP/AVIF. |
| **Número de WhatsApp** | Precargado con el WhatsApp real de Palamedi (`342 612-7827`) y editable en vivo desde `#admin`. | Almacenado en tabla de configuración del negocio en base de datos, editable únicamente bajo sesión autenticada. |
| **Fotografías del Stock Inicial** | Fotografías reales limpias extraídas de las publicaciones oficiales de `@palamediautomotores`, servidas desde `public/vehicles/`. | Migración de las fotografías iniciales y nuevas cargas al bucket CDN en la nube. |

---

## 2. Esquema PostgreSQL sugerido para Producción

```sql
create table public.vehicles (
  id uuid primary key default gen_random_uuid(),
  brand text not null,
  model text not null,
  version text not null,
  category text not null check (category in ('Auto', 'SUV', 'Pick-up')),
  year smallint not null check (year between 1980 and 2035),
  km integer not null check (km >= 0),
  price_mode text not null default 'consultar' check (price_mode in ('consultar', 'monto', 'anticipo')),
  currency text not null default 'ARS' check (currency in ('USD', 'ARS')),
  price_amount bigint,
  price_note text,
  status text not null default 'disponible' check (status in ('disponible', 'reservado', 'vendido')),
  featured_rank smallint,
  transmission text not null default 'Manual',
  fuel text not null default 'Nafta',
  color text not null default '',
  description text not null default '',
  highlights text[] not null default '{}',
  images text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.vehicles enable row level security;

create policy "Lectura pública de vehículos"
  on public.vehicles for select
  using (true);

create policy "Gestión exclusiva administradores"
  on public.vehicles for all
  to authenticated
  using (true)
  with check (true);
```

---

## 3. Dominio e integración comercial

1. Registrar `palamediautomotores.com.ar` en **NIC Argentina** a nombre de la agencia (CUIT del titular).
2. Apuntar DNS hacia **Vercel** o **Cloudflare Pages** con SSL automático.
3. Reemplazar el enlace actual `wa.link/yquxr5` en la biografía de `@palamediautomotores` por la web propia y vincularla a su ficha de **Google Business Profile** en Av. Luján 3822, Santo Tomé.
