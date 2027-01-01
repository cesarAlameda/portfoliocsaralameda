"use client";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Locale = "es" | "en";
const t = {
  es: {
    heroTitleA: "Sistemas que", heroTitleB: "se conectan.",
    hero: "Soy César Alameda, desarrollador .NET en Madrid. Conecto aplicaciones empresariales con a3ERP usando C#, .NET y SQL Server.",
    viewProjects: "Ver proyectos", contact: "Contactar",
    count: "4 proyectos", countText: "integración ERP, una app de trueque, reservas de hotel y un juego Android.",
    intro: "Me gusta que los sistemas se hablen sin fricción: datos que viajan, se registran y se pueden auditar cuando algo falla.",
    pillarsEyebrow: "De la necesidad al sistema", pillarsTitle: "Lo entiendo, lo conecto y lo dejo trazable",
    pillarsText: "Cada integración pasa por las mismas tres manos: entender el negocio, comprobar el código y auditar los datos.",
    pillars: [
      ["Negocio que se entiende", "El flujo de datos se dibuja y se valida con el negocio antes de escribir una línea."],
      ["Código que se comprueba", "Si una sincronización no se puede verificar, no está terminada."],
      ["Datos que se auditan", "Cada dato que viaja deja rastro: qué, cuándo y si algo falló."],
    ],
    hard: "Lo difícil", madeWith: "Hecho con",
    projects: [
      { n: "01", kind: "Mi trabajo actual · desde 2025", status: "Mi día a día", title: "Integraciones con a3ERP", desc: "Es a lo que más me dedico hoy en Pool Informático: conectar a3ERP con los sistemas de cada empresa para que los datos viajen en los dos sentidos, con C#/.NET, DLL personalizadas, vistas SQL, APIs y registro de cada movimiento.", chips: ["Sincronización bidireccional", "DLL personalizadas", "Vistas SQL", "Logging y monitoreo"], hardTitle: "Trazabilidad", hard: "Saber qué dato viajó, cuándo y si algo falló: la sincronización se diseña para poder auditarla, no solo para que funcione.", tech: ["C#", ".NET", "SQL", "a3ERP", "DLL"] },
      { n: "02", kind: "Proyecto final DAM · 2024", status: "Proyecto", title: "AgroTrueque", repo: "https://github.com/cesarAlameda/AgroTrueque", desc: "Aplicación móvil conectada a una API REST propia en PHP y MySQL, con chat en vivo, publicación de anuncios y personalización de perfiles.", chips: ["API REST propia", "Chat en vivo", "Publicación de anuncios", "Perfiles"], hardTitle: "App y API a la vez", hard: "Diseñé y programé las dos partes: la aplicación móvil y la API que guarda anuncios, perfiles y mensajes.", tech: ["PHP", "MySQL", "API REST"] },
      { n: "03", kind: "Backend · Aplicación web · 2024", status: "Proyecto", title: "Sistema de Reservas de Hotel", repo: "https://github.com/cesarAlameda/reservashotel", desc: "Aplicación web para gestionar habitaciones, disponibilidad, reservas y clientes, con panel de administración.", chips: ["Habitaciones y disponibilidad", "Reservas por fechas", "Panel de administración", "PostgreSQL relacional"], hardTitle: "Disponibilidad coherente", hard: "Que dos reservas no pisen la misma habitación en las mismas fechas: el modelo de datos manda.", tech: ["Java", "Spring Boot", "PostgreSQL", "HTML", "CSS", "JavaScript"] },
      { n: "04", kind: "Juego Android · 2024", status: "Personal", title: "DinoInvasion", repo: "https://github.com/cesarAlameda/CsarAlamedaJuego", desc: "Proyecto personal: videojuego arcade para móvil con Canvas de Android y personajes dinosaurio, con controles táctiles.", chips: ["Android Canvas", "Mecánicas arcade", "Controles táctiles", "Pensado para móvil"], hardTitle: "Dibujar cada fotograma", hard: "Sin motor gráfico: el bucle de juego, el renderizado y las colisiones se programan a mano sobre Canvas.", tech: ["Java", "Android", "Canvas"] },
    ],
    labEyebrow: "Para jugar un rato", labTitle: "Laboratorio",
    labText: "Tres piezas interactivas de mi mundo: un correo que se convierte en pedido a3ERP, un conversor real de Excel y CSV, y automatizaciones que nacen de una frase.",
    trajEyebrow: "Trayectoria", trajTitle: "Mi recorrido, paso a paso",
    trajText: "Mueve el cabezal para recorrer la línea de tiempo.",
    aboutEyebrow: "Sobre mí", aboutTitle: "Hola, soy César",
    about: "Desarrollador .NET/C# en Pool Informático (Grupo iUNiS). Desarrollo y mantengo integraciones bidireccionales con a3ERP: DLL personalizadas, vistas SQL, servicios Windows y APIs que automatizan procesos como la creación de pedidos. Antes, en Informática MAIS, programé en Java un módulo de comandas para móviles dentro de un ERP de restauración.",
    about2: "Analizo los requisitos con las áreas de negocio antes de programar, y mi experiencia en atención al cliente ayuda. Quiero seguir creciendo en el mercado B2B y formándome en inteligencia artificial: hoy la uso como herramienta de trabajo, con Claude Code.",
    base: "Base", baseVal: "Madrid, España", work: "Trabajo", workVal: "Pool Informático · Grupo iUNiS",
    stats: [["4", "proyectos"], ["20", "tecnologías en mi stack"]],
    contactEyebrow: "Contacto", contactTitle: "¿Hablamos?",
    contactText: "Si tienes un proyecto, una oportunidad o quieres hablar de tecnología, escríbeme. Respondo más rápido por email que por LinkedIn.",
    email: "Enviar correo", footer: "Hecho con Next.js, TypeScript y Tailwind CSS. Sin templates.",
    nav: ["Sobre mí", "Proyectos", "Laboratorio", "Trayectoria", "Contacto"],
    sync: "Sincronizar", syncDone: "Sincronización completa · 0 errores", run: "Ejecutar", jump: "Saltar",
  },
  en: {
    heroTitleA: "Systems that", heroTitleB: "talk to each other.",
    hero: "I'm César Alameda, a .NET developer in Madrid. I connect business applications with a3ERP using C#, .NET and SQL Server.",
    viewProjects: "View projects", contact: "Contact me",
    count: "4 projects", countText: "ERP integration, a barter app, hotel bookings and an Android game.",
    intro: "I like systems that talk without friction: data that travels, gets logged and can be audited when something fails.",
    pillarsEyebrow: "From need to system", pillarsTitle: "I understand it, connect it and make it traceable",
    pillarsText: "Every integration passes through the same three hands: understand the business, check the code and audit the data.",
    pillars: [
      ["Business first", "The data flow is drawn and validated with the business before writing a line."],
      ["Code that gets checked", "If a synchronisation cannot be verified, it is not finished."],
      ["Data that can be audited", "Every record that travels leaves a trail: what, when, and whether it failed."],
    ],
    hard: "The hard part", madeWith: "Built with",
    projects: [
      { n: "01", kind: "My current job · since 2025", status: "Day to day", title: "a3ERP integrations", desc: "This is what I spend most of my time on at Pool Informático: connecting a3ERP with each company's systems so data flows both ways, using C#/.NET, custom DLLs, SQL views, APIs and a log of every movement.", chips: ["Bidirectional sync", "Custom DLLs", "SQL views", "Logging & monitoring"], hardTitle: "Traceability", hard: "Knowing which data moved, when, and whether anything failed: sync designed to be audited, not just to work.", tech: ["C#", ".NET", "SQL", "a3ERP", "DLL"] },
      { n: "02", kind: "DAM final project · 2024", status: "Project", title: "AgroTrueque", repo: "https://github.com/cesarAlameda/AgroTrueque", desc: "Mobile app connected to its own REST API in PHP and MySQL, with live chat, ad posting and profile customisation.", chips: ["Own REST API", "Live chat", "Ad posting", "Profiles"], hardTitle: "App and API at once", hard: "I designed and built both sides: the mobile app and the API that stores ads, profiles and messages.", tech: ["PHP", "MySQL", "REST API"] },
      { n: "03", kind: "Backend · Web application · 2024", status: "Project", title: "Hotel Reservation System", repo: "https://github.com/cesarAlameda/reservashotel", desc: "Web application to manage rooms, availability, reservations and clients, with an admin panel.", chips: ["Rooms & availability", "Date-based bookings", "Admin panel", "Relational PostgreSQL"], hardTitle: "Consistent availability", hard: "Two bookings must never claim the same room on the same dates: the data model rules.", tech: ["Java", "Spring Boot", "PostgreSQL", "HTML", "CSS", "JavaScript"] },
      { n: "04", kind: "Android game · 2024", status: "Personal", title: "DinoInvasion", repo: "https://github.com/cesarAlameda/CsarAlamedaJuego", desc: "Personal project: arcade mobile game built with Android Canvas and dinosaur characters, with touch controls.", chips: ["Android Canvas", "Arcade mechanics", "Touch controls", "Built for mobile"], hardTitle: "Drawing every frame", hard: "No game engine: the game loop, rendering and collisions are hand-written on Canvas.", tech: ["Java", "Android", "Canvas"] },
    ],
    labEyebrow: "Come and play", labTitle: "Lab",
    labText: "Three interactive pieces from my world: an email that becomes an a3ERP order, a real Excel/CSV converter, and automations born from a sentence.",
    trajEyebrow: "Experience", trajTitle: "My path, step by step",
    trajText: "Move the playhead to travel the timeline.",
    aboutEyebrow: "About me", aboutTitle: "Hi, I'm César",
    about: ".NET/C# developer at Pool Informático (Grupo iUNiS). I build and maintain bidirectional a3ERP integrations: custom DLLs, SQL views, Windows services and APIs that automate processes such as order creation. Before that, at Informática MAIS, I wrote a mobile order-taking module in Java for a hospitality ERP.",
    about2: "I work through requirements with the business teams before coding, and my customer service background helps. I want to keep growing in B2B and learning about artificial intelligence: today I use it as a work tool, with Claude Code.",
    base: "Base", baseVal: "Madrid, Spain", work: "Work", workVal: "Pool Informático · Grupo iUNiS",
    stats: [["4", "projects"], ["20", "technologies in my stack"]],
    contactEyebrow: "Contact", contactTitle: "Shall we talk?",
    contactText: "If you have a project, an opportunity, or want to talk tech, write to me. I reply faster by email than on LinkedIn.",
    email: "Send email", footer: "Built with Next.js, TypeScript and Tailwind CSS. No templates.",
    nav: ["About", "Projects", "Lab", "Experience", "Contact"],
    sync: "Synchronise", syncDone: "Sync complete · 0 errors", run: "Run", jump: "Jump",
  },
} as const;

