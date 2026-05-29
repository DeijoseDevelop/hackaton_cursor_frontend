# Design System — Cartagena Joven

Sistema de diseño para el MVP del hackathon. Dark neon aesthetic orientado a jóvenes (Gen Z).

---

## 1. Filosofía

- **Dark first**: El fondo oscuro hace que los acentos neón brillen.
- **Juvenil**: Formas redondeadas, gradientes, glows, animaciones fluidas.
- **Mobile-first**: Diseñado para celular, pero escalable a desktop.
- **Impacto visual**: Cada elemento debe sentirse vivo — bordes luminosos, sombras de color, micro-interacciones.

---

## 2. Paleta de Colores

### 2.1 Backgrounds

| Token | Valor | Uso |
|-------|-------|-----|
| `base` | `#0A0A0F` | Fondo principal de toda la app |
| `base-light` | `#12121C` | Inputs, áreas ligeramente elevadas |
| `base-card` | `#161622` | Tarjetas, contenedores |
| `base-elevated` | `#1E1E2E` | Tarjetas hover, elementos destacados |
| `border` | `rgba(255,255,255,0.06)` | Bordes por defecto |
| `border-hover` | `rgba(255,255,255,0.12)` | Bordes hover |

### 2.2 Texto

| Token | Valor | Uso |
|-------|-------|-----|
| `text-primary` | `#FFFFFF` | Títulos, texto principal |
| `text-secondary` | `#A5A5B8` | Descripciones, subtítulos |
| `text-muted` | `#6E6E80` | Labels, placeholders, iconos inactivos |

### 2.3 Acentos Neón

| Token | Valor | Uso |
|-------|-------|-----|
| `neon-cyan` | `#00F0FF` | Primary CTA, links, iconos activos, anillos de progreso |
| `neon-magenta` | `#FF2D78` | Urgencia, alertas, participación |
| `neon-purple` | `#A855F7` | Formación, gradientes, acentos secundarios |
| `neon-yellow` | `#FACC15` | Convocatorias, badges especiales |
| `neon-teal` | `#2DD4BF` | Empleo, badges, acentos terciarios |

### 2.4 Opacidades por color

```
neón/10 → fondo sutil de badge
neón/20 → borde de badge, glow suave
neón/25 → sombras glow
neón/30 → glow intenso
neón/40 → borde de focus
```

---

## 3. Tipografía

### 3.1 Fuentes

| Token | Fuente | Uso | Pesos |
|-------|--------|-----|-------|
| `font-headline` | Poppins | Títulos, headings, stats | 400, 500, 600, 700, 800, 900 |
| `font-body` | Inter | Cuerpo, descripciones, inputs | 300, 400, 500, 600, 700 |
| `font-label` | Inter | Badges, etiquetas, pills | 400, 500, 600 |

### 3.2 Escalas Mobile

| Elemento | Tamaño | Peso | Uso |
|----------|--------|------|-----|
| Hero H1 | 2.5rem (40px) | 800 | Título principal del hero |
| H2 Sección | 1.125rem (18px) | 700 | Títulos de sección |
| Card Title | 1rem (16px) | 700 | Títulos de tarjetas |
| Body | 0.875rem (14px) | 400 | Descripciones |
| Caption | 0.75rem (12px) | 500 | Meta info |
| Label | 0.625rem–0.6875rem (10–11px) | 600 | Badges, pills, tags |

### 3.3 Escalas Desktop (≥768px)

| Elemento | Tamaño | Peso |
|----------|--------|------|
| Hero H1 | 3.5rem (56px) | 800 |
| H2 Sección | 1.5rem (24px) | 700 |
| Card Title | 1.125rem (18px) | 700 |
| Body | 1rem (16px) | 400 |

---

## 4. Layout

### 4.1 Breakpoints

| Nombre | Ancho | Uso principal |
|--------|-------|---------------|
| Mobile | < 768px | Layout single column, bottom nav dock |
| Tablet | 768px–1024px | Grid de 2 columnas para tarjetas |
| Desktop | ≥ 1024px | Grid de 3 columnas, sidebar layouts |

