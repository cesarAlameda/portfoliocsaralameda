"use client";
import { useEffect, useMemo, useRef, useState } from "react";

type Locale = "es" | "en";
const t = {
  es: {
    latest: "Lo último: integraciones a3ERP con IA aplicada", see: "Ver",
    heroTitleA: "Sistemas que", heroTitleB: "se conectan.",
    hero: "Soy César Alameda. Construyo backend e integraciones empresariales en Madrid: C#, .NET y a3ERP en el trabajo diario, con base en Java, Spring Boot y PostgreSQL.",
    viewProjects: "Ver proyectos", contact: "Contactar",
    count: "4 proyectos", countText: "entre integración ERP, APIs, reservas y un juego Android.",
    intro: "Me gusta que los sistemas se hablen sin fricción: datos que viajan, se registran y se pueden auditar cuando algo falla. Y aplicar IA donde ahorra trabajo repetitivo de verdad.",
    pillarsEyebrow: "De la necesidad al sistema", pillarsTitle: "Lo entiendo, lo conecto y lo dejo trazable",
    pillarsText: "Cada integración pasa por las mismas tres manos. Pruébalas: no son ilustraciones.",
    pillars: [
      ["Negocio que se entiende", "Arrastra los puntos: así se dibuja el flujo de datos antes de escribir una línea."],
      ["Código que se comprueba", "Si una sincronización no se puede verificar, no está terminada."],
      ["Datos que se auditan", "Cada dato que viaja deja rastro: qué, cuándo y si algo falló."],
    ],
    hard: "Lo difícil", madeWith: "Hecho con",
    projects: [
      { n: "01", kind: "Integración empresarial · 2024", status: "En empresa", title: "Herramienta de Integración ERP", desc: "a3ERP y los sistemas externos no se hablaban. Esta herramienta en C# y .NET sincroniza datos entre ellos mediante DLL y vistas SQL, con registro de cada movimiento.", chips: ["Sincronización bidireccional", "DLL personalizadas", "Vistas SQL", "Logging y monitoreo"], hardTitle: "Trazabilidad", hard: "Saber qué dato viajó, cuándo y si algo falló: la sincronización se diseña para poder auditarla, no solo para que funcione.", tech: ["C#", ".NET", "SQL", "a3ERP", "DLL"] },
      { n: "02", kind: "Backend · 2024", status: "Proyecto", title: "API REST con Spring Boot", desc: "API REST con Spring Boot, JPA y PostgreSQL para operaciones CRUD de datos empresariales, documentada con Swagger/OpenAPI.", chips: ["CRUD empresarial", "JPA / Hibernate", "HikariCP", "Swagger / OpenAPI"], hardTitle: "Persistencia sin sorpresas", hard: "Pool de conexiones, autenticación y pruebas unitarias y de integración para que la API se comporte igual en cada entorno.", tech: ["Java", "Spring Boot", "PostgreSQL", "JPA", "Hibernate", "REST"] },
      { n: "03", kind: "Aplicación web · 2024", status: "Proyecto", title: "Sistema de Reservas de Hotel", desc: "Aplicación web para gestionar habitaciones, disponibilidad, reservas y clientes, con panel de administración.", chips: ["Habitaciones y disponibilidad", "Reservas por fechas", "Panel de administración", "PostgreSQL relacional"], hardTitle: "Disponibilidad coherente", hard: "Que dos reservas no pisen la misma habitación en las mismas fechas: el modelo de datos manda.", tech: ["Java", "Spring Boot", "PostgreSQL", "HTML", "CSS", "JavaScript"] },
      { n: "04", kind: "Juego Android · 2024", status: "Personal", title: "DinoInvasion", desc: "Proyecto personal: videojuego arcade para móvil con Canvas de Android y personajes dinosaurio, con controles táctiles.", chips: ["Android Canvas", "Mecánicas arcade", "Controles táctiles", "Pensado para móvil"], hardTitle: "Dibujar cada fotograma", hard: "Sin motor gráfico: el bucle de juego, el renderizado y las colisiones se programan a mano sobre Canvas.", tech: ["Java", "Android", "Canvas"] },
    ],
    quote1: "“Automatizar lo repetitivo. Auditar lo importante.”",
    labEyebrow: "Todo lo que he construido", labTitle: "Laboratorio de piezas vivas",
    labText: "Experimentos interactivos adaptados a mi stack: ERP, APIs, SQL, datos y un dinosaurio. Todo funciona en tu navegador, sin cuentas ni rastreo.",
    quote2: "“El movimiento acompaña, nunca distrae. Y se apaga si lo pides.”",
    trajEyebrow: "Trayectoria", trajTitle: "Mi recorrido, paso a paso",
    trajText: "Mueve el cabezal para recorrer la línea de tiempo.",
    aboutEyebrow: "Sobre mí", aboutTitle: "Hola, soy César",
    about: "Desarrollador backend junior en Madrid. Mi trabajo actual está en C#, .NET e integraciones con a3ERP en Pool Informático (Grupo iUNiS), y aplico IA y automatización a procesos empresariales concretos. Antes pasé por Informática MAIS, en Talavera de la Reina, trabajando con Java y tecnologías backend.",
    about2: "Me importa entender el negocio antes de programar: conectar sistemas, sincronizar datos y adaptar el ERP a cómo trabaja cada empresa.",
    base: "Base", baseVal: "Madrid, España", work: "Trabajo", workVal: "Pool Informático · Grupo iUNiS",
    stats: [["4", "proyectos"], ["2", "idiomas (ES/EN)"], ["20", "tecnologías en mi stack"]],
    contactEyebrow: "Contacto", contactTitle: "Háblame si quieres.",
    contactText: "Si tienes un proyecto, una idea o simplemente quieres hablar de tecnología, mándame un mensaje. Respondo más rápido por email que por LinkedIn.",
    email: "Enviar correo", footer: "Hecho con Next.js, TypeScript y Tailwind CSS. Sin templates.",
    nav: ["Proyectos", "Laboratorio", "Trayectoria", "Sobre mí", "Contacto"],
    sync: "Sincronizar", syncDone: "Sincronización completa · 0 errores", run: "Ejecutar", jump: "Saltar", hash: "Calcular huella", speak: "Escuchar", shuffle: "Barajar",
  },
  en: {
    latest: "Latest: a3ERP integrations with applied AI", see: "View",
    heroTitleA: "Systems that", heroTitleB: "talk to each other.",
    hero: "I'm César Alameda. I build backend and enterprise integrations in Madrid: C#, .NET and a3ERP day to day, with a background in Java, Spring Boot and PostgreSQL.",
    viewProjects: "View projects", contact: "Contact me",
    count: "4 projects", countText: "across ERP integration, APIs, reservations and an Android game.",
    intro: "I like systems that talk without friction: data that travels, gets logged and can be audited when something fails. And AI applied where it truly saves repetitive work.",
    pillarsEyebrow: "From need to system", pillarsTitle: "I understand it, connect it and make it traceable",
    pillarsText: "Every integration passes through the same three hands. Try them: they are not illustrations.",
    pillars: [
      ["Business first", "Drag the points: this is how the data flow is drawn before writing a line."],
      ["Code that gets checked", "If a synchronisation cannot be verified, it is not finished."],
      ["Data that can be audited", "Every record that travels leaves a trail: what, when, and whether it failed."],
    ],
    hard: "The hard part", madeWith: "Built with",
    projects: [
      { n: "01", kind: "Enterprise integration · 2024", status: "At work", title: "ERP Integration Tool", desc: "a3ERP and external systems did not talk to each other. This C# and .NET tool synchronises data between them through DLLs and SQL views, logging every movement.", chips: ["Bidirectional sync", "Custom DLLs", "SQL views", "Logging & monitoring"], hardTitle: "Traceability", hard: "Knowing which data moved, when, and whether anything failed: sync designed to be audited, not just to work.", tech: ["C#", ".NET", "SQL", "a3ERP", "DLL"] },
      { n: "02", kind: "Backend · 2024", status: "Project", title: "Spring Boot REST API", desc: "REST API built with Spring Boot, JPA and PostgreSQL for enterprise data CRUD operations, documented with Swagger/OpenAPI.", chips: ["Enterprise CRUD", "JPA / Hibernate", "HikariCP", "Swagger / OpenAPI"], hardTitle: "Predictable persistence", hard: "Connection pooling, authentication and unit and integration tests so the API behaves the same in every environment.", tech: ["Java", "Spring Boot", "PostgreSQL", "JPA", "Hibernate", "REST"] },
      { n: "03", kind: "Web application · 2024", status: "Project", title: "Hotel Reservation System", desc: "Web application to manage rooms, availability, reservations and clients, with an admin panel.", chips: ["Rooms & availability", "Date-based bookings", "Admin panel", "Relational PostgreSQL"], hardTitle: "Consistent availability", hard: "Two bookings must never claim the same room on the same dates: the data model rules.", tech: ["Java", "Spring Boot", "PostgreSQL", "HTML", "CSS", "JavaScript"] },
      { n: "04", kind: "Android game · 2024", status: "Personal", title: "DinoInvasion", desc: "Personal project: arcade mobile game built with Android Canvas and dinosaur characters, with touch controls.", chips: ["Android Canvas", "Arcade mechanics", "Touch controls", "Built for mobile"], hardTitle: "Drawing every frame", hard: "No game engine: the game loop, rendering and collisions are hand-written on Canvas.", tech: ["Java", "Android", "Canvas"] },
    ],
    quote1: "“Automate the repetitive. Audit what matters.”",
    labEyebrow: "Everything I have built", labTitle: "A lab of living pieces",
    labText: "Interactive experiments adapted to my stack: ERP, APIs, SQL, data and one dinosaur. Everything runs in your browser, no accounts, no tracking.",
    quote2: "“Motion should accompany, never distract. And it turns off if you ask.”",
    trajEyebrow: "Experience", trajTitle: "My path, step by step",
    trajText: "Move the playhead to travel the timeline.",
    aboutEyebrow: "About me", aboutTitle: "Hi, I'm César",
    about: "Junior backend developer in Madrid. My current work is C#, .NET and a3ERP integrations at Pool Informático (Grupo iUNiS), applying AI and automation to concrete business processes. Before that I was at Informática MAIS, in Talavera de la Reina, working with Java and backend technologies.",
    about2: "I care about understanding the business before coding: connecting systems, synchronising data and adapting the ERP to how each company works.",
    base: "Base", baseVal: "Madrid, Spain", work: "Work", workVal: "Pool Informático · Grupo iUNiS",
    stats: [["4", "projects"], ["2", "languages (ES/EN)"], ["20", "technologies in my stack"]],
    contactEyebrow: "Contact", contactTitle: "Reach out if you want.",
    contactText: "If you have a project, an idea, or just want to talk tech, send me a message. I reply faster to email than LinkedIn.",
    email: "Send email", footer: "Built with Next.js, TypeScript and Tailwind CSS. No templates.",
    nav: ["Projects", "Lab", "Experience", "About", "Contact"],
    sync: "Synchronise", syncDone: "Sync complete · 0 errors", run: "Run", jump: "Jump", hash: "Hash it", speak: "Listen", shuffle: "Shuffle",
  },
} as const;

