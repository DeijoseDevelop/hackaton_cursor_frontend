# Cartagena Joven - MVP Demo

Demo frontend-only del proyecto Cartagena Joven para hackathon AI. Todo es mock — no hay backend ni APIs reales.

## Stack

- Next.js 14.2.28 (App Router)
- Tailwind CSS
- Framer Motion
- Google Maps JavaScript API (`@react-google-maps/api`)
- Lucide React

## Diseño

Diseño **dark neon** juvenil e innovador, pensado para Gen Z e impacto visual en hackathon:

| Token | Color |
|-------|-------|
| **Background** | `#0A0A0F` |
| **Surface** | `#161622` / `#1E1E2E` |
| **Magenta** | `#FF2D78` |
| **Cyan** | `#00F0FF` |
| **Purple** | `#A855F7` |
| **Yellow** | `#FACC15` |
| **Teal** | `#2DD4BF` |
| **Text** | `#FFFFFF` / `#A5A5B8` |

- **Tipografías**: Poppins (headlines bold) + Inter (body)
- **Estética**: Glassmorphism real, gradient borders con glow, blobs de colores neón difuminados, animaciones de entrada escalonadas.

## Instalación

```bash
bun install
```

## Configuración

El archivo `.env.local` ya contiene la API key de Google Maps:

```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSyAOV_YW0C6tMmjJpy7gK3XAqJ5kf90YXBI
```

> Asegúrate de habilitar la **Maps JavaScript API** en tu proyecto de Google Cloud Console.

## Desarrollo

```bash
bun run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Build estático

```bash
bun run build
```

Genera la carpeta `out/` con archivos estáticos listos para servir.

## Flujo de demo

1. **Landing** (`/`) — Hero con gradient text, stats animados, search pill con neon glow, feed de tarjetas con gradient border hover y barra de progreso de días restantes.
2. **Mapa** (`/map`) — Google Maps en tema oscuro personalizado, marcadores neón por categoría, filtro glass flotante, botón "Locate Me" con pulso neón.
3. **Detalle** (`/oportunidad/:id`) — Vista completa con glow de fondo, meta cards animadas, countdown urgente si quedan pocos días, botón "Me interesa" con gradiente cian→púrpura, compartir por WhatsApp.
4. **Perfil** (`/perfil`) — Anillo de progreso SVG animado con gradiente, chips de intereses que rebotan al seleccionar, recomendaciones simuladas.
5. **Admin Extract** (`/admin/extract`) — Overlay de escaneo AI con anillo rotatorio y sparkle icon, resultados con stagger reveal, botón publicar con glow.

## Navegación

Dock flotante tipo **pill glassmorphism** en la parte inferior (mobile) o barra superior en desktop, con glow animado en el ítem activo.

## Datos mock

12 oportunidades reales de Cartagena con coordenadas por barrio. Al publicar desde el admin, se añaden a la lista en tiempo real.