### 4.2 Contenedores

- **Mobile**: `max-w-md mx-auto` (448px de contenido), centrado con padding de 20px (px-5)
- **Desktop**: `max-w-6xl mx-auto` (1152px), grid layout aprovechando todo el ancho
- **Padding general**: `px-5` mobile, `px-8` desktop

### 4.3 Z-Index

| Valor | Elemento |
|-------|----------|
| z-10 | Overlays flotantes, filtros |
| z-30 | Headers sticky |
| z-40 | Modales, AI scanning overlay |
| z-50 | Bottom nav dock, toasts |

---

## 5. Componentes

### 5.1 Glass Card (Tarjeta base)

```
background: rgba(22, 22, 34, 0.65)
backdrop-filter: blur(20px) saturate(180%)
border: 1px solid rgba(255, 255, 255, 0.08)
border-radius: 1rem (rounded-2xl)
box-shadow: 0 8px 32px rgba(0,0,0,0.35)
```

### 5.2 Gradient Border Hover

```css
.gradient-border::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.5px;
  background: linear-gradient(135deg, #00F0FF, #A855F7, #FF2D78);
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.3s;
}
.gradient-border:hover::before {
  opacity: 1;
}
```

### 5.3 Neon Button (Primary CTA)

```
background: linear-gradient(135deg, #00F0FF, #A855F7)
color: #FFFFFF
border-radius: 1rem (rounded-2xl)
box-shadow: 0 0 20px rgba(0, 240, 255, 0.25)  [shadow-glow-cyan]
font-weight: 700
padding: 0.875rem 1.5rem
press-effect: scale(0.96) + brightness(1.1) on active
```

### 5.4 Pill Badge

```
background: rgba(0, 240, 255, 0.10)  [neón/10]
border: 1px solid rgba(0, 240, 255, 0.20)  [neón/20]
color: #00F0FF
border-radius: 9999px (rounded-full)
padding: 0.25rem 0.625rem  (px-2.5 py-1)
font-size: 0.6875rem (text-[11px])
font-weight: 700
```

### 5.5 Floating Dock (Bottom Nav Mobile)

```
background: rgba(22, 22, 34, 0.85)
backdrop-filter: blur(40px) saturate(200%)
border: 1px solid rgba(255, 255, 255, 0.10)
border-radius: 9999px (rounded-full)
padding: 0.5rem
box-shadow: 0 8px 32px rgba(0,0,0,0.35)
position: fixed bottom-5 left-1/2 -translate-x-1/2
```

### 5.6 Skeleton Loader

```
background: linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent)
background-size: 1000px 100%
animation: shimmer 2s linear infinite
border-radius: inherit
```

---

## 6. Sombras (Shadows)

| Token | Valor | Uso |
|-------|-------|-----|
| `shadow-card` | `0 8px 32px rgba(0,0,0,0.35)` | Tarjetas por defecto |
| `shadow-card-hover` | `0 16px 48px rgba(0,0,0,0.45)` | Tarjetas hover |
| `shadow-glow-cyan` | `0 0 20px rgba(0,240,255,0.25)` | Botones primary, focus states |
| `shadow-glow-magenta` | `0 0 20px rgba(255,45,120,0.25)` | Alertas, badges magenta |
| `shadow-glow-purple` | `0 0 20px rgba(168,85,247,0.25)` | Hover en botones primary |

---

## 7. Animaciones

### 7.1 Transiciones por defecto

```
transición suave: 0.3s ease
transición rápida (botones): 0.15s ease
transición lenta (cards): 0.5s ease
```

### 7.2 Keyframes

| Nombre | Descripción | Duración |
|--------|-------------|----------|
| `shimmer` | Fondo moviéndose horizontalmente | 2s loop |
| `float` | Elemento flotando arriba/abajo | 4s ease-in-out loop |
| `glowPulse` | Sombra pulsante cian | 2s ease-in-out loop |
| `spinSlow` | Rotación lenta | 8s linear loop |
| `bounceIn` | Entrada con rebote | 0.4s ease-out |

