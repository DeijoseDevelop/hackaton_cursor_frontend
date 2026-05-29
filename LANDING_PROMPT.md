# Prompt Creativo: Landing Page Épica para Cartagena Joven

> **Contexto:** MVP para Hackathon AI. Queremos una landing page que no solo informe, sino que **venda la emoción** del proyecto. Debe ser tan atractiva que un juez, inversor o usuario joven diga "WOW" en los primeros 3 segundos.

---

## 1. Visión General

Crear una **Single-Page Landing** de alto impacto visual que funcione como la entrada al MVP de *Cartagena Joven*. Debe sentirse como el sitio de una startup de Web3 o una app Gen Z de cultura (ej. referencias visuales: Linear, Vercel, Raycast, o las landings de NFT más limpias), pero adaptado a la estética **Dark Neon** del design system.

**Feel general:** Futurista, cartagenera, vibrante, accesible, poderosa.

---

## 2. Estructura de la Página (Secciones)

### Sección A: Hero Inmersivo ("The Neon Aurora")
**Objetivo:** Captar la atención inmediatamente.

- **Fondo:** No es un fondo plano. Es un sistema de **"Aurora Borealis Neón"**: 3-4 blobs grandes (cian, magenta, púrpura) con `blur-[120px]` que flotan lentamente con la animación `float` ya definida en el design system. Deben estar detrás de todo, fijos (`fixed inset-0`).
- **Texto Principal (H1):**
  - "Tu futuro brilla en Cartagena" o "Cartagena Joven: Tu Puerta al Futuro".
  - Estilo: `font-headline`, `extrabold`, `text-[2.5rem]` mobile / `text-[4rem]` desktop.
  - **Efecto especial:** El texto debe tener un **gradiente animado** (`background-clip: text` + `background-size: 200%` + animación de `background-position` infinita) que se deslice entre cian, púrpura y magenta. Debe sentirse "vivo".
  - Alternativamente, un **efecto de glow pulsante** (`neon-text-cyan`) que se intensifique al cargar.
- **Subtítulo:** Texto claro y potente. "Encuentra empleos, becas, convocatorias y espacios para participar — todo desde tu celular."
  - Animación: `opacity: 0 -> 1`, `y: 20 -> 0`, delay 0.2s.
- **CTAs:**
  - **Primario:** "Explorar Oportunidades" (botón `Neon Button` del design system: gradiente cian→púrpura, `shadow-glow-cyan`, `rounded-2xl`).
  - **Secundario:** "Ver en el Mapa" (botón glass outline con borde cian/20 y texto cian).
  - Animación: Botones entran con `scale: 0.9 -> 1`, delay 0.4s.
- **Elemento Visual Flotante:** A la derecha del hero (en desktop), o debajo (en mobile), una **tarjeta glass flotante** que simule una oportunidad destacada (ej. "Voluntariado en Getsemaní"). Esta tarjeta debe tener la animación `float` y `gradient-border` para mostrar inmediatamente el valor del producto.

### Sección B: Infinite Marquee de Categorías ("The Hype Strip")
**Objetivo:** Transmitir dinamismo y variedad al instante.

- Una fila horizontal de **pills/badges** que se desplazan infinitamente (marquee) de derecha a izquierda, sin pausa.
- Cada pill representa una categoría con su color neón:
  - 💼 Empleo (cyan)
  - 🎓 Formación (púrpura)
  - 📢 Participación (magenta)
  - 🏆 Convocatorias (amarillo)
  - Y repeticiones para llenar el ancho.
- Estilo: Pills con fondo `neón/10`, borde `neón/20`, texto `neón`, iconos Lucide.
- **Técnica:** Usar dos contenedores duplicados y animación CSS `translateX(-50%)` en loop infinito. `gap: 1rem`.
- Opcional: Al hacer hover, el marquee se ralentiza (`animation-play-state: paused`).

### Sección C: Características / Value Props ("The Spotlight Grid")
**Objetivo:** Explicar el valor en 4 puntos claros.

- Layout: Grid de 2x2 en tablet, 1 columna en mobile, 4 columnas en desktop.
- Cada tarjeta es una **Glass Card** (`bg-base-card`, `backdrop-blur`, `rounded-2xl`).
- **Novedad Clave — Efecto Spotlight:**
  - Cada tarjeta tiene un **efecto de luz radial** que sigue al cursor del mouse. Esto se logra con un `div` absoluto dentro de la tarjeta que recibe `left` y `top` del `onMouseMove`, con un `radial-gradient(circle at ...)` suave en blanco/alta opacidad (ej. `rgba(255,255,255,0.06)`) mezclado sobre el fondo oscuro. Esto crea una sensación de "tacto" e interactividad premium.
- Contenido de cada tarjeta:
  1. **Encuentra Empleo** (Icono `Briefcase`, color cyan): "Conecta con vacantes locales y nacionales sin intermediarios."
  2. **Fórmate Gratis** (Icono `GraduationCap`, color purple): "Cursos, becas y talleres para potenciar tu talento."
  3. **Participa** (Icono `Users`, color magenta): "Consejos juveniles, voluntariados y espacios de liderazgo."
  4. **Postúlate Ya** (Icono `Megaphone`, color yellow): "Convocatorias abiertas con recordatorios de cierre."
- Animación de entrada: `whileInView`, stagger 0.1s, `y: 30 -> 0`.

### Sección D: Demo Viva — El Feed Real ("The Proof")
**Objetivo:** Demostrar que no es solo marketing, hay producto real.