const skills = ["C#", ".NET", "a3ERP", "SQL", "Java", "Spring Boot", "PostgreSQL", "React", "TypeScript", "Tailwind CSS", "Git", "Docker", "Linux", "REST APIs", "Hibernate", "MySQL", "IA aplicada", "Automatización"];

function Bezier() {
  const [pts, setPts] = useState([[40, 150], [170, 30], [330, 190], [470, 70]]);
  const drag = useRef<number | null>(null);
  const ref = useRef<SVGSVGElement>(null);
  const move = (e: React.PointerEvent) => {
    if (drag.current === null || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(520, (e.clientX - r.left) * 520 / r.width));
    const y = Math.max(0, Math.min(220, (e.clientY - r.top) * 220 / r.height));
    setPts(p => p.map((q, i) => i === drag.current ? [x, y] : q));
  };
  return <svg ref={ref} viewBox="0 0 520 220" className="w-full touch-none" onPointerMove={move} onPointerUp={() => drag.current = null}>
    <path d={`M ${pts[0]} C ${pts[1]}, ${pts[2]}, ${pts[3]}`} fill="none" stroke="#7c4dff" strokeWidth="4" strokeLinecap="round" />
    {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="14" fill={i % 2 ? "#ff8a5c" : "#19171c"} className="cursor-grab" onPointerDown={() => drag.current = i} />)}
  </svg>;
}