### 7.3 Framer Motion Patterns

- **Entrada cards**: `initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}` con stagger
- **Botón press**: `whileTap={{ scale: 0.96 }}`
- **Active nav item**: `layoutId="dockGlow"` para indicador móvil
- **Page transitions**: `AnimatePresence` + `initial={{ opacity: 0 }} animate={{ opacity: 1 }}`
- **Bottom sheet**: `drag` constraints (para futuras implementaciones)

---

## 8. Categorías de Oportunidades (Color System)

| Tipo | Color | Fondo Badge | Borde | Glow | Uso |
|------|-------|-------------|-------|------|-----|
| **Empleo** | `#00F0FF` (cyan) | `bg-neon-cyan/15` | `border-neon-cyan/30` | `shadow-glow-cyan` | Trabajos, vacantes |
| **Participación** | `#FF2D78` (magenta) | `bg-neon-magenta/15` | `border-neon-magenta/30` | `shadow-glow-magenta` | Comités, voluntariado |
| **Formación** | `#A855F7` (purple) | `bg-neon-purple/15` | `border-neon-purple/30` | `shadow-glow-purple` | Cursos, becas |
| **Convocatoria** | `#FACC15` (yellow) | `bg-neon-yellow/15` | `border-neon-yellow/30` | `shadow-glow-yellow` | Concursos, fondos |

---

## 9. Espaciado

| Token | Mobile | Desktop |
|-------|--------|---------|
| Section padding | py-6 (24px) | py-10 (40px) |
| Card padding | p-5 (20px) | p-6 (24px) |
| Gap entre cards | gap-4 (16px) | gap-5 (20px) |
| Hero padding | pt-14 pb-10 | pt-20 pb-16 |
| Container padding | px-5 (20px) | px-8 (32px) |

---

## 10. Iconografía

- **Librería**: Lucide React
- **Tamaño default**: 18px (buttons), 14px (badges), 20px (nav)
- **Stroke width**: 2 (default), 2.5 (active), 1.5 (muted)
- **Color**: hereda de texto o color del badge

---

## 11. Responsive Strategy

### Mobile (< 768px)
- Single column layout
- Floating dock navigation at bottom
- Cards full width
- Max content width: 448px centered
- Hero: single column, stats en row de 3

### Tablet (768px–1024px)
- Grid de 2 columnas para tarjetas
- Mapa: full screen
- Perfil: 2 columnas (info + matches)
- Bottom nav dock hidden, top nav visible

### Desktop (≥ 1024px)
- Grid de 3 columnas para tarjetas en feed
- Hero: mayor padding, stats más grandes
- Detalle: layout de 2 columnas (info principal + sidebar de contacto)
- Admin Extract: 2 columnas (input + preview lado a lado)
- Perfil: sidebar izquierdo con anillo de progreso + grid de 3 columnas para matches

---

## 12. Estados

### Empty State
```
- Icono en círculo con fondo neón/10 y borde neón/20
- Título: text-primary
- Subtítulo: text-muted
- Centered, py-16
```

### Loading State
```
- Shimmer animation en skeleton blocks
- Spinner con color neón-cyan
- Texto: "Cargando..." en text-muted
```

### Error State
```
- Icono en círculo con fondo neón-magenta/10
- Título: text-primary
- Descripción: text-secondary
- Código de error en mono text-muted
```

### Success/Toast
```
- glass-strong background
- Border white/[0.08]
- Icono CheckCircle2 en neón-cyan
- Texto blanco
- Fixed bottom-28
```

---

## 13. Map Styling

- Google Maps custom dark style con colores acorde al tema
- Marcadores SVG personalizados de 44px con color por categoría
- Info window: eliminada, usando card custom flotante
- Overlay de filtros: glass pill en la parte superior
- Botón locate: base-card + border neón-cyan/20 + glow-pulse animation

---

*Documento generado para el MVP de Cartagena Joven — Hackathon AI 2025*
