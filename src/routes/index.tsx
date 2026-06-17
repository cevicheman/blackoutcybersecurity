import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BlackOut — Ciberseguridad Ofensiva y Defensiva" },
      {
        name: "description",
        content:
          "Pentesting, red team y SOC 24/7. Antes de que te ataquen ellos, te atacamos nosotros.",
      },
      { property: "og:title", content: "BlackOut — Ciberseguridad Ofensiva y Defensiva" },
      {
        property: "og:description",
        content:
          "Validamos tu seguridad con ataques controlados reales. Defensa 24/7 + ofensiva ética.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-ink font-sans text-bone antialiased selection:bg-acid selection:text-ink">
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Problem />
        <Services />
        <Process />
        <Testimonials />
        <Pricing />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

/* ---------------- NAV ---------------- */
function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline/60 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2 font-mono text-sm font-bold tracking-tight">
          <span className="inline-block size-2 animate-pulse-dot rounded-full bg-acid shadow-acid" />
          <span>
            BLACK<span className="text-acid">OUT</span>_
          </span>
        </a>
        <nav className="hidden items-center gap-8 font-mono text-xs uppercase tracking-widest text-ash md:flex">
          <a href="#services" className="transition hover:text-bone">Servicios</a>
          <a href="#process" className="transition hover:text-bone">Proceso</a>
          <a href="#testimonials" className="transition hover:text-bone">Clientes</a>
          <a href="#pricing" className="transition hover:text-bone">Precios</a>
        </nav>
        <a
          href="#contact"
          className="group inline-flex items-center gap-2 rounded-sm border border-acid/60 bg-acid/10 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-acid transition hover:bg-acid hover:text-ink"
        >
          Auditoría gratis
          <span aria-hidden className="transition group-hover:translate-x-0.5">→</span>
        </a>
      </div>
    </header>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-hairline/60">
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="pointer-events-none absolute inset-0 bg-scanlines opacity-50" />
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[640px] -translate-x-1/2 rounded-full bg-acid/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-24 md:py-32 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div className="animate-fadeup">
          <div className="inline-flex items-center gap-2 rounded-full border border-acid/40 bg-acid/5 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-acid">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-acid" />
            STATUS: ONLINE · 24/7 SOC
          </div>
          <h1 className="mt-6 font-mono text-4xl font-bold leading-[1.05] tracking-tight text-bone sm:text-5xl md:text-6xl lg:text-7xl">
            Antes de que te ataquen <span className="text-acid text-glow-acid">ellos</span>,
            <br />
            te atacamos <span className="text-acid text-glow-acid">nosotros</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ash">
            BlackOut es una unidad de ciberseguridad ofensiva y defensiva. Simulamos ataques
            reales sobre tu infraestructura y blindamos lo que encontramos, antes de que un
            atacante real lo haga por ti.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-sm bg-acid px-6 py-3 font-mono text-sm font-bold uppercase tracking-widest text-ink shadow-acid transition hover:bg-acid/90"
            >
              Solicitar auditoría
              <span aria-hidden className="transition group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-sm border border-hairline bg-panel/60 px-6 py-3 font-mono text-sm font-semibold uppercase tracking-widest text-bone transition hover:border-acid/50 hover:text-acid"
            >
              Ver servicios
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6 font-mono text-[11px] uppercase tracking-widest text-ash">
            <span>ISO 27001</span>
            <span className="size-1 rounded-full bg-ash/50" />
            <span>OSCP / OSCE</span>
            <span className="size-1 rounded-full bg-ash/50" />
            <span>CREST</span>
          </div>
        </div>

        <Terminal />
      </div>
    </section>
  );
}