- Un contenedor que simule un teléfono o simplemente un área de la app con bordes redondeados y sombra profunda.
- Dentro, mostrar las **6 primeras oportunidades mock** del feed actual (`OportunidadCard`) en un grid de 1 columna (mobile) o 2-3 (desktop).
- **Truco visual:** El contenedor tiene un borde `gradient-border` permanente (no solo en hover) y un pequeño header que diga "Encontrado para ti en Cartagena".
- Animación de entrada: El contenedor escala desde `0.95` a `1` con `opacity` al entrar en viewport.

### Sección E: Estadísticas de Impacto ("The Numbers")
**Objetivo:** Datos duros que generen confianza.

- Layout: Fila de 4 stats centradas.
- Cada stat: Un número grande (`text-4xl`, `font-extrabold`, gradiente cian→púrpura) + label (`text-sm`, `text-muted`).
- **Números:**
  - `12+` Oportunidades Activas
  - `4` Categorías
  - `9` Barrios Conectados
  - `1` Ciudad (Cartagena)
- **Animación:** Los números deben "contarse" desde 0 hasta su valor final cuando entran en viewport (usar `useEffect` + `setInterval` o `useInView` de framer-motion).

### Sección F: Testimonios ("Las Voces Jóvenes")
**Objetivo:** Humanizar la app.

- Layout: 3 tarjetas en fila (desktop), 1 en mobile.
- Cada tarjeta: Foto de avatar (placeholder con iniciales y fondo gradiente), nombre ficticio de un joven de Cartagena, barrio, y una frase corta.
  - Ej: "Encontré mi primer empleo como diseñador gracias a Cartagena Joven." — Laura M., Getsemaní.
- Estilo: Glass cards, borde sutil, comillas decorativas en neón.
- Animación: Stagger reveal al hacer scroll.

### Sección G: CTA Final ("The Final Glow")
**Objetivo:** Empujar a la acción.

- Background: Un gradiente sutil que vaya de `base` a `base-light` o un blob de neón púrpura/magenta flotando detrás.
- Texto: "¿Listo para construir tu futuro?" (H2, `gradient-text`).
- Sub: "No dejes que las oportunidades pasen. Empieza hoy."
- Botón: El botón más grande de la página, con gradiente cian→púrpura, `shadow-glow-cyan`, y un icono `ArrowRight` que rebote sutilmente (`animate-bounce` o framer `y: [0, 4, 0]`).

### Sección H: Footer Minimalista
- Links: Inicio, Mapa, Perfil, Admin.
- Texto: "Hecho con pasión en Cartagena para el Hackathon AI 2025."
- Color: `text-muted`, `text-xs`, centrado, `py-10`.

---

## 3. Especificaciones de Animación y Micro-interacciones

| Elemento | Animación | Librería/Técnica |
|----------|-----------|------------------|
| Hero Title | Entrada fade-up + gradiente animado infinito | Framer Motion + CSS `@keyframes gradient-shift` |
| Hero Card Flotante | `float` 4s loop | CSS animation |
| Marquee | `translateX(-50%)` 20s linear infinite | CSS animation |
| Spotlight en Cards | `onMouseMove` actualiza posición de `radial-gradient` | React state + CSS inline styles |
| Feed Demo | `scale: 0.95 -> 1`, `opacity: 0 -> 1` | Framer Motion `whileInView` |
| Stats | Conteo numérico 0 -> N | `useEffect` + `requestAnimationFrame` |
| Testimonios | Stagger `y: 20 -> 0`, `opacity: 0 -> 1` | Framer Motion `whileInView` |
| Botones | `whileTap={{ scale: 0.96 }}`, glow hover | Framer Motion + Tailwind |
| Gradient Border Hover | Opacity 0 -> 1 en pseudo-elemento `::before` | CSS (ya implementado en `globals.css`) |
| Aurora Background | Blobs flotando con `float` y blur | CSS position fixed + animation |

---

## 4. Copywriting y Tonos de Voz

- **Voz:** Directo, energético, inclusivo, joven pero no infantil.
- **Evitar:** Texto corporativo excesivo, lenguaje burocrático.
- **Usar:** "Tú", "Tu", "Ahora", "Descubre", "Conecta", "Brilla".
- **CTAs:** Verbos de acción fuertes. No "Enviar", sino "Explorar Ahora", "Ver Oportunidades", "Unirme".

---

## 5. Responsive y Performance

- **Mobile First:** El hero debe ocupar `100vh` o casi todo en mobile. La tarjeta flotante del hero puede ir debajo del texto en mobile.
- **Marquee:** Debe ser suave en mobile. Reducir `gap` si es necesario.
- **Spotlight:** Deshabilitar o simplificar en dispositivos táctiles (usar `@media (hover: hover)` o un fallback estático) para no gastar batería.
- **Imágenes:** No usar imágenes reales pesadas. Usar SVGs, Lucide icons, y gradientes.
- **Lazy load:** La sección de Demo/Feed ya está optimizada con los datos mock locales.

---

## 6. Criterios de Éxito (Checklist)

- [ ] Al cargar la página, el usuario ve inmediatamente colores neón brillando sobre oscuridad.
- [ ] El texto principal del hero tiene movimiento (gradiente o glow).
- [ ] Hay al menos un elemento que reacciona al movimiento del mouse (spotlight).
- [ ] Las transiciones entre secciones al hacer scroll son fluidas y animadas.
- [ ] El feed de oportunidades está integrado como "prueba de producto", no como una lista aburrida.
- [ ] La página se siente "premium" y no como un template genérico.
- [ ] Funciona perfecto en mobile (donde la mayoría de los usuarios jóvenes entrarán).

---

*Este prompt está diseñado para ser entregado a un agente de código o a un desarrollador frontend con el objetivo de obtener una landing de nivel portfolio/hackathon ganador.*