const skillsBase = ["C#", ".NET", "a3ERP", "SQL Server", "Blazor", "Java", "PHP", "Spring Boot", "PostgreSQL", "React", "TypeScript", "Tailwind CSS", "Git", "Docker", "Linux", "REST APIs", "Hibernate", "MySQL"];
const skills = { es: [...skillsBase, "Claude Code"], en: [...skillsBase, "Claude Code"] };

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

function TruequeDemo({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const [msgs, setMsgs] = useState<string[]>([]);
  const send = () => setMsgs(m => m.length ? m : [es ? "¿Cambias tus tomates por huevos?" : "Would you swap your tomatoes for eggs?"]);
  useEffect(() => {
    if (msgs.length !== 1) return;
    const id = setTimeout(() => setMsgs(m => [...m, es ? "¡Hecho! Quedamos el sábado." : "Deal! See you on Saturday."]), 700);
    return () => clearTimeout(id);
  }, [msgs.length, es]);
  return <div className="flex flex-col gap-3">
    <div className="flex items-center justify-between gap-3 flex-wrap">
      <span className="chip">🍅 {es ? "Anuncio: 5 kg de tomates" : "Ad: 5 kg of tomatoes"}</span>
      <button onClick={send} className="btn btn-negro btn-s">{es ? "Proponer trueque" : "Offer a swap"}</button>
    </div>
    <div className="flex flex-col gap-2 min-h-24 text-sm">
      {msgs.map((m, i) => <div key={i} className={`reveal rounded-2xl px-4 py-2 ${i ? "self-start bg-[#eaeaee] text-[#19171c]" : "self-end bg-[#7c4dff] text-white"}`}>{m}</div>)}
    </div>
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


/* Texto de botón con rodillo: al pasar el ratón, la palabra rueda hacia arriba */
function Rodillo({ children }: { children: string }) {
  return <span className="rodillo" data-texto={children}>{children}</span>;
}
/* Palabra del titular letra a letra, para el efecto cinético */
function Cinetica({ children }: { children: string }) {
  return <span className="palabra">{children.split("").map((ch, i) => <span key={i} className="k">{ch === " " ? "\u00a0" : ch}</span>)}</span>;
}
/* Número que cuenta hasta su valor al entrar en pantalla */
function Contador({ valor }: { valor: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = document.getElementById("contador-" + valor);
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(valor); return; }
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; obs.disconnect();
      const t0 = performance.now();
      const tick = (now: number) => {
        const k = Math.min(1, (now - t0) / 1400);
        const f = 1 - Math.pow(2, -10 * k);
        setN(k === 1 ? valor : Math.round(valor * f));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: .4 });
    obs.observe(el); return () => obs.disconnect();
  }, [valor]);
  return <b id={"contador-" + valor}>{n}</b>;
}