function Terminal() {
  const lines = [
    { t: "$ blackout --target acme.corp --mode redteam", c: "text-bone" },
    { t: "[*] recon: 14 subdominios identificados", c: "text-ash" },
    { t: "[*] scan: 3 puertos críticos expuestos", c: "text-ash" },
    { t: "[!] vuln: CVE-2024-3094 en api.acme.corp", c: "text-alert" },
    { t: "[+] exploit: shell obtenida en 00:04:12", c: "text-acid" },
    { t: "[+] persistence: bypass MFA confirmado", c: "text-acid" },
    { t: "[*] report: enviado al CISO con remediación", c: "text-ash" },
  ];
  return (
    <div className="relative animate-fadeup">
      <div className="absolute -inset-4 rounded-xl bg-acid/5 blur-2xl" />
      <div className="relative overflow-hidden rounded-lg border border-hairline bg-panel/90 shadow-2xl">
        <div className="flex items-center justify-between border-b border-hairline px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-alert/80" />
            <span className="size-2.5 rounded-full bg-bone/30" />
            <span className="size-2.5 rounded-full bg-acid/80" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-ash">
            ~/blackout/ops/redteam-acme
          </span>
          <span className="font-mono text-[10px] text-acid">● LIVE</span>
        </div>
        <div className="relative h-[340px] overflow-hidden p-5 font-mono text-[13px] leading-relaxed">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-acid/10 to-transparent" />
          {lines.map((l, i) => (
            <div
              key={i}
              className={`${l.c} animate-fadeup`}
              style={{ animationDelay: `${i * 220}ms` }}
            >
              {l.t}
            </div>
          ))}
          <div className="mt-2 flex items-center gap-1 text-bone">
            <span>$</span>
            <span className="inline-block h-4 w-2 animate-blink bg-acid" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- STATS ---------------- */
function Stats() {
  const items = [
    { k: "500+", v: "Pentests ejecutados" },
    { k: "0", v: "Brechas en clientes activos" },
    { k: "24/7", v: "SOC monitoreando" },
    { k: "< 15min", v: "Tiempo de respuesta" },
  ];
  return (
    <section className="border-b border-hairline/60 bg-panel/40">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-hairline/60 px-6 md:grid-cols-4 md:divide-x">
        {items.map((i) => (
          <div key={i.v} className="px-4 py-8 text-center md:py-10">
            <div className="font-mono text-3xl font-bold text-acid md:text-4xl">{i.k}</div>
            <div className="mt-1 font-mono text-[11px] uppercase tracking-widest text-ash">
              {i.v}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- PROBLEM ---------------- */
function Problem() {
  return (
    <section className="relative border-b border-hairline/60">
      <div className="mx-auto max-w-5xl px-6 py-24 md:py-32">
        <SectionLabel num="0x00" label="El problema" />
        <h2 className="mt-4 font-mono text-3xl font-bold leading-tight tracking-tight md:text-5xl">
          Compraste antivirus, firewall y un curso de phishing.
          <br />
          <span className="text-ash">Nunca probaste si realmente aguantan.</span>
        </h2>
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ash">
          El 80% de las empresas medianas descubre sus vulnerabilidades cuando ya es tarde:
          después de un incidente. La seguridad teórica no detiene ataques reales. BlackOut
          existe para validar — atacando — que tu defensa funciona, y para repararla cuando
          no lo hace.
        </p>
      </div>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
function Services() {
  const defense = [
    "SOC gestionado 24/7/365",
    "EDR / XDR e inteligencia de amenazas",
    "Respuesta a incidentes y forense digital",
    "Hardening de infraestructura y cloud",
  ];
  const offense = [
    "Pentesting web, mobile y API",
    "Red Team y simulación adversaria",
    "Ingeniería social y phishing dirigido",
    "Simulación de ransomware controlada",
  ];
  return (
    <section id="services" className="relative border-b border-hairline/60 bg-panel/30">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <SectionLabel num="0x01" label="Servicios" />
        <h2 className="mt-4 max-w-2xl font-mono text-3xl font-bold leading-tight tracking-tight md:text-5xl">
          Dos lados de la misma moneda.
        </h2>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <ServiceCard
            tag="DEFENSE"
            accent="acid"
            title="Blindamos lo que tienes."
            desc="Monitoreo, detección y respuesta. Cubrimos tu perímetro mientras tu equipo duerme."
            items={defense}
          />
          <ServiceCard
            tag="OFFENSE"
            accent="alert"
            title="Atacamos antes que ellos."
            desc="Simulamos atacantes reales con TTPs actuales para encontrar lo que un escáner no ve."
            items={offense}
          />
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  tag,
  accent,
  title,
  desc,
  items,
}: {
  tag: string;
  accent: "acid" | "alert";
  title: string;
  desc: string;
  items: string[];
}) {
  const accentText = accent === "acid" ? "text-acid" : "text-alert";
  const accentBorder = accent === "acid" ? "border-acid/40" : "border-alert/40";
  const accentBg = accent === "acid" ? "bg-acid/10" : "bg-alert/10";
  const accentShadow = accent === "acid" ? "hover:shadow-acid" : "hover:shadow-alert";
  return (
    <div
      className={`group relative overflow-hidden rounded-lg border border-hairline bg-ink p-8 transition ${accentShadow}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
      <div className="relative">
        <span
          className={`inline-flex items-center gap-2 rounded-sm border ${accentBorder} ${accentBg} px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest ${accentText}`}
        >
          <span className={`size-1.5 rounded-full ${accent === "acid" ? "bg-acid" : "bg-alert"}`} />
          {tag}
        </span>
        <h3 className="mt-6 font-mono text-2xl font-bold leading-snug tracking-tight md:text-3xl">
          {title}
        </h3>
        <p className="mt-3 text-ash">{desc}</p>
        <ul className="mt-8 space-y-3 font-mono text-sm">
          {items.map((it) => (
            <li key={it} className="flex items-start gap-3 border-t border-hairline/60 pt-3">
              <span className={`mt-1 ${accentText}`}>›</span>
              <span className="text-bone">{it}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------- PROCESS ---------------- */
function Process() {
  const steps = [
    { n: "0x01", t: "RECON", d: "Mapeamos tu superficie de ataque: dominios, APIs, empleados, cloud." },
    { n: "0x02", t: "ATTACK", d: "Ejecutamos operaciones ofensivas controladas con TTPs reales del adversario." },
    { n: "0x03", t: "REPORT", d: "Informe ejecutivo + técnico, con evidencia, impacto y prioridad." },
    { n: "0x04", t: "FIX", d: "Acompañamos la remediación y re-validamos hasta cerrar el riesgo." },
  ];
  return (
    <section id="process" className="relative border-b border-hairline/60">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <SectionLabel num="0x02" label="Cómo trabajamos" />
        <h2 className="mt-4 max-w-2xl font-mono text-3xl font-bold leading-tight tracking-tight md:text-5xl">
          Cuatro fases. Cero relleno.
        </h2>
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className="group relative rounded-lg border border-hairline bg-panel/60 p-6 transition hover:border-acid/40"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-xs text-acid">{s.n}</span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-ash">
                  step {i + 1}/4
                </span>
              </div>
              <h3 className="mt-4 font-mono text-xl font-bold tracking-tight text-bone">
                {s.t}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ash">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- TESTIMONIALS ---------------- */
function Testimonials() {
  const items = [
    {
      q: "En 72 horas BlackOut encontró una ruta de privilegio que tres auditorías previas pasaron por alto. Cambió cómo entendemos riesgo.",
      a: "Mariana Vidal",
      r: "CISO · FinTech LATAM",
    },
    {
      q: "El red team fue brutal y honesto. El informe nos sirvió de roadmap de seguridad para todo el año fiscal.",
      a: "Diego Restrepo",
      r: "CTO · SaaS B2B",
    },
    {
      q: "Su SOC detectó un movimiento lateral a las 03:14 AM. Para las 03:29 estábamos contenidos. Eso es por lo que pagamos.",
      a: "Andrea Kohn",
      r: "Head of IT · Retail",
    },
  ];
  return (
    <section id="testimonials" className="relative border-b border-hairline/60 bg-panel/30">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <SectionLabel num="0x03" label="Clientes" />
        <h2 className="mt-4 max-w-2xl font-mono text-3xl font-bold leading-tight tracking-tight md:text-5xl">
          Lo que dicen los que ya fueron atacados — por nosotros.
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((t) => (
            <figure
              key={t.a}
              className="flex h-full flex-col justify-between rounded-lg border border-hairline bg-ink p-7"
            >
              <blockquote className="text-base leading-relaxed text-bone">
                <span className="mr-1 font-mono text-acid">“</span>
                {t.q}
                <span className="ml-1 font-mono text-acid">”</span>
              </blockquote>
              <figcaption className="mt-8 border-t border-hairline/60 pt-5">
                <div className="font-mono text-sm font-semibold text-bone">{t.a}</div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-ash">
                  {t.r}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PRICING ---------------- */
function Pricing() {
  const plans = [
    {
      name: "RECON",
      price: "$2.4k",
      cadence: "/ proyecto",
      desc: "Auditoría externa puntual + informe priorizado.",
      features: [
        "Escaneo de superficie externa",
        "Pentest web de 1 aplicación",
        "Informe ejecutivo + técnico",
        "Sesión de remediación 1h",
      ],
      cta: "Empezar",
      featured: false,
    },
    {
      name: "BREACH",
      price: "$9.8k",
      cadence: "/ trimestre",
      desc: "Red team continuo + monitoreo defensivo coordinado.",
      features: [
        "Pentest web, API y mobile",
        "Campañas de phishing dirigidas",
        "SOC business-hours",
        "Re-test ilimitado en el trimestre",
      ],
      cta: "Reservar slot",
      featured: true,
    },
    {
      name: "BLACKOUT",
      price: "Custom",
      cadence: "anual",
      desc: "Operación full-stack: red team + SOC 24/7 + respuesta a incidentes.",
      features: [
        "Red Team adversary emulation",
        "SOC 24/7/365",
        "IR retainer con SLA 15 min",
        "CISO virtual asignado",
      ],
      cta: "Hablar con ventas",
      featured: false,
    },
  ];
  return (
    <section id="pricing" className="relative border-b border-hairline/60">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <SectionLabel num="0x04" label="Precios" />
        <h2 className="mt-4 max-w-2xl font-mono text-3xl font-bold leading-tight tracking-tight md:text-5xl">
          Tres niveles de exposición.
        </h2>
        <p className="mt-4 max-w-2xl text-ash">
          Todos los planes incluyen acceso al portal seguro, comunicación cifrada y NDA mutuo.
        </p>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={[
                "relative flex flex-col rounded-lg border bg-panel/60 p-8 transition",
                p.featured
                  ? "border-acid/60 bg-ink shadow-acid"
                  : "border-hairline hover:border-acid/30",
              ].join(" ")}
            >
              {p.featured && (
                <div className="absolute -top-3 left-8 inline-flex items-center gap-2 rounded-sm border border-acid bg-ink px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-acid">
                  <span className="size-1.5 animate-pulse-dot rounded-full bg-acid" />
                  más elegido
                </div>
              )}
              <div className="font-mono text-xs uppercase tracking-widest text-ash">
                {p.name}
              </div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-mono text-4xl font-bold text-bone">{p.price}</span>
                <span className="font-mono text-sm text-ash">{p.cadence}</span>
              </div>
              <p className="mt-3 text-sm text-ash">{p.desc}</p>

              <ul className="mt-8 flex-1 space-y-3 font-mono text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="mt-1 text-acid">✓</span>
                    <span className="text-bone">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={[
                  "mt-8 inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest transition",
                  p.featured
                    ? "bg-acid text-ink hover:bg-acid/90"
                    : "border border-hairline bg-ink text-bone hover:border-acid/50 hover:text-acid",
                ].join(" ")}
              >
                {p.cta} →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FINAL CTA ---------------- */
function FinalCta() {
  return (
    <section id="contact" className="relative overflow-hidden border-b border-hairline/60">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="pointer-events-none absolute inset-0 bg-scanlines opacity-40" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 size-[600px] -translate-x-1/2 rounded-full bg-acid/10 blur-[120px]" />
      <div className="relative mx-auto max-w-4xl px-6 py-28 text-center md:py-36">
        <div className="inline-flex items-center gap-2 rounded-full border border-alert/40 bg-alert/5 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-alert">
          <span className="size-1.5 animate-pulse-dot rounded-full bg-alert" />
          THREAT LEVEL: ELEVATED
        </div>
        <h2 className="mt-6 font-mono text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          ¿Listo para ser <span className="text-acid text-glow-acid">atacado</span>?
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-ash">
          Solicita una auditoría externa gratuita. Te mostramos en 7 días lo que un atacante
          vería de tu empresa hoy mismo.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="mailto:ops@blackout.sec"
            className="group inline-flex items-center gap-2 rounded-sm bg-acid px-6 py-3 font-mono text-sm font-bold uppercase tracking-widest text-ink shadow-acid transition hover:bg-acid/90"
          >
            ops@blackout.sec
            <span aria-hidden className="transition group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 rounded-sm border border-hairline bg-panel/60 px-6 py-3 font-mono text-sm font-semibold uppercase tracking-widest text-bone transition hover:border-acid/50 hover:text-acid"
          >
            Ver planes
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 font-mono text-sm font-bold">
          <span className="size-2 animate-pulse-dot rounded-full bg-acid" />
          BLACK<span className="text-acid">OUT</span>_
        </div>
        <div className="font-mono text-[11px] uppercase tracking-widest text-ash">
          © {new Date().getFullYear()} BlackOut Security · Operations in 12 countries · PGP
          0xBL4CK0UT
        </div>
        <div className="flex gap-5 font-mono text-[11px] uppercase tracking-widest text-ash">
          <a className="hover:text-bone" href="#">Privacidad</a>
          <a className="hover:text-bone" href="#">Responsible Disclosure</a>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- shared ---------------- */
function SectionLabel({ num, label }: { num: string; label: string }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-acid">
      <span>{num}</span>
      <span className="h-px w-10 bg-acid/40" />
      <span className="text-ash">{label}</span>
    </div>
  );
}