function SyncDemo({ locale }: { locale: Locale }) {
  const [log, setLog] = useState<string[]>([]);
  const run = () => {
    const steps = locale === "es"
      ? ["Leyendo vista SQL…", "DLL a3ERP: clientes → 128 registros", "Validando claves…", t.es.syncDone]
      : ["Reading SQL view…", "a3ERP DLL: customers → 128 records", "Validating keys…", t.en.syncDone];
    setLog([]);
    steps.forEach((s, i) => setTimeout(() => setLog(l => [...l, s]), 450 * (i + 1)));
  };
  return <div>
    <div className="flex items-center justify-between gap-3 flex-wrap">
      <span className="chip mono">a3ERP ⇄ C#/.NET ⇄ SQL</span>
      <button onClick={run} className="btn btn-negro btn-s">{t[locale].sync}</button>
    </div>
    <div className="mono text-sm mt-4 min-h-24 term">
      {log.length ? log.map((l, i) => <div key={i}>› {l}</div>) : <div className="opacity-60">› …</div>}
    </div>
  </div>;
}

function ApiDemo({ locale }: { locale: Locale }) {
  const [out, setOut] = useState("");
  const call = (m: string) => setOut(JSON.stringify({ method: m, path: "/api/clientes", status: m === "POST" ? 201 : 200, framework: "Spring Boot", db: "PostgreSQL" }, null, 2));
  return <div>
    <div className="flex gap-2 flex-wrap">{["GET", "POST", "PUT", "DELETE"].map(m => <button key={m} onClick={() => call(m)} className="chip mono hover:bg-[#c9f2d4]">{m} /api/clientes</button>)}</div>
    <pre className="mono text-sm mt-4 min-h-28 term overflow-auto">{out || "// Swagger/OpenAPI · JPA · HikariCP"}</pre>
  </div>;
}

function HotelDemo({ locale }: { locale: Locale }) {
  const [sel, setSel] = useState<number[]>([]);
  const busy = [3, 4, 11, 18];
  return <div>
    <div className="grid grid-cols-7 gap-1.5">
      {Array.from({ length: 28 }, (_, i) => <button key={i} disabled={busy.includes(i)} onClick={() => setSel(s => s.includes(i) ? s.filter(x => x !== i) : [...s, i])}
        className={`rounded-lg py-2 text-sm ${busy.includes(i) ? "bg-[#eaeaee] line-through opacity-50" : sel.includes(i) ? "bg-[#7c4dff] text-white" : "bg-white border border-[#e5e5ea]"}`}>{i + 1}</button>)}
    </div>
    <p className="mt-3 text-sm text-[#626268]">{locale === "es" ? `${sel.length} noche(s) seleccionada(s) · disponibilidad en PostgreSQL` : `${sel.length} night(s) selected · availability in PostgreSQL`}</p>
  </div>;
}