const demos = [SyncDemo, TruequeDemo, HotelDemo, DinoDemo];

function EmailOrderDemo({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const samples = es ? [
    { from: "Comerciales García S.L.", text: "Hola César, mándame 20 cajas de tornillos M6 y 5 paquetes de tuercas para el viernes, a la dirección de siempre. Gracias, Marta" },
    { from: "Talleres Ruiz", text: "Buenas, necesitamos 3 bidones de aceite 10W40 y 12 filtros de aire. Si puede ser, entrega el lunes en el taller. Un saludo, Jorge" },
    { from: "Hotel Mirador", text: "Hola, para el evento del sábado: 40 botellas de agua, 15 de vino tinto y 10 cajas de servilletas. Factura a nombre del hotel, por favor." },
  ] : [
    { from: "García Trading Ltd.", text: "Hi César, please send 20 boxes of M6 screws and 5 packs of nuts by Friday, to the usual address. Thanks, Marta" },
    { from: "Ruiz Workshops", text: "Hello, we need 3 drums of 10W40 oil and 12 air filters. Delivery on Monday at the workshop if possible. Best, Jorge" },
    { from: "Mirador Hotel", text: "Hi, for Saturday's event: 40 bottles of water, 15 of red wine and 10 boxes of napkins. Invoice to the hotel, please." },
  ];
  const [idx, setIdx] = useState(0);
  const [custom, setCustom] = useState("");
  const [order, setOrder] = useState<null | { client: string; items: [string, string][]; date: string; notes: string[] }>(null);
  const parse = (text: string, from: string) => {
    const items: [string, string][] = [];
    const re = /(\d+)\s+([a-záéíóúñ]+(?:\s+(?:de|of)\s+)?[a-záéíóúñ0-9 ]*?)(?=,| y \d| and \d|\.| para | by |\.|$)/gi;
    let m; const seen = new Set<string>();
    while ((m = re.exec(text)) && items.length < 5) {
      const name = m[2].trim().replace(/\s+/g, " ");
      if (name.length > 2 && !seen.has(name)) { seen.add(name); items.push([m[1], name]); }
    }
    const days = es ? ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"] : ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
    const day = days.find(d => text.toLowerCase().includes(d));
    const notes: string[] = [];
    if (/dirección de siempre|usual address/i.test(text)) notes.push(es ? "Dirección: la habitual del cliente en a3ERP" : "Address: customer's usual one in a3ERP");
    if (/factura|invoice/i.test(text)) notes.push(es ? "Facturación indicada en el correo" : "Invoicing noted in the email");
    setOrder({ client: from, items: items.length ? items : [["1", es ? "artículo sin identificar (revisar)" : "unidentified item (review)"]], date: day ? (es ? `Entrega: ${day}` : `Delivery: ${day}`) : (es ? "Entrega: sin fecha, a confirmar" : "Delivery: no date, to confirm"), notes });
  };
  return <div className="flex flex-col gap-3">
    <div className="flex gap-2 flex-wrap">{samples.map((s, i) => <button key={i} onClick={() => { setIdx(i); setOrder(null); }} className={`chip ${idx === i && !custom ? "!bg-[#c9f2d4]" : ""}`}>{s.from}</button>)}</div>
    <div className="term" style={{ minHeight: 0, whiteSpace: "pre-wrap" }}>{es ? "De" : "From"}: {samples[idx].from}{"\n"}{custom || samples[idx].text}</div>
    <textarea value={custom} onChange={e => setCustom(e.target.value)} rows={2} placeholder={es ? "…o pega aquí tu propio correo de pedido" : "…or paste your own order email here"}
      style={{ background: "var(--papel)", border: "1px solid var(--linea)", borderRadius: 12, padding: "10px 14px", color: "var(--tinta)", width: "100%", font: "inherit", fontSize: ".92rem" }} />
    <button className="btn btn-negro btn-s" style={{ alignSelf: "flex-start" }} onClick={() => parse(custom || samples[idx].text, samples[idx].from)}>
      {es ? "Convertir en pedido a3ERP →" : "Turn into an a3ERP order →"}</button>
    {order && <div className="reveal" style={{ background: "var(--papel)", border: "1px solid var(--linea)", borderRadius: 16, padding: 16 }}>
      <p className="mono" style={{ fontSize: ".8rem", color: "var(--lila2)", fontWeight: 700 }}>{es ? "PEDIDO a3ERP · borrador" : "a3ERP ORDER · draft"}</p>
      <p style={{ marginTop: 8 }}><strong>{es ? "Cliente" : "Customer"}:</strong> {order.client} <span className="chip mono" style={{ fontSize: ".72rem" }}>{es ? "← remitente" : "← sender"}</span></p>
      <ul style={{ margin: "10px 0 0 18px", listStyle: "disc" }}>
        {order.items.map(([q, n], i) => <li key={i}><strong>{q} ×</strong> {n} <span className="chip mono" style={{ fontSize: ".72rem" }}>{es ? "← texto del correo" : "← email text"}</span></li>)}
      </ul>
      <p style={{ marginTop: 10 }}>{order.date}</p>
      {order.notes.map(n => <p key={n} style={{ color: "var(--tinta2)", fontSize: ".92rem" }}>· {n}</p>)}
      <p style={{ marginTop: 10, color: "var(--tinta2)", fontSize: ".88rem" }}>{es ? "Demo en el navegador de cómo aplico la IA como herramienta, siempre con revisión humana antes de tocar el ERP." : "Browser demo of how I apply AI as a tool, always with human review before touching the ERP."}</p>
    </div>}
  </div>;
}

type Fmt = "xlsx" | "xls" | "csv";
function ConverterDemo({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const [fileName, setFileName] = useState("");
  const [rows, setRows] = useState<unknown[][] | null>(null);
  const [target, setTarget] = useState<Fmt>("csv");
  const [msg, setMsg] = useState("");
  const sample = es
    ? [["Cliente", "Artículo", "Cantidad", "Precio"], ["Comerciales García", "Tornillos M6 (caja)", 20, 4.5], ["Talleres Ruiz", "Aceite 10W40 (bidón)", 3, 38.9], ["Hotel Mirador", "Agua 1,5L (botella)", 40, 0.6]]
    : [["Customer", "Item", "Quantity", "Price"], ["García Trading", "M6 screws (box)", 20, 4.5], ["Ruiz Workshops", "10W40 oil (drum)", 3, 38.9], ["Mirador Hotel", "Water 1.5L (bottle)", 40, 0.6]];
  const load = async (f: File) => {
    try {
      const XLSX = await import("xlsx");
      const wb = f.name.toLowerCase().endsWith(".csv")
        ? XLSX.read((await f.text()).replace(/^\ufeff/, ""), { type: "string" })
        : XLSX.read(await f.arrayBuffer(), { type: "array" });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json<unknown[]>(ws, { header: 1 });
      setRows(data); setFileName(f.name);
      setMsg(es ? `${f.name}: ${data.length} filas leídas. Elige formato destino y descarga.` : `${f.name}: ${data.length} rows read. Pick a target format and download.`);
    } catch { setMsg(es ? "No pude leer ese archivo. Prueba con .xlsx, .xls o .csv." : "Could not read that file. Try .xlsx, .xls or .csv."); }
  };
  const convert = async () => {
    const XLSX = await import("xlsx");
    const data = rows ?? sample;
    const ws = XLSX.utils.aoa_to_sheet(data as never[][]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, es ? "Datos" : "Data");
    const base = (fileName || (es ? "ejemplo-pedidos" : "sample-orders")).replace(/\.(xlsx|xls|csv)$/i, "");
    if (target === "csv") {
      const csv = XLSX.utils.sheet_to_csv(ws);
      const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
      const a = document.createElement("a"); a.href = url; a.download = base + ".csv"; a.click(); URL.revokeObjectURL(url);
    } else {
      XLSX.writeFile(wb, base + "." + target, { bookType: target });
    }
    setMsg(es ? `Descargado ${base}.${target} · ${data.length} filas · convertido en tu navegador, sin subir nada.` : `Downloaded ${base}.${target} · ${data.length} rows · converted in your browser, nothing uploaded.`);
  };
  return <div className="flex flex-col gap-3">
    <label className="chip" style={{ cursor: "pointer", alignSelf: "flex-start" }}>
      📄 {fileName || (es ? "Sube un .xlsx, .xls o .csv" : "Upload an .xlsx, .xls or .csv")}
      <input type="file" accept=".xlsx,.xls,.csv" hidden onChange={e => e.target.files?.[0] && load(e.target.files[0])} />
    </label>
    <div className="term" style={{ minHeight: 0, overflowX: "auto" }}>
      {(rows ?? sample).slice(0, 5).map((r, i) => <div key={i}>{(r as unknown[]).join("  ·  ")}</div>)}
      {!rows && <div style={{ opacity: .65 }}>{es ? "(datos de ejemplo: pedidos)" : "(sample data: orders)"}</div>}
    </div>
    <div className="flex gap-2 flex-wrap items-center">
      <span style={{ fontWeight: 600 }}>{es ? "Convertir a" : "Convert to"}</span>
      {(["xlsx", "xls", "csv"] as Fmt[]).map(f => <button key={f} onClick={() => setTarget(f)} className={`chip mono ${target === f ? "!bg-[#c9f2d4]" : ""}`}>.{f}</button>)}
      <button className="btn btn-negro btn-s" onClick={convert}>{es ? "Descargar" : "Download"} ↓</button>
    </div>
    {msg && <p style={{ color: "var(--tinta2)", fontSize: ".92rem" }}>{msg}</p>}
    <p style={{ color: "var(--tinta2)", fontSize: ".88rem" }}>{es ? "Conversión real con SheetJS, en cualquier dirección: xlsx ⇄ xls ⇄ csv. Tu archivo no sale del navegador." : "Real conversion with SheetJS, any direction: xlsx ⇄ xls ⇄ csv. Your file never leaves the browser."}</p>
  </div>;
}

function AutomationDemo({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const presets = es
    ? ["Cada lunes avísame de clientes sin comprar en 60 días", "Cuando un artículo baje de 10 unidades, crea un aviso de compra", "Cada mañana resume los pedidos pendientes de servir"]
    : ["Every Monday, tell me about customers who haven't bought in 60 days", "When an item drops below 10 units, create a purchase alert", "Every morning, summarise orders pending delivery"];
  const [phrase, setPhrase] = useState(presets[0]);
  const [flow, setFlow] = useState<null | { nodes: [string, string][]; result: string }>(null);
  const build = () => {
    const p = phrase.toLowerCase();
    const trigger = /lunes|monday/.test(p) ? (es ? "Cada lunes · 08:00" : "Every Monday · 08:00")
      : /mañana|morning/.test(p) ? (es ? "Cada mañana · 07:30" : "Every morning · 07:30")
      : /cuando|when/.test(p) ? (es ? "Al cambiar el stock" : "When stock changes")
      : (es ? "Programado" : "Scheduled");
    const query = /cliente|customer/.test(p) ? "SELECT cliente, MAX(fecha) FROM pedidos GROUP BY cliente"
      : /artículo|item|stock|unidades|units/.test(p) ? "SELECT artículo, stock FROM almacén"
      : "SELECT * FROM pedidos WHERE estado = 'pendiente'";
    const cond = /60/.test(p) ? (es ? "Sin comprar hace > 60 días" : "No purchase in > 60 days")
      : /10/.test(p) ? (es ? "Stock < 10 unidades" : "Stock < 10 units")
      : (es ? "Hay resultados" : "There are results");
    const result = /cliente|customer/.test(p)
      ? (es ? "Simulación: 7 clientes cumplen la condición (García, Ruiz, Mirador…). Aviso listo para enviar." : "Simulation: 7 customers match (García, Ruiz, Mirador…). Alert ready to send.")
      : /artículo|item|stock|unidades|units/.test(p)
      ? (es ? "Simulación: 4 artículos bajo mínimo. Aviso de compra creado." : "Simulation: 4 items below minimum. Purchase alert created.")
      : (es ? "Simulación: 12 pedidos pendientes, 3 urgentes. Resumen listo." : "Simulation: 12 pending orders, 3 urgent. Summary ready.");
    setFlow({ nodes: [[es ? "Disparador" : "Trigger", trigger], [es ? "Consulta" : "Query", query], [es ? "Condición" : "Condition", cond], [es ? "Aviso" : "Alert", es ? "Correo / mensaje con el resultado" : "Email / message with the result"]], result });
  };
  return <div className="flex flex-col gap-3">
    <div className="flex gap-2 flex-wrap">{presets.map(p => <button key={p} onClick={() => { setPhrase(p); setFlow(null); }} className={`chip ${phrase === p ? "!bg-[#c9f2d4]" : ""}`} style={{ textAlign: "left" }}>{p}</button>)}</div>
    <input type="text" value={phrase} onChange={e => setPhrase(e.target.value)} aria-label={es ? "Frase de automatización" : "Automation phrase"} />
    <button className="btn btn-negro btn-s" style={{ alignSelf: "flex-start" }} onClick={build}>{es ? "Construir automatización →" : "Build automation →"}</button>
    {flow && <div className="reveal flex flex-col gap-2">
      {flow.nodes.map(([k, v], i) => <div key={k} className="flex items-center gap-3">
        <span className="chip mono" style={{ minWidth: 104, justifyContent: "center", background: ["#8ec5ff", "#ffe066", "#ff9fd0", "#8fe3a8"][i] }}>{k}</span>
        <span className="mono" style={{ fontSize: ".85rem", overflowWrap: "anywhere" }}>{v}</span>
        {i < flow.nodes.length - 1 && <span aria-hidden>↓</span>}
      </div>)}
      <p style={{ color: "var(--tinta2)", fontSize: ".92rem" }}>{flow.result}</p>
      <p style={{ color: "var(--tinta2)", fontSize: ".88rem" }}>{es ? "Demo en el navegador; así uso la IA como herramienta en mi día a día: quitarme de encima lo repetitivo." : "Browser demo; this is how I use AI as a tool day to day: taking repetitive work off my plate."}</p>
    </div>}
  </div>;
}

function Lab({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const card = "lab-ficha";
  const head = (tech: string, title: string, desc: string) => <div>
    <code className="mono text-sm bg-[#19171c] text-[#c9f2d4] px-2 py-1 rounded-lg">{tech}</code>
    <h3 className="display" style={{ fontSize: "1.35rem", marginTop: 12 }}>{title}</h3>
    <p className="mt-2 text-[#626268]">{desc}</p></div>;
  return <div className="lab-grid">
    <div className={card} data-revelar>{head(es ? "Correo → a3ERP" : "Email → a3ERP", es ? "De un correo a un pedido" : "From an email to an order",
      es ? "Elige un correo de cliente y conviértelo en pedido estructurado, campo a campo." : "Pick a customer email and turn it into a structured order, field by field.")}
      <EmailOrderDemo locale={locale} /></div>
    <div className={card} data-revelar style={{ ["--retraso" as never]: ".08s" }}>{head("XLSX ⇄ XLS ⇄ CSV", es ? "Conversor de formatos" : "Format converter",
      es ? "Sube una hoja de cálculo y descárgala en otro formato. De verdad, aquí mismo." : "Upload a spreadsheet and download it in another format. For real, right here.")}
      <ConverterDemo locale={locale} /></div>
    <div className={card} data-revelar style={{ ["--retraso" as never]: ".16s" }}>{head(es ? "Frase → flujo" : "Sentence → flow", es ? "Automatizaciones desde una frase" : "Automations from a sentence",
      es ? "Describe la tarea repetitiva y mira el flujo que la haría sola." : "Describe the repetitive task and see the flow that would do it alone.")}
      <AutomationDemo locale={locale} /></div>
  </div>;
}

const mascots = {
  square: (size: number) => (
    <svg className="mascota" width={size} height={size * 1.25} viewBox="0 0 100 125" aria-hidden>
      <path className="m-saluda" style={{ transformOrigin: "18px 45px" }} d="M18 45 Q4 38 6 24"/><path d="M82 45 Q96 52 94 66" stroke="#19171c" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <rect x="18" y="8" width="64" height="64" rx="10" fill="#8ec5ff" stroke="#19171c" strokeWidth="4"/>
      <g className="m-ojo"><circle cx="38" cy="38" r="9" fill="#fff" stroke="#19171c" strokeWidth="3.5"/></g><g className="m-ojo"><circle cx="62" cy="38" r="9" fill="#fff" stroke="#19171c" strokeWidth="3.5"/></g>
      <circle cx="38" cy="39" r="3.5" className="m-pupila" fill="#19171c"/><circle cx="62" cy="39" r="3.5" className="m-pupila" fill="#19171c"/>
      <path d="M42 56 Q50 62 58 56" stroke="#19171c" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      <path className="m-pierna" style={{ transformOrigin: "38px 72px" }} d="M38 72 V112 M30 112 H46"/><path className="m-pierna m-pierna-b" style={{ transformOrigin: "62px 72px" }} d="M62 72 V112 M54 112 H70" stroke="#19171c" strokeWidth="4" strokeLinecap="round"/>
    </svg>),
  circle: (size: number) => (
    <svg className="mascota" width={size} height={size * 1.3} viewBox="0 0 100 130" aria-hidden style={{ animationDelay: ".6s" }}>
      <path d="M84 58 Q98 66 95 80" stroke="#19171c" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <circle cx="50" cy="42" r="36" fill="#ffe066" stroke="#19171c" strokeWidth="4"/>
      <g className="m-ojo"><circle cx="38" cy="38" r="9" fill="#fff" stroke="#19171c" strokeWidth="3.5"/></g><g className="m-ojo"><circle cx="62" cy="38" r="9" fill="#fff" stroke="#19171c" strokeWidth="3.5"/></g>
      <circle cx="38" cy="39" r="3.5" className="m-pupila" fill="#19171c"/><circle cx="62" cy="39" r="3.5" className="m-pupila" fill="#19171c"/>
      <path d="M42 56 Q50 62 58 56" stroke="#19171c" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      <path className="m-pierna" style={{ transformOrigin: "38px 78px" }} d="M38 78 V118 M30 118 H46"/><path className="m-pierna m-pierna-b" style={{ transformOrigin: "62px 78px" }} d="M62 78 V118 M54 118 H70" stroke="#19171c" strokeWidth="4" strokeLinecap="round"/>
    </svg>),
  triangle: (size: number) => (
    <svg className="mascota" width={size} height={size * 1.25} viewBox="0 0 100 125" aria-hidden style={{ animationDelay: "1.1s" }}>
      <path className="m-saluda" style={{ transformOrigin: "22px 52px" }} d="M22 52 Q6 44 8 28"/><path d="M80 60 Q94 68 92 82" stroke="#19171c" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <path d="M50 8 L90 78 H10 Z" fill="#ff9fd0" stroke="#19171c" strokeWidth="4" strokeLinejoin="round"/>
      <g className="m-ojo"><circle cx="40" cy="52" r="8" fill="#fff" stroke="#19171c" strokeWidth="3.5"/></g><g className="m-ojo"><circle cx="60" cy="52" r="8" fill="#fff" stroke="#19171c" strokeWidth="3.5"/></g>
      <circle cx="40" cy="53" r="3" className="m-pupila" fill="#19171c"/><circle cx="60" cy="53" r="3" className="m-pupila" fill="#19171c"/>
      <path d="M44 66 Q50 71 56 66" stroke="#19171c" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      <path className="m-pierna" style={{ transformOrigin: "38px 78px" }} d="M38 78 V112 M30 112 H46"/><path className="m-pierna m-pierna-b" style={{ transformOrigin: "62px 78px" }} d="M62 78 V112 M54 112 H70" stroke="#19171c" strokeWidth="4" strokeLinecap="round"/>
    </svg>),
};

const demoBg = ["#b593ff", "#ffd66b", "#ffab6b", "#8fe3a8"];
const numColors = ["#ff6b5c", "#ffd66b", "#ffab6b", "#a27bff"];

export default function Portfolio({ locale }: { locale: Locale }) {
  const c = t[locale];
  const es = locale === "es";
  const [step, setStep] = useState(2);
  const [dark, setDark] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const y = scrollY; setScrolled(y > 24);
      const h = document.documentElement.scrollHeight - innerHeight;
      setProgress(h > 0 ? Math.min(1, y / h) : 0);
    };
    onScroll(); addEventListener("scroll", onScroll, { passive: true });
    const obs = new IntersectionObserver(es2 => {
      es2.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ["sobre-mi","proyectos","laboratorio","trayectoria","contacto"].forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => { removeEventListener("scroll", onScroll); obs.disconnect(); };
  }, []);

  /* Animaciones de entrada, botones magnéticos, titular cinético y pupilas */
  useEffect(() => {
    document.documentElement.dataset.revealReady = "1";
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (quieto) document.querySelector<HTMLVideoElement>("[data-avatar-video]")?.pause();
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visto"); obs.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    document.querySelectorAll("[data-revelar]").forEach(el => obs.observe(el));
    if (quieto || !matchMedia("(hover: hover) and (pointer: fine)").matches)
      return () => obs.disconnect();
    const imanes = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetico]"));
    const moverIman = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement; const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / r.width;
      const y = (e.clientY - r.top - r.height / 2) / r.height;
      el.style.transform = `translate(${x * 10}px, ${y * 8}px)`;
    };
    const soltarIman = (e: PointerEvent) => { (e.currentTarget as HTMLElement).style.transform = ""; };
    imanes.forEach(el => { el.addEventListener("pointermove", moverIman); el.addEventListener("pointerleave", soltarIman); });
    const letras = Array.from(document.querySelectorAll<HTMLElement>("[data-cinetico] .k"));
    let raf = 0;
    const mover = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        letras.forEach(k => {
          const r = k.getBoundingClientRect();
          const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
          const f = Math.max(0, 1 - d / 220);
          k.style.transform = f > 0 ? `translateY(${-14 * f}px) scale(${1 + .12 * f})` : "";
        });
        document.querySelectorAll<SVGCircleElement>(".m-pupila").forEach(pup => {
          const r = pup.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
          const m = Math.min(2.2, Math.hypot(dx, dy) / 60) || 0;
          const a = Math.atan2(dy, dx);
          pup.style.transform = `translate(${Math.cos(a) * m}px, ${Math.sin(a) * m}px)`;
        });
      });
    };
    const saltar = (e: Event) => { const k = e.currentTarget as HTMLElement; k.classList.remove("salta"); void k.offsetWidth; k.classList.add("salta"); };
    letras.forEach(k => k.addEventListener("pointerenter", saltar));
    addEventListener("pointermove", mover, { passive: true });
    return () => { obs.disconnect(); cancelAnimationFrame(raf); removeEventListener("pointermove", mover);
      imanes.forEach(el => { el.removeEventListener("pointermove", moverIman); el.removeEventListener("pointerleave", soltarIman); });
      letras.forEach(k => k.removeEventListener("pointerenter", saltar)); };
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; }, [dark]);
  useEffect(() => {
    const f = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); document.getElementById("proyectos")?.scrollIntoView({ behavior: "smooth" }); } };
    addEventListener("keydown", f); return () => removeEventListener("keydown", f);
  }, []);
  const timeline = es ? [
    ["2022 – 2024", "IES Ribera del Tajo", "Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM), en Talavera de la Reina. Proyecto final: AgroTrueque.", ["DAM", "PHP", "MySQL"]],
    ["Sep 2024 – Dic 2024", "Informática MAIS", "Prácticas como desarrollador de software: módulo de comandas en Java para móviles dentro de un ERP de restauración.", ["Java", "ERP"]],
    ["Jun 2025 – Actualidad", "Pool Informático · Grupo iUNiS", "Programador junior: integraciones bidireccionales con a3ERP en C#/.NET, DLL personalizadas, vistas SQL, logging y APIs.", ["C#", ".NET", "a3ERP", "SQL Server"]],
  ] : [
    ["2022 – 2024", "IES Ribera del Tajo", "Higher vocational degree in Multiplatform Application Development (DAM), in Talavera de la Reina. Final project: AgroTrueque.", ["DAM", "PHP", "MySQL"]],
    ["Sep 2024 – Dec 2024", "Informática MAIS", "Software development internship: a mobile order-taking module in Java inside a hospitality ERP.", ["Java", "ERP"]],
    ["Jun 2025 – Present", "Pool Informático · Grupo iUNiS", "Junior developer: bidirectional a3ERP integrations in C#/.NET, custom DLLs, SQL views, logging and APIs.", ["C#", ".NET", "a3ERP", "SQL Server"]],
  ];
  const ids = ["sobre-mi", "proyectos", "laboratorio", "trayectoria", "contacto"];
  return <main>
    <header className={`nav ${scrolled ? "nav-mini" : ""}`}>
      <div className="wrap nav-fila">
        <a href="#inicio" className="marca"><span className="logo" aria-hidden><i /><i /><i /></span>cesaralameda</a>
        <nav className="nav-links" aria-label="Principal">{c.nav.map((n, i) => <a key={n} href={"#" + ids[i]} className={active === ids[i] ? "nav-activo" : ""} aria-current={active === ids[i] ? "true" : undefined}>{n}</a>)}</nav>
        <div className="flex items-center gap-2">
          <button className="search-btn" onClick={() => document.getElementById("proyectos")?.scrollIntoView({ behavior: "smooth" })}>⌕ {es ? "Buscar" : "Search"} <kbd>Ctrl K</kbd></button>
          <a className="icon-btn" href={es ? "../en/" : "../es/"} aria-label={es ? "English" : "Español"}>{es ? "EN" : "ES"}</a>
          <button className="icon-btn" onClick={e => {
            const cambiar = () => setDark(d => !d);
            const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
            if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) { cambiar(); return; }
            const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
            document.documentElement.style.setProperty("--tx", (r.left + r.width / 2) + "px");
            document.documentElement.style.setProperty("--ty", (r.top + r.height / 2) + "px");
            document.documentElement.classList.add("tema-cambiando");
            doc.startViewTransition(() => flushSync(cambiar)).finished.finally(() => document.documentElement.classList.remove("tema-cambiando"));
          }} aria-label={es ? "Tema" : "Theme"}>{dark ? "☀" : "☾"}</button>
          <a className="btn btn-negro nav-cta" href="#contacto" data-magnetico><Rodillo>{es ? "Hablemos" : "Let's talk"}</Rodillo></a>
          <button className="icon-btn md:!hidden" onClick={() => setMenu(m => !m)} aria-label="Menú">☰</button>
        </div>
      </div>
      {menu && <nav className="wrap pb-4 flex flex-col gap-1 md:hidden menu-movil" style={{ background: "var(--vidrio)" }}>{c.nav.map((n, i) => <a key={n} href={"#" + ids[i]} onClick={() => setMenu(false)} style={{ ["--i" as never]: i }} className={`py-2 font-semibold ${active === ids[i] ? "nav-activo-movil" : ""}`}>{n}</a>)}</nav>}
      <div className="nav-progreso" style={{ transform: `scaleX(${progress})` }} aria-hidden />
    </header>

    <section id="inicio" className="hero">
      <div className="hero-fondo" aria-hidden />
      <div className="wrap hero-centro">
        <div style={{ height: 0, position: "relative", width: "min(900px,100%)" }}>
          <span className="hidden sm:block" style={{ position: "absolute", left: "24%", top: -34 }}>{mascots.square(84)}</span>
        </div>
        <h1 className="hero-titulo" data-cinetico data-revelar>{es ? <><Cinetica>Backend en</Cinetica><br /><Cinetica>m</Cinetica>{mascots.circle(96)}<Cinetica>vimiento.</Cinetica></> : <><Cinetica>Backend in</Cinetica><br /><Cinetica>m</Cinetica>{mascots.circle(96)}<Cinetica>tion.</Cinetica></>}<span className="hidden sm:inline-block" style={{ marginLeft: 18, verticalAlign: "baseline" }}>{mascots.triangle(92)}</span></h1>
        <p className="hero-bajada" data-revelar style={{ ["--retraso" as never]: ".08s" }}>{c.hero}</p>
        <div className="flex flex-wrap justify-center gap-3" data-revelar style={{ marginTop: 24, ["--retraso" as never]: ".16s" }}>
          <a href="#proyectos" className="btn btn-lila btn-xl" data-magnetico><Rodillo>{c.viewProjects}</Rodillo></a>
          <button className="btn btn-xl" onClick={() => document.getElementById("laboratorio")?.scrollIntoView({ behavior: "smooth" })}>{es ? "Buscar" : "Search"} <kbd>Ctrl K</kbd></button>
        </div>
        <p data-revelar style={{ marginTop: 28, color: "var(--tinta2)", fontSize: "1.05rem", ["--retraso" as never]: ".24s" }}><strong style={{ color: "var(--tinta)" }}>{c.count}</strong> {c.countText}</p>
      </div>
    </section>

    <section id="sobre-mi" className="seccion">
      <div className="wrap sobre">
        <div className="sobre-esc" data-revelar>
          <span className="pill mono sobre-flota" style={{ top: 22, left: 22, background: "var(--azul)", color: "#19171c" }}>C# · .NET</span>
          <span className="pill mono sobre-flota" style={{ top: 22, right: 22, background: "var(--amarillo)", color: "#19171c", animationDelay: ".7s" }}>a3ERP ⇄ SQL</span>
          <span className="pill mono sobre-flota" style={{ bottom: 74, right: 22, background: "var(--rosa)", color: "#19171c", animationDelay: "1.2s" }}>{es ? "IA · Claude Code" : "AI · Claude Code"}</span>
          <video className="sobre-avatar" data-avatar-video src={`${basePath}/avatar-tecleando.mp4`} poster={`${basePath}/avatar-tecleando.webp`} width={720} height={720} autoPlay muted loop playsInline preload="metadata" aria-label={es ? "Avatar 3D de César tecleando" : "3D avatar of César typing"} />
          <span className="pill" style={{ position: "absolute", zIndex: 2, bottom: 22, left: "50%", transform: "translateX(-50%)", background: "var(--papel)", boxShadow: "0 8px 24px -10px rgb(20 16 30/.25)", whiteSpace: "nowrap" }}><strong>César Alameda</strong>&nbsp;· Madrid</span>
        </div>
        <div data-revelar style={{ ["--retraso" as never]: ".1s" }}>
          <p className="eyebrow">{c.aboutEyebrow}</p>
          <h2 className="h1">{c.aboutTitle}</h2>
          <p className="par">{c.about}</p>
          <p className="par">{c.about2}</p>
          <div className="sobre-resumen">
            <span><strong>{es ? "Rol" : "Role"}</strong>{es ? "Backend e integraciones a3ERP" : "Backend & a3ERP integrations"}</span>
            <span><strong>Stack</strong>C# · .NET · SQL Server · Java</span>
            <span><strong>{es ? "Herramientas" : "Tools"}</strong>{es ? "Git, Visual Studio, Docker, Claude Code" : "Git, Visual Studio, Docker, Claude Code"}</span>
          </div>
          <dl className="sobre-datos">
            <div><dt>{c.work}</dt><dd>{c.workVal}</dd></div>
            <div><dt>{c.base}</dt><dd>{c.baseVal}</dd></div>
          </dl>
          <div className="sobre-numeros">{c.stats.map(([n, l]) => <div key={l} className="numero"><Contador valor={+n} /><span>{l}</span></div>)}</div>
          <div className="flex flex-wrap gap-2" style={{ marginTop: 20 }}>{skills[locale].map(s => <span key={s} className="chip">{s}</span>)}</div>
        </div>
      </div>
    </section>


    <section id="proyectos" className="seccion">
      <div className="wrap">
        <div className="cabeza cabeza-centro" data-revelar>
          <p className="eyebrow" style={{ justifyContent: "center" }}>{es ? "Proyectos destacados" : "Featured projects"}</p>
          <h2 className="h1">{es ? "No son capturas. Pruébalos aquí mismo" : "Not screenshots. Try them right here"}</h2>
          <p>{es ? "Cada demo corre en tu navegador con la misma idea del trabajo o proyecto real." : "Each demo runs in your browser with the same idea as the real work or project."}</p>
        </div>
        {c.projects.map((p, i) => { const Demo = demos[i]; return <article key={p.n} id={"p" + p.n} className={i === 3 ? "destacado destacado-compacto" : "destacado"}>
          <div className="dest-cabeza" data-revelar>
            <div>
              <p className="eyebrow"><span className="num" style={{ background: numColors[i], color: "#19171c" }}>{p.n}</span>{p.kind}<span className="estado"><i />{p.status}</span></p>
              <h3 className="dest-nombre">{p.title}</h3>
            </div>
            <div>
              <p className="dest-desc">{p.desc}</p>
              <div className="flex flex-wrap gap-2" style={{ marginTop: 20 }}>
                {"repo" in p
                  ? <a className="btn btn-negro btn-s" href={p.repo} target="_blank" rel="noreferrer" data-magnetico><Rodillo>GitHub ↗</Rodillo></a>
                  : <span className="chip">🔒 {es ? "Código privado de empresa · la demo es una simulación" : "Private company code · the demo is a simulation"}</span>}
              </div>
            </div>
          </div>
          <div className="bento" data-revelar style={{ ["--retraso" as never]: ".08s" }}>
            <div className="bento-demo" style={{ background: demoBg[i] }}>
              <div style={{ background: "var(--papel)", borderRadius: 20, padding: "clamp(18px,2.5vw,28px)", boxShadow: "0 30px 70px -24px rgb(20 16 30/.3)" }}>
                <Demo locale={locale} />
              </div>
            </div>
            <div className="bento-dificil"><small>{c.hard}</small><h4>{p.hardTitle}</h4><p>{p.hard}</p></div>
            <div className="bento-stack"><span>{c.madeWith}</span><div className="flex flex-wrap gap-2">{p.tech.map(x => <span key={x} className="chip">{x}</span>)}</div></div>
          </div>
        </article>; })}
      </div>
    </section>

    <section id="laboratorio" className="seccion">
      <div className="wrap">
        <div className="cabeza" data-revelar>
          <p className="eyebrow">{c.labEyebrow}</p>
          <h2 className="h1">{c.labTitle}</h2>
          <p>{c.labText}</p>
        </div>
        <Lab locale={locale} />
      </div>
    </section>

    <section id="trayectoria" className="seccion">
      <div className="wrap">
        <div className="cabeza" data-revelar>
          <p className="eyebrow">{c.trajEyebrow}</p>
          <h2 className="h1">{c.trajTitle}</h2>
          <p>{c.trajText}</p>
        </div>
        <div className="card" data-revelar style={{ padding: "clamp(20px,3vw,36px)" }}>
          <div className="flex justify-between mono" style={{ fontSize: ".8rem", color: "var(--tinta2)" }}><span>2022</span><span><strong style={{ color: "var(--tinta)" }}>{step + 1}</strong> / {timeline.length}</span><span>{es ? "Actualidad" : "Present"}</span></div>
          <input type="range" min={0} max={timeline.length - 1} step={1} value={step} onChange={e => setStep(+e.target.value)} aria-label={c.trajEyebrow} style={{ marginTop: 14 }} />
          <div className="flex gap-2" style={{ marginTop: 10 }}>{timeline.map((_, i) => <button key={i} onClick={() => setStep(i)} className="chip" style={i === step ? { background: "var(--tinta)", color: "var(--papel)" } : undefined}>{["DAM", "MAIS", "Pool Informático"][i]}</button>)}</div>
          <div key={step} className="reveal" style={{ marginTop: 20 }}>
            <p className="mono" style={{ fontSize: ".85rem", color: "var(--lila2)", fontWeight: 700 }}>{timeline[step][0]}</p>
            <h3 className="display" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", marginTop: 6 }}>{timeline[step][1]}</h3>
            <p style={{ fontSize: "1.1rem", color: "var(--tinta2)", marginTop: 12, maxWidth: "62ch" }}>{timeline[step][2]}</p>
            <div className="flex flex-wrap gap-2" style={{ marginTop: 18 }}>{(timeline[step][3] as string[]).map(x => <span key={x} className="chip">{x}</span>)}</div>
          </div>
        </div>
      </div>
    </section>


    <section id="contacto" className="contacto">
      <div className="wrap" data-revelar>
        <p className="eyebrow" style={{ justifyContent: "center" }}>{c.contactEyebrow}</p>
        <h2 className="h1" style={{ fontSize: "clamp(3rem,8vw,6.5rem)" }}>{c.contactTitle}</h2>
        <p style={{ marginTop: 16, fontSize: "1.15rem", color: "var(--tinta2)", maxWidth: "52ch", marginInline: "auto" }}>{c.contactText}</p>
        <div className="flex flex-wrap justify-center gap-3" style={{ marginTop: 26 }}>
          <a className="btn btn-lila btn-xl" href="mailto:cesaralamedabarquillo@gmail.com" data-magnetico><Rodillo>{c.email}</Rodillo></a>
          <a className="btn btn-xl" href="https://linkedin.com/in/césar-alameda-barquillo-b059882b0" target="_blank" rel="noreferrer" data-magnetico><Rodillo>LinkedIn ↗</Rodillo></a>
          <a className="btn btn-xl" href="https://github.com/cesarAlameda" target="_blank" rel="noreferrer" data-magnetico><Rodillo>GitHub ↗</Rodillo></a>
        </div>
      </div>
    </section>

    <footer className="pie">
      <div className="wrap">
        <div className="pie-cols" data-revelar>
          <div>
            <p className="pie-lema">{es ? "Backend que conecta sistemas." : "Backend that connects systems."}</p>
            <p className="mono" style={{ marginTop: 12, color: "var(--tinta2)", fontSize: ".9rem" }}>Madrid, España</p>
          </div>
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
