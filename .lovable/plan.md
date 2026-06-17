
# BlackOut — Landing Page de Ciberseguridad

## Definición del problema

**Cliente:** BlackOut, empresa de ciberseguridad que ofrece dos líneas de servicio:
1. **Defensiva** — protección de infraestructura, monitoreo, respuesta a incidentes.
2. **Ofensiva (ataques controlados)** — pentesting, red teaming, simulación de ataques reales para detectar vulnerabilidades antes que un atacante real.

**Problema a resolver:** Las empresas (pymes y medianas) no saben qué tan expuestas están realmente. Compran antivirus o firewalls, pero nunca prueban si su defensa aguanta un ataque real. Cuando ocurre una brecha, la descubren tarde y el daño ya está hecho. BlackOut resuelve esto combinando defensa 24/7 con ataques controlados que validan la seguridad real, no la teórica.

**Mensaje principal de la landing:** "Antes de que te ataquen ellos, te atacamos nosotros."

## Plantilla / Enfoque

Sitio generado con **HTML + TailwindCSS puro**, sin frameworks JS adicionales ni librerías extra. Cumple el requisito de la consigna (Tailwind únicamente). El diseño se genera a medida inspirado en estética de empresas como Hack The Box, Offensive Security y Linear, pero adaptado a la identidad BlackOut.

## Dirección visual

Estilo **Oscuro & Premium / Terminal Hacker Profesional**:
- Fondo negro profundo `#0a0a0a` con paneles `#111111` / `#161616`.
- Acento principal verde terminal `#00ff88` (estilo CRT) + acento secundario rojo alerta `#ff3355` para CTAs ofensivos.
- Texto principal blanco hueso `#e5e5e5`, secundario gris `#8b8b8b`.
- Tipografía: **JetBrains Mono** para títulos cortos, badges y elementos tipo código; **Inter** para cuerpo y párrafos largos.
- Detalles: bordes finos con glow verde sutil, líneas tipo grid de fondo, efecto "scanline" muy suave en el hero, badges tipo `> STATUS: ONLINE`, números con prefijos hex (`0x01`, `0x02`).

## Estructura de la página (single-page)

```text
┌──────────────────────────────────────────────┐
│ NAV: BlackOut logo · Servicios · Precios     │
│      · Testimonios · [Solicitar auditoría]   │
├──────────────────────────────────────────────┤
│ HERO                                         │
│  > BLACKOUT_                                 │
│  Antes de que te ataquen ellos,              │
│  te atacamos nosotros.                       │
│  [Auditoría gratis]  [Ver servicios]         │
│  Mock terminal animado (CSS) a la derecha    │
├──────────────────────────────────────────────┤
│ STATS bar: 500+ pentests · 0 brechas · 24/7  │
├──────────────────────────────────────────────┤
│ SERVICIOS (Features) — grid 2 columnas       │
│  [DEFENSA]            [OFENSIVA]             │
│  · SOC 24/7           · Pentesting web/app   │
│  · EDR/XDR            · Red Team             │
│  · Respuesta incid.   · Ing. social          │
│  · Hardening          · Simulación ransom.   │
├──────────────────────────────────────────────┤
│ CÓMO TRABAJAMOS — 4 pasos numerados          │
│  0x01 Recon  0x02 Attack  0x03 Report  0x04 Fix│
├──────────────────────────────────────────────┤
│ TESTIMONIOS — 3 cards de CISOs/CTOs          │
├──────────────────────────────────────────────┤
│ PRICING — 3 planes                           │
│  RECON ($)  · BREACH ($$)  · BLACKOUT ($$$)  │
├──────────────────────────────────────────────┤
│ CTA final: "¿Listo para ser atacado?"        │
├──────────────────────────────────────────────┤
│ FOOTER                                       │
└──────────────────────────────────────────────┘
```

## Detalles técnicos

- Se mantiene el stack del proyecto (TanStack Start + Tailwind v4) pero **sin agregar dependencias nuevas**. Todo el styling es Tailwind, todas las "animaciones" son CSS puro (keyframes en `src/styles.css`: cursor blink, scanline, fade-in, glow).
- Fuentes: `JetBrains Mono` + `Inter` cargadas vía `<link>` en `src/routes/__root.tsx` (regla Tailwind v4) y registradas en `@theme` de `src/styles.css` como `--font-mono` y `--font-sans`.
- Tokens de color (verde terminal, rojo alerta, negros) definidos en `@theme` de `src/styles.css` para usarse como `bg-ink`, `text-acid`, `border-alert`, etc. — sin colores hardcoded en componentes.
- Toda la landing vive en `src/routes/index.tsx` reemplazando el placeholder, con secciones internas como subcomponentes en el mismo archivo o en `src/components/blackout/`.
- SEO en `head()`: title "BlackOut — Ciberseguridad Ofensiva y Defensiva", meta description, OG tags.

## Entregables (según consigna)

1. **Definición del problema** → incluida arriba, se entregará también como bloque visible en la propia landing (sección "Por qué BlackOut").
2. **Enlace a la plantilla / origen del diseño** → diseño generado por IA con TailwindCSS puro (cumple la opción "plantilla generada por IAG" de la consigna). La URL pública del sitio se entregará tras publicar el proyecto.