function DinoDemo({ locale }: { locale: Locale }) {
  const [y, setY] = useState(0); const [score, setScore] = useState(0);
  const jump = () => { setY(-56); setScore(s => s + 1); setTimeout(() => setY(0), 420); };
  return <div className="relative overflow-hidden rounded-2xl bg-[#efe7ff] h-44 cursor-pointer" onClick={jump} role="button" aria-label={t[locale].jump}>
    <div className="absolute top-3 right-4 mono text-sm">SCORE {String(score).padStart(4, "0")}</div>
    <div className="absolute bottom-8 left-10 text-5xl transition-transform duration-300" style={{ transform: `translateY(${y}px)` }}>🦕</div>
    <div className="absolute bottom-8 right-16 text-3xl">🌵</div>
    <div className="absolute bottom-6 left-0 right-0 border-t-4 border-dashed border-[#7c4dff]" />
    <div className="absolute bottom-1 left-4 text-xs">{locale === "es" ? "Toca para saltar · Canvas a mano" : "Tap to jump · hand-written Canvas"}</div>
  </div>;
}

const demos = [SyncDemo, ApiDemo, HotelDemo, DinoDemo];

function Lab({ locale }: { locale: Locale }) {
  const [sql, setSql] = useState("clientes");
  const [hashIn, setHashIn] = useState("César Alameda");
  const [hash, setHash] = useState("");
  const [width, setWidth] = useState(70);
  const [chips, setChips] = useState(skills.slice(0, 8));
  const [now, setNow] = useState("");
  useEffect(() => { const f = () => setNow(new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", { timeZone: "Europe/Madrid", dateStyle: "full", timeStyle: "medium" }).format(new Date())); f(); const id = setInterval(f, 1000); return () => clearInterval(id); }, [locale]);
  const doHash = async () => { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(hashIn)); setHash([...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("")); };
  const speak = () => { const u = new SpeechSynthesisUtterance(locale === "es" ? "Hola, soy César Alameda, desarrollador backend en Madrid." : "Hi, I am César Alameda, backend developer in Madrid."); u.lang = locale === "es" ? "es-ES" : "en-GB"; speechSynthesis.speak(u); };
  const tone = (f: number) => { const ctx = new AudioContext(); const o = ctx.createOscillator(); const g = ctx.createGain(); o.frequency.value = f; o.connect(g); g.connect(ctx.destination); g.gain.setValueAtTime(.15, ctx.currentTime); g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .5); o.start(); o.stop(ctx.currentTime + .5); };
  const rows: Record<string, string[]> = { clientes: ["128 clientes activos", "Vista SQL: vw_clientes"], pedidos: ["Pedidos sincronizados con a3ERP", "Vista SQL: vw_pedidos"], stock: ["Stock por almacén", "Vista SQL: vw_stock"] };
  const card = "lab-ficha";
  const head = (tech: string, desc: string) => <div><code className="mono text-sm bg-[#19171c] text-[#c9f2d4] px-2 py-1 rounded-lg">{tech}</code><p className="mt-2 text-[#626268]">{desc}</p></div>;
  return <div className="lab-grid">
    <div className={card}>{head("SQL Views · a3ERP", locale === "es" ? "Elige una vista y mira qué devuelve." : "Pick a view and see what it returns.")}
      <div className="flex gap-2 flex-wrap">{Object.keys(rows).map(k => <button key={k} onClick={() => setSql(k)} className={`chip mono ${sql === k ? "!bg-[#c9f2d4]" : ""}`}>vw_{k}</button>)}</div>
      <div className="mono text-sm bg-[#19171c] text-[#c9f2d4] rounded-xl p-3">{rows[sql].map(r => <div key={r}>› {r}</div>)}</div></div>
    <div className={card}>{head("Web Crypto · SHA-256", locale === "es" ? "Cada letra cambia toda la huella." : "Every letter changes the whole fingerprint.")}
      <input value={hashIn} onChange={e => setHashIn(e.target.value)} className="border border-[#e5e5ea] rounded-xl px-3 py-2 bg-white" />
      <button onClick={doHash} className="btn btn-negro btn-s w-full">{t[locale].hash}</button>
      <p className="mono text-xs break-all min-h-8">{hash}</p></div>
    <div className={card}>{head("Web Speech API", locale === "es" ? "Escúchalo en español o inglés." : "Hear it in English or Spanish.")}
      <button onClick={speak} className="btn btn-s w-full">🔊 {t[locale].speak}</button></div>
    <div className={card}>{head("Web Audio API", locale === "es" ? "Toca los pads." : "Tap the pads.")}
      <div className="grid grid-cols-4 gap-2">{[262, 330, 392, 523].map((f, i) => <button key={f} onClick={() => tone(f)} className="h-16 rounded-2xl text-white font-bold" style={{ background: ["#7c4dff", "#4a90e2", "#ff8a5c", "#a27bff"][i] }}>{["C", "E", "G", "C′"][i]}</button>)}</div></div>
    <div className={card}>{head("Container Queries", locale === "es" ? "Arrastra el ancho y mira cómo se adapta la ficha." : "Drag the width and watch the card adapt.")}
      <input type="range" min={35} max={100} value={width} onChange={e => setWidth(+e.target.value)} className="w-full" />
      <div className="bg-[#f4f4f6] rounded-2xl p-4 transition-all" style={{ width: width + "%" }}><strong>C# / .NET</strong>{width > 60 && <p className="text-sm text-[#626268]">a3ERP · SQL · DLL</p>}</div></div>
    <div className={card}>{head("Intl API", locale === "es" ? "La hora de Madrid, en vivo." : "Madrid time, live.")}
      <p className="display text-2xl leading-snug">{now}</p></div>
    <div className={card}>{head("View Transitions", locale === "es" ? "Baraja las fichas de mi stack." : "Shuffle my stack chips.")}
      <div className="flex gap-2 flex-wrap">{chips.map(c => <span key={c} className="chip">{c}</span>)}</div>
      <button onClick={() => setChips([...chips].sort(() => Math.random() - .5))} className="btn btn-s w-full">{t[locale].shuffle}</button></div>
    <div className={card}>{head("Canvas 2D", locale === "es" ? "El dinosaurio, otra vez. Tócalo." : "The dinosaur, again. Tap it.")}<DinoDemo locale={locale} /></div>
    <div className={card}>{head("REST · Spring Boot", locale === "es" ? "Prueba los métodos de la API." : "Try the API methods.")}<ApiDemo locale={locale} /></div>
  </div>;
}


const mascots = {
  square: (size: number) => (
    <svg className="mascota" width={size} height={size * 1.25} viewBox="0 0 100 125" aria-hidden>
      <path d="M18 45 Q4 38 6 24 M82 45 Q96 52 94 66" stroke="#19171c" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <rect x="18" y="8" width="64" height="64" rx="10" fill="#8ec5ff" stroke="#19171c" strokeWidth="4"/>
      <circle cx="38" cy="38" r="9" fill="#fff" stroke="#19171c" strokeWidth="3.5"/><circle cx="62" cy="38" r="9" fill="#fff" stroke="#19171c" strokeWidth="3.5"/>
      <circle cx="38" cy="39" r="3.5" fill="#19171c"/><circle cx="62" cy="39" r="3.5" fill="#19171c"/>
      <path d="M42 56 Q50 62 58 56" stroke="#19171c" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      <path d="M38 72 V112 M62 72 V112 M30 112 H46 M54 112 H70" stroke="#19171c" strokeWidth="4" strokeLinecap="round"/>
    </svg>),
  circle: (size: number) => (
    <svg className="mascota" width={size} height={size * 1.3} viewBox="0 0 100 130" aria-hidden style={{ animationDelay: ".6s" }}>
      <path d="M84 58 Q98 66 95 80" stroke="#19171c" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <circle cx="50" cy="42" r="36" fill="#ffe066" stroke="#19171c" strokeWidth="4"/>
      <circle cx="38" cy="38" r="9" fill="#fff" stroke="#19171c" strokeWidth="3.5"/><circle cx="62" cy="38" r="9" fill="#fff" stroke="#19171c" strokeWidth="3.5"/>
      <circle cx="38" cy="39" r="3.5" fill="#19171c"/><circle cx="62" cy="39" r="3.5" fill="#19171c"/>
      <path d="M42 56 Q50 62 58 56" stroke="#19171c" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      <path d="M38 78 V118 M62 78 V118 M30 118 H46 M54 118 H70" stroke="#19171c" strokeWidth="4" strokeLinecap="round"/>
    </svg>),
  triangle: (size: number) => (
    <svg className="mascota" width={size} height={size * 1.25} viewBox="0 0 100 125" aria-hidden style={{ animationDelay: "1.1s" }}>
      <path d="M22 52 Q6 44 8 28 M80 60 Q94 68 92 82" stroke="#19171c" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <path d="M50 8 L90 78 H10 Z" fill="#ff9fd0" stroke="#19171c" strokeWidth="4" strokeLinejoin="round"/>
      <circle cx="40" cy="52" r="8" fill="#fff" stroke="#19171c" strokeWidth="3.5"/><circle cx="60" cy="52" r="8" fill="#fff" stroke="#19171c" strokeWidth="3.5"/>
      <circle cx="40" cy="53" r="3" fill="#19171c"/><circle cx="60" cy="53" r="3" fill="#19171c"/>
      <path d="M44 66 Q50 71 56 66" stroke="#19171c" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      <path d="M38 78 V112 M62 78 V112 M30 112 H46 M54 112 H70" stroke="#19171c" strokeWidth="4" strokeLinecap="round"/>
    </svg>),
};

const demoBg = ["#b593ff", "#8ec5ff", "#ffab6b", "#8fe3a8"];
const numColors = ["#ff6b5c", "#4a90e2", "#ffab6b", "#a27bff"];

export default function Portfolio({ locale }: { locale: Locale }) {
  const c = t[locale];
  const es = locale === "es";
  const [step, setStep] = useState(2);
  const [dark, setDark] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; }, [dark]);
  useEffect(() => {
    const f = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); document.getElementById("proyectos")?.scrollIntoView({ behavior: "smooth" }); } };
    addEventListener("keydown", f); return () => removeEventListener("keydown", f);
  }, []);
  const timeline = es ? [
    ["Sep 2024 – Dic 2024", "Informática MAIS", "Prácticas de desarrollo en Talavera de la Reina: Java y tecnologías backend en equipo.", ["Java", "Backend"]],
    ["2024", "Proyectos propios", "API REST con Spring Boot, sistema de reservas de hotel y DinoInvasion para Android.", ["Spring Boot", "PostgreSQL", "Android"]],
    ["Jun 2025 – Actualidad", "Pool Informático · Grupo iUNiS", "Desarrollador junior en Madrid: soluciones empresariales e integraciones a3ERP con C#, .NET y SQL, e IA aplicada a procesos.", ["C#", ".NET", "a3ERP", "SQL", "IA aplicada"]],
  ] : [
    ["Sep 2024 – Dec 2024", "Informática MAIS", "Development internship in Talavera de la Reina: Java and backend technologies in a team.", ["Java", "Backend"]],
    ["2024", "Own projects", "Spring Boot REST API, hotel reservation system and DinoInvasion for Android.", ["Spring Boot", "PostgreSQL", "Android"]],
    ["Jun 2025 – Present", "Pool Informático · Grupo iUNiS", "Junior developer in Madrid: enterprise solutions and a3ERP integrations with C#, .NET and SQL, plus applied AI.", ["C#", ".NET", "a3ERP", "SQL", "Applied AI"]],
  ];
  const ids = ["proyectos", "laboratorio", "trayectoria", "sobre-mi", "contacto"];
  const metrics: [string, string][][] = es ? [
    [["C#/.NET", "herramienta de sincronización"], ["DLL", "integración con a3ERP"], ["SQL", "vistas de datos"], ["Log", "cada movimiento registrado"]],
    [["REST", "endpoints documentados"], ["JPA", "persistencia con Hibernate"], ["PostgreSQL", "base de datos"], ["Swagger", "OpenAPI"]],
    [["Habitaciones", "y disponibilidad"], ["Reservas", "por fechas"], ["Clientes", "gestión completa"], ["Admin", "panel de control"]],
    [["Canvas", "dibujo a mano"], ["Android", "controles táctiles"], ["Arcade", "mecánicas clásicas"], ["Java", "sin motor gráfico"]],
  ] : [
    [["C#/.NET", "sync tool"], ["DLL", "a3ERP integration"], ["SQL", "data views"], ["Log", "every movement recorded"]],
    [["REST", "documented endpoints"], ["JPA", "Hibernate persistence"], ["PostgreSQL", "database"], ["Swagger", "OpenAPI"]],
    [["Rooms", "and availability"], ["Bookings", "by date"], ["Clients", "full management"], ["Admin", "control panel"]],
    [["Canvas", "hand-drawn"], ["Android", "touch controls"], ["Arcade", "classic mechanics"], ["Java", "no game engine"]],
  ];
  return <main>
    <header className="nav">
      <div className="wrap nav-fila">
        <a href="#inicio" className="marca"><span className="logo" aria-hidden><i /><i /><i /></span>cesaralameda</a>
        <nav className="nav-links" aria-label="Principal">{c.nav.map((n, i) => <a key={n} href={"#" + ids[i]}>{n}</a>)}</nav>
        <div className="flex items-center gap-2">
          <button className="search-btn" onClick={() => document.getElementById("proyectos")?.scrollIntoView({ behavior: "smooth" })}>⌕ {es ? "Buscar" : "Search"} <kbd>Ctrl K</kbd></button>
          <a className="icon-btn" href={es ? "../en/" : "../es/"} aria-label={es ? "English" : "Español"}>{es ? "EN" : "ES"}</a>
          <button className="icon-btn" onClick={() => setDark(d => !d)} aria-label={es ? "Tema" : "Theme"}>{dark ? "☀" : "☾"}</button>
          <a className="btn btn-negro nav-cta" href="#contacto">{es ? "Hablemos" : "Let's talk"}</a>
          <button className="icon-btn md:!hidden" onClick={() => setMenu(m => !m)} aria-label="Menú">☰</button>
        </div>
      </div>
      {menu && <nav className="wrap pb-4 flex flex-col gap-1 md:hidden" style={{ background: "var(--vidrio)" }}>{c.nav.map((n, i) => <a key={n} href={"#" + ids[i]} onClick={() => setMenu(false)} className="py-2 font-semibold">{n}</a>)}</nav>}
    </header>

    <section id="inicio" className="hero">
      <div className="hero-fondo" aria-hidden />
      <div className="wrap hero-centro reveal">
        <a href="#proyectos" className="pill" style={{ marginBottom: "clamp(28px,4vw,40px)" }}><strong>{es ? "Lo último:" : "Latest:"}</strong>&nbsp;{es ? "integraciones a3ERP con IA aplicada" : "a3ERP integrations with applied AI"}&nbsp;<span style={{ color: "var(--lila2)", fontWeight: 650 }}>{c.see} →</span></a>
        <div style={{ height: 0, position: "relative", width: "min(900px,100%)" }}>
          <span className="hidden sm:block" style={{ position: "absolute", left: "24%", top: -58 }}>{mascots.square(84)}</span>
        </div>
        <h1 className="hero-titulo">{es ? <>Backend en<br />m{mascots.circle(96)}vimiento.</> : <>Backend in<br />m{mascots.circle(96)}tion.</>}<span className="hidden sm:inline-block" style={{ marginLeft: 18, verticalAlign: "baseline" }}>{mascots.triangle(92)}</span></h1>
        <p className="hero-bajada">{c.hero}</p>
        <div className="flex flex-wrap justify-center gap-3" style={{ marginTop: 32 }}>
          <a href="#proyectos" className="btn btn-lila btn-xl">{c.viewProjects}</a>
          <button className="btn btn-xl" onClick={() => document.getElementById("laboratorio")?.scrollIntoView({ behavior: "smooth" })}>{es ? "Buscar" : "Search"} <kbd>Ctrl K</kbd></button>
        </div>
        <p style={{ marginTop: 44, color: "var(--tinta2)", fontSize: "1.05rem" }}><strong style={{ color: "var(--tinta)" }}>{c.count}</strong> {c.countText}</p>
        <div className="marcas" style={{ marginTop: 20, width: "100%" }}>
          {c.projects.map((p, i) => <a key={p.n} href={"#p" + p.n} className="marca-prod"><i style={{ background: demoBg[i] }} />{["Integración ERP","API Spring Boot","Reservas Hotel","DinoInvasion"][i]}</a>)}
        </div>
        <p style={{ marginTop: 40, maxWidth: "62ch", fontSize: "1.12rem", color: "var(--tinta2)", lineHeight: 1.55 }}>{c.intro}</p>
      </div>
    </section>

    <section className="seccion">
      <div className="wrap">
        <div className="cabeza cabeza-centro">
          <p className="eyebrow" style={{ justifyContent: "center" }}>{c.pillarsEyebrow}</p>
          <h2 className="h1">{c.pillarsTitle}</h2>
          <p>{c.pillarsText}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="pilar"><div className="pilar-media"><Bezier /></div><h3>{c.pillars[0][0]}</h3><p>{c.pillars[0][1]}</p></div>
          <div className="pilar"><div className="pilar-media"><pre className="term" style={{ width: "100%" }}>{`[Test]\nSync_NoDuplica()\n› ${es ? "Hola, mundo" : "Hello, world"}\n✓ 3/3 ${es ? "pruebas" : "tests"}`}</pre></div><h3>{c.pillars[1][0]}</h3><p>{c.pillars[1][1]}</p></div>
          <div className="pilar"><div className="pilar-media"><div className="flex flex-col gap-2 w-full">
            <span className="pill mono" style={{ fontSize: ".82rem" }}>12:04:31 · cliente 128 · OK</span>
            <span className="pill mono" style={{ fontSize: ".82rem" }}>12:04:32 · pedido 991 · OK</span>
            <span className="pill mono" style={{ fontSize: ".82rem", background: "var(--lilaSuave)" }}>12:04:33 · {es ? "sin errores" : "no errors"}</span>
          </div></div><h3>{c.pillars[2][0]}</h3><p>{c.pillars[2][1]}</p></div>
        </div>
      </div>
    </section>

    <section id="proyectos" className="seccion">
      <div className="wrap">
        <div className="cabeza cabeza-centro">
          <p className="eyebrow" style={{ justifyContent: "center" }}>{es ? "Proyectos destacados" : "Featured projects"}</p>
          <h2 className="h1">{es ? "No son capturas. Pruébalos aquí mismo" : "Not screenshots. Try them right here"}</h2>
          <p>{es ? "Cada demo corre en tu navegador con la misma idea del proyecto real." : "Each demo runs in your browser with the same idea as the real project."}</p>
        </div>
        {c.projects.map((p, i) => { const Demo = demos[i]; return <article key={p.n} id={"p" + p.n} className="destacado">
          <div className="dest-cabeza">
            <div>
              <p className="eyebrow"><span className="num" style={{ background: numColors[i], color: "#19171c" }}>{p.n}</span>{p.kind}<span className="estado"><i />{p.status}</span></p>
              <h3 className="dest-nombre">{p.title}</h3>
            </div>
            <div>
              <p className="dest-desc">{p.desc}</p>
              <div className="flex flex-wrap gap-2" style={{ marginTop: 20 }}>
                <a className="btn btn-negro btn-s" href="https://github.com/cesarAlameda" target="_blank" rel="noreferrer">GitHub ↗</a>
                <a className="btn btn-s" href="#laboratorio">{es ? "Cómo lo hice" : "How I built it"} →</a>
              </div>
            </div>
          </div>
          <div className="bento">
            <div className="bento-demo" style={{ background: demoBg[i] }}>
              <div style={{ background: "var(--papel)", borderRadius: 20, padding: "clamp(18px,2.5vw,28px)", boxShadow: "0 30px 70px -24px rgb(20 16 30/.3)" }}>
                <Demo locale={locale} />
              </div>
            </div>
            <div className="bento-num">{metrics[i].map(([n, l]) => <div key={n} className="numero"><b>{n}</b><span>{l}</span></div>)}</div>
            <div className="bento-dificil"><small>{c.hard}</small><h4>{p.hardTitle}</h4><p>{p.hard}</p></div>
            <div className="bento-stack"><span>{c.madeWith}</span><div className="flex flex-wrap gap-2">{p.tech.map(x => <span key={x} className="chip">{x}</span>)}</div></div>
          </div>
        </article>; })}
      </div>
    </section>

    <section className="cita"><div className="wrap"><blockquote><p>{c.quote1}</p></blockquote></div></section>

    <section id="laboratorio" className="seccion">
      <div className="wrap">
        <div className="cabeza">
          <p className="eyebrow">{c.labEyebrow}</p>
          <h2 className="h1">{c.labTitle}</h2>
          <p>{c.labText}</p>
        </div>
        <Lab locale={locale} />
      </div>
    </section>

    <section className="cita"><div className="wrap"><blockquote><p>{c.quote2}</p></blockquote></div></section>

    <section id="trayectoria" className="seccion">
      <div className="wrap">
        <div className="cabeza">
          <p className="eyebrow">{c.trajEyebrow}</p>
          <h2 className="h1">{c.trajTitle}</h2>
          <p>{c.trajText}</p>
        </div>
        <div className="card" style={{ padding: "clamp(24px,4vw,44px)" }}>
          <div className="flex justify-between mono" style={{ fontSize: ".8rem", color: "var(--tinta2)" }}><span>2024</span><span><strong style={{ color: "var(--tinta)" }}>{step + 1}</strong> / {timeline.length}</span><span>{es ? "Actualidad" : "Present"}</span></div>
          <input type="range" min={0} max={timeline.length - 1} step={1} value={step} onChange={e => setStep(+e.target.value)} aria-label={c.trajEyebrow} style={{ marginTop: 14 }} />
          <div className="flex gap-2" style={{ marginTop: 10 }}>{timeline.map((_, i) => <button key={i} onClick={() => setStep(i)} className="chip" style={i === step ? { background: "var(--tinta)", color: "var(--papel)" } : undefined}>{["MAIS", es ? "Proyectos" : "Projects", "Pool Informático"][i]}</button>)}</div>
          <div key={step} className="reveal" style={{ marginTop: 28 }}>
            <p className="mono" style={{ fontSize: ".85rem", color: "var(--lila2)", fontWeight: 700 }}>{timeline[step][0]}</p>
            <h3 className="display" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", marginTop: 6 }}>{timeline[step][1]}</h3>
            <p style={{ fontSize: "1.1rem", color: "var(--tinta2)", marginTop: 12, maxWidth: "62ch" }}>{timeline[step][2]}</p>
            <div className="flex flex-wrap gap-2" style={{ marginTop: 18 }}>{(timeline[step][3] as string[]).map(x => <span key={x} className="chip">{x}</span>)}</div>
          </div>
        </div>
      </div>
    </section>

    <section id="sobre-mi" className="seccion">
      <div className="wrap sobre">
        <div className="sobre-esc">
          <div className="flex items-end gap-2" aria-hidden>{mascots.square(110)}{mascots.circle(130)}{mascots.triangle(110)}</div>
          <span className="pill" style={{ position: "absolute", bottom: 22, left: "50%", transform: "translateX(-50%)", background: "var(--papel)", boxShadow: "0 8px 24px -10px rgb(20 16 30/.25)", whiteSpace: "nowrap" }}><strong>César Alameda</strong>&nbsp;· Madrid</span>
        </div>
        <div>
          <p className="eyebrow">{c.aboutEyebrow}</p>
          <h2 className="h1">{c.aboutTitle}</h2>
          <p className="par">{c.about}</p>
          <p className="par">{c.about2}</p>
          <dl className="sobre-datos">
            <div><dt>{c.work}</dt><dd>{c.workVal}</dd></div>
            <div><dt>{c.base}</dt><dd>{c.baseVal}</dd></div>
          </dl>
          <div className="sobre-numeros">{c.stats.map(([n, l]) => <div key={l} className="numero"><b>{n}</b><span>{l}</span></div>)}</div>
          <div className="flex flex-wrap gap-2" style={{ marginTop: 26 }}>{skills.map(s => <span key={s} className="chip">{s}</span>)}</div>
        </div>
      </div>
    </section>

    <section id="contacto" className="contacto">
      <div className="wrap">
        <p className="eyebrow" style={{ justifyContent: "center" }}>{c.contactEyebrow}</p>
        <h2 className="h1" style={{ fontSize: "clamp(3rem,8vw,6.5rem)" }}>{c.contactTitle}</h2>
        <p style={{ marginTop: 22, fontSize: "1.15rem", color: "var(--tinta2)", maxWidth: "52ch", marginInline: "auto" }}>{c.contactText}</p>
        <div className="flex flex-wrap justify-center gap-3" style={{ marginTop: 34 }}>
          <a className="btn btn-lila btn-xl" href="mailto:cesaralamedabarquillo@gmail.com">{c.email}</a>
          <a className="btn btn-xl" href="https://linkedin.com/in/césar-alameda-barquillo-b059882b0" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a className="btn btn-xl" href="https://github.com/cesarAlameda" target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </div>
    </section>

    <footer className="pie">
      <div className="wrap">
        <div className="pie-cols">
          <div>
            <p className="pie-lema">{es ? "Backend que conecta sistemas." : "Backend that connects systems."}</p>
            <p className="mono" style={{ marginTop: 12, color: "var(--tinta2)", fontSize: ".9rem" }}>Madrid, España</p>
          </div>
          <div><h2>{es ? "Secciones" : "Sections"}</h2><nav>{c.nav.map((n, i) => <a key={n} href={"#" + ids[i]}>{n}</a>)}</nav></div>
          <div><h2>{es ? "Proyectos" : "Projects"}</h2><nav>{c.projects.map(p => <a key={p.n} href={"#p" + p.n}>{p.title}</a>)}</nav></div>
          <div><h2>{es ? "Contacto" : "Contact"}</h2><nav>
            <a href="mailto:cesaralamedabarquillo@gmail.com">Email</a>
            <a href="https://github.com/cesarAlameda" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/césar-alameda-barquillo-b059882b0" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={es ? "../en/" : "../es/"}>{es ? "English version" : "Versión en español"}</a>
          </nav></div>
        </div>
        <div className="pie-marca" aria-hidden>{"cesaralameda".split("").map((ch, i) => <span key={i}>{ch}</span>)}</div>
        <div className="pie-base">
          <span>© {new Date().getFullYear()} César Alameda Barquillo</span>
          <span>{c.footer}</span>
        </div>
      </div>
    </footer>
  </main>;
}
