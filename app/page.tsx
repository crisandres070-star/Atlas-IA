"use client";

import React, { ReactNode, useMemo, useState } from "react";
import {
  MessageSquare,
  Zap,
  Cpu,
  FileText,
  TrendingUp,
  Dog,
  Settings,
  ShoppingBag,
  MessageCircle,
  ArrowRight,
  Github,
  Linkedin,
  Twitter,
  X,
  Clock,
  BadgeCheck,
  DollarSign,
} from "lucide-react";

type ItemType = "service" | "product" | "demo";

type CardItem = {
  id: string;
  type: ItemType;
  title: string;
  subtitle?: string;
  icon: ReactNode;
  accent: "cyan" | "purple" | "yellow";
  summary: string;

  bullets: string[];
  includes: string[];
  timeframe: string;
  priceFrom: string;
  outcome: string;
};

// PON AQUÍ TU NÚMERO (SIN +). EJ: 56998765432
const WHATSAPP_NUMBER = "56955307960";

const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export default function Page() {
  const [openId, setOpenId] = useState<string | null>(null);

  const items: CardItem[] = useMemo(
    () => [
      // SERVICIOS
      {
        id: "srv-chat",
        type: "service",
        title: "Chat IA",
        subtitle: "Atención 24/7 + ventas",
        icon: <MessageSquare className="text-cyan-400" />,
        accent: "cyan",
        summary:
          "Asistente con la personalidad de tu marca que responde preguntas y deriva a WhatsApp cuando corresponde.",
        bullets: [
          "Responde preguntas frecuentes de tus clientes sin que tu equipo se sature.",
          "Entrenado con la información real de tu negocio (servicios, precios, políticas, horarios).",
          "Puede derivar a WhatsApp, formulario o agenda cuando el usuario necesita hablar con un humano.",
          "Ideal para pymes: clínicas, veterinarias, talleres, tiendas, inmobiliarias y servicios profesionales.",
        ],
        includes: [
          "Configuración del asistente + prompt profesional.",
          "Carga de información base (FAQ / servicios / horarios).",
          "Widget de chat para tu web.",
          "1 ronda de ajustes después de la entrega.",
        ],
        timeframe: "1 día (básico) · 1–2 días (pro).",
        priceFrom: "$199.000",
        outcome:
          "Tu negocio atiende 24/7, responde más rápido y convierte más consultas en clientes reales.",
      },
      {
        id: "srv-auto",
        type: "service",
        title: "Automatizaciones",
        subtitle: "Menos trabajo manual",
        icon: <Zap className="text-yellow-400" />,
        accent: "yellow",
        summary:
          "Conectamos tus herramientas para que los procesos se ejecuten solos: formularios, correos, registros y alertas.",
        bullets: [
          "Automatiza correos, leads, seguimiento y recordatorios a tus clientes.",
          "Flujos con lógica: si pasa X → hace Y (con IA si se requiere).",
          "Integración con Google Sheets, Notion, CRM, formularios web, etc.",
          "Ideal para ahorrar horas cada semana y reducir errores humanos.",
        ],
        includes: [
          "Diseño del flujo (mapa del proceso).",
          "Implementación + pruebas completas.",
          "Documentación simple de uso.",
          "1 ronda de ajustes post-entrega.",
        ],
        timeframe: "1–3 días.",
        priceFrom: "$249.000",
        outcome:
          "Procesos más rápidos, menos tareas repetitivas y más tiempo para vender o atender a tus clientes.",
      },
      {
        id: "srv-api",
        type: "service",
        title: "API & Integraciones",
        subtitle: "IA dentro de tu sistema",
        icon: <Cpu className="text-purple-400" />,
        accent: "purple",
        summary:
          "Integramos IA (OpenAI, Gemini, Llama, Groq) a tu web o sistema con endpoints, panel y lógica a medida.",
        bullets: [
          "Conexión con modelos IA para análisis, clasificación, resumen, chatbot, etc.",
          "Diseño de endpoints seguros con control de costos y registros básicos.",
          "Integración con tu sistema actual o con nuevas apps en la nube.",
          "Ideal para empresas que quieren IA integrada en su operación diaria.",
        ],
        includes: [
          "Arquitectura e integración IA.",
          "Endpoints + validaciones + logging básico.",
          "Deploy en Vercel (u otro hosting que uses).",
          "Soporte inicial tras la implementación.",
        ],
        timeframe: "3–7 días (según alcance).",
        priceFrom: "$499.000",
        outcome:
          "IA funcionando dentro de tu ecosistema con control, escalabilidad y mejoras futuras.",
      },

      // PRODUCTOS
      {
        id: "prd-docs",
        type: "product",
        title: "Atlas Docs IA",
        subtitle: "Analiza PDFs con IA",
        icon: <FileText size={40} />,
        accent: "cyan",
        summary:
          "Transforma contratos, manuales e informes en respuestas claras en segundos.",
        bullets: [
          "Subes un PDF y haces preguntas con contexto real del documento.",
          "Ideal para legal, RRHH, operaciones, soporte y documentación interna.",
          "Ahorra tiempo buscando información y reduce errores por interpretación.",
          "Puede escalar a múltiples documentos y bases internas (RAG).",
        ],
        includes: [
          "Versión web operativa.",
          "Entrada de PDFs y texto plano.",
          "Mejoras personalizadas para tu empresa.",
          "Opcional: integración con tu intranet o sistema interno.",
        ],
        timeframe: "Listo como demo · Adaptación a empresa en 1–7 días.",
        priceFrom: "Se cotiza según alcance",
        outcome:
          "Tu equipo encuentra respuestas en segundos sin tener que leer decenas de páginas.",
      },
      {
        id: "prd-fin",
        type: "product",
        title: "Finanzas IA",
        subtitle: "Control financiero inteligente",
        icon: <TrendingUp size={40} />,
        accent: "purple",
        summary:
          "Control de gastos, deudas y metas con IA para tomar decisiones más claras.",
        bullets: [
          "Registro simple de gastos, deudas y metas personales o de negocio.",
          "Insights con IA: recomendaciones, resúmenes y alertas clave.",
          "Reportes periódicos para ver tu evolución.",
          "Ideal para personas o pymes que quieren orden financiero real.",
        ],
        includes: [
          "MVP en desarrollo.",
          "Roadmap de funcionalidades futuras.",
          "Potencial de planes FREE/PRO.",
          "Escalable a app móvil más adelante.",
        ],
        timeframe: "En desarrollo (evolucionando por etapas).",
        priceFrom: "Próximamente",
        outcome:
          "Más control, menos estrés financiero y decisiones apoyadas en datos.",
      },

      // DEMOS / CASOS
      {
        id: "demo-vet",
        type: "demo",
        title: "Veterinaria",
        subtitle: "IA para atención y reservas",
        icon: <Dog />,
        accent: "cyan",
        summary:
          "Demo pensada para clínicas veterinarias: atención, orientación y agendamiento.",
        bullets: [
          "Responde dudas sobre servicios, horarios, hospitalización y exámenes.",
          "Puede derivar a WhatsApp para urgencias y agendamientos.",
          "Entrenado con protocolos básicos y contenido de la clínica.",
          "Se adapta al estilo de comunicación del centro veterinario.",
        ],
        includes: [
          "Chat IA entrenado.",
          "Secciones de servicios + preguntas frecuentes.",
          "CTA directo a WhatsApp o agenda.",
        ],
        timeframe: "1–2 días.",
        priceFrom: "$149.000",
        outcome:
          "Más consultas respondidas, mejor atención y más horas agendadas sin saturar al personal.",
      },
      {
        id: "demo-taller",
        type: "demo",
        title: "Taller Mecánico",
        subtitle: "IA para cotización y seguimiento",
        icon: <Settings />,
        accent: "yellow",
        summary:
          "Demo para talleres: recepción inteligente, orientación y seguimiento de clientes.",
        bullets: [
          "Recibe síntomas del vehículo y orienta el siguiente paso.",
          "Genera una pre-cotización orientativa según el problema.",
          "Deriva a WhatsApp con un resumen del caso para el mecánico.",
          "Permite automatizar recordatorios de mantención.",
        ],
        includes: [
          "Chat IA + formulario de contacto simple.",
          "Flujo de contacto con resumen automático.",
          "Opcional: panel de tickets.",
        ],
        timeframe: "2–4 días.",
        priceFrom: "$149.000",
        outcome:
          "Más orden en la recepción, menos tiempo perdido y mejor experiencia para el cliente.",
      },
      {
        id: "demo-tiendas",
        type: "demo",
        title: "Tiendas / E-Commerce",
        subtitle: "Recomendación + ventas",
        icon: <ShoppingBag />,
        accent: "purple",
        summary:
          "Demo para tiendas físicas y online que quieren vender más con un asistente de productos.",
        bullets: [
          "Responde dudas sobre productos, tallas, compatibilidad, envíos y cambios.",
          "Recomienda productos según necesidades del cliente.",
          "Deriva a compra directa o a WhatsApp con un carrito pre-armado.",
          "Reduce preguntas repetidas al equipo de ventas.",
        ],
        includes: [
          "Chat IA conectado a catálogo (versión simple).",
          "FAQs de envíos, cambios y devoluciones.",
          "CTA a compra o WhatsApp.",
        ],
        timeframe: "2–5 días.",
        priceFrom: "$199.000",
        outcome:
          "Más conversiones en tu tienda y menos carga para tu equipo de soporte.",
      },
    ],
    []
  );

  const activeItem = useMemo(
    () => items.find((i) => i.id === openId) ?? null,
    [items, openId]
  );

  return (
    <div className="min-h-screen bg-[#05070a] text-white selection:bg-cyan-500/30 font-sans overflow-x-hidden">
      {/* GLOWS */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-purple-500/10 blur-[120px]" />
      </div>

      {/* NAV */}
      <nav className="relative z-50 flex justify-between items-center px-8 py-6 backdrop-blur-md bg-black/20 border-b border-white/5 sticky top-0">
        <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent tracking-tighter">
          ATLAS IA
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
          <a href="#servicios" className="hover:text-cyan-400 transition-colors">
            Servicios
          </a>
          <a href="#productos" className="hover:text-cyan-400 transition-colors">
            Productos
          </a>
          <a href="#demos" className="hover:text-cyan-400 transition-colors">
            Demos
          </a>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative z-10 pt-20 pb-32 px-6 flex flex-col items-center text-center">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-bold uppercase tracking-widest">
          La Nueva Era de la Eficiencia
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight max-w-4xl bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
          Impulsa tu negocio con Inteligencia Artificial
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10">
          Diseñamos soluciones de IA a medida que transforman datos en decisiones
          y procesos manuales en flujos autónomos.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center items-center">
          <a
            href={whatsappLink(
              "Hola Atlas IA 👋 Quiero una solución de IA para mi negocio. ¿Me puedes orientar?"
            )}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 rounded-full font-bold hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all"
          >
            <MessageCircle size={20} /> WhatsApp
          </a>
          <a
            href="#servicios"
            className="w-full sm:w-auto flex items-center justify-center gap-2 border border-white/10 bg-white/5 backdrop-blur-sm px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all"
          >
            Ver Servicios <ArrowRight size={18} />
          </a>
        </div>
      </header>

      {/* SERVICIOS */}
      <section
        id="servicios"
        className="relative z-10 py-24 px-8 max-w-7xl mx-auto"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          Nuestros Servicios
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items
            .filter((i) => i.type === "service")
            .map((i) => (
              <ClickableCard
                key={i.id}
                onClick={() => setOpenId(i.id)}
                accent={i.accent}
                icon={i.icon}
                title={i.title}
                desc={i.summary}
              />
            ))}
        </div>
      </section>

      {/* PRODUCTOS */}
      <section id="productos" className="relative z-10 py-24 px-8 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center text-purple-300">
            Nuestros Productos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {items
              .filter((i) => i.type === "product")
              .map((i) => (
                <ClickableProductCard
                  key={i.id}
                  onClick={() => setOpenId(i.id)}
                  accent={i.accent}
                  title={i.title}
                  icon={i.icon}
                  desc={i.summary}
                />
              ))}
          </div>
        </div>
      </section>

      {/* DEMOS */}
      <section id="demos" className="relative z-10 py-24 px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-400 italic font-light">
          Casos de Uso Reales
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {items
            .filter((i) => i.type === "demo")
            .map((i) => (
              <ClickableDemoCard
                key={i.id}
                onClick={() => setOpenId(i.id)}
                icon={i.icon}
                label={i.title}
                text={i.summary}
              />
            ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section
        id="contacto"
        className="relative z-10 py-32 px-8 flex flex-col items-center text-center"
      >
        <div className="p-[1px] rounded-3xl bg-gradient-to-r from-cyan-500 to-purple-600 w-full max-w-4xl">
          <div className="bg-[#0a0f1e] rounded-[23px] py-16 px-8 backdrop-blur-xl">
            <h2 className="text-4xl font-bold mb-6">
              ¿Tu empresa está lista para el futuro?
            </h2>
            <p className="text-gray-400 mb-10 max-w-md mx-auto">
              Implementa IA hoy y lidera tu sector. Te respondo por WhatsApp con
              una propuesta clara, sin tecnicismos.
            </p>
            <a
              href={whatsappLink(
                "Hola Atlas IA 👋 Quiero cotizar una implementación. Mi negocio es: ____ y necesito: ____."
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-black px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform"
            >
              <MessageCircle size={18} />
              Contactar Ahora
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/5 py-12 px-8 flex flex-col items-center">
        <div className="flex gap-6 mb-8 text-gray-500">
          <Linkedin className="hover:text-cyan-400 cursor-pointer" />
          <Twitter className="hover:text-cyan-400 cursor-pointer" />
          <Github className="hover:text-cyan-400 cursor-pointer" />
        </div>
        <p className="text-gray-600 text-sm italic">
          © {new Date().getFullYear()} ATLAS IA. Todos los derechos reservados.
        </p>
      </footer>

      {/* MODAL */}
      <InfoModal
        open={!!activeItem}
        onClose={() => setOpenId(null)}
        item={activeItem}
      />
    </div>
  );
}

/* ====== SUBCOMPONENTES ====== */

type ClickCardProps = {
  icon: ReactNode;
  title: string;
  desc: string;
  accent: CardItem["accent"];
  onClick: () => void;
};

function accentBorder(accent: CardItem["accent"]) {
  if (accent === "cyan") return "hover:border-cyan-500/50";
  if (accent === "purple") return "hover:border-purple-500/50";
  return "hover:border-yellow-400/50";
}

function accentGlow(accent: CardItem["accent"]) {
  if (accent === "cyan") return "hover:shadow-[0_0_30px_rgba(34,211,238,0.18)]";
  if (accent === "purple") return "hover:shadow-[0_0_30px_rgba(168,85,247,0.18)]";
  return "hover:shadow-[0_0_30px_rgba(250,204,21,0.14)]";
}

function ClickableCard({ icon, title, desc, accent, onClick }: ClickCardProps) {
  return (
    <button
      onClick={onClick}
      className={`text-left p-8 rounded-3xl bg-white/5 border border-white/10 ${accentBorder(
        accent
      )} hover:bg-white/[0.08] transition-all group ${accentGlow(accent)}`}
    >
      <div className="mb-6 transform group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
      <div className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/70 group-hover:text-white">
        Ver detalles <ArrowRight size={14} />
      </div>
    </button>
  );
}

type ClickProductProps = {
  title: string;
  icon: ReactNode;
  desc: string;
  accent: CardItem["accent"];
  onClick: () => void;
};

function ClickableProductCard({
  title,
  icon,
  desc,
  accent,
  onClick,
}: ClickProductProps) {
  const border =
    accent === "cyan"
      ? "border-cyan-500/40 hover:border-cyan-500/70"
      : "border-purple-500/40 hover:border-purple-500/70";
  const glow =
    accent === "cyan"
      ? "hover:shadow-[0_0_40px_rgba(34,211,238,0.18)]"
      : "hover:shadow-[0_0_40px_rgba(168,85,247,0.18)]";

  return (
    <button
      onClick={onClick}
      className={`text-left p-10 rounded-[2rem] border-2 ${border} bg-gradient-to-br from-black/80 to-transparent backdrop-blur-md transition-all ${glow}`}
    >
      <div className="mb-6 text-white">{icon}</div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-gray-400 mb-6">{desc}</p>
      <div className="text-sm font-bold flex items-center gap-2 hover:gap-4 transition-all uppercase tracking-widest text-white/80">
        Explorar <ArrowRight size={16} />
      </div>
    </button>
  );
}

type ClickDemoProps = {
  icon: ReactNode;
  label: string;
  text: string;
  onClick: () => void;
};

function ClickableDemoCard({ icon, label, text, onClick }: ClickDemoProps) {
  return (
    <button
      onClick={onClick}
      className="text-left p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/40 hover:bg-white/[0.06] transition-all flex flex-col items-center text-center"
    >
      <div className="p-3 rounded-full bg-cyan-500/10 text-cyan-400 mb-4">
        {icon}
      </div>
      <span className="text-xs font-bold uppercase tracking-widest text-purple-300 mb-2">
        {label}
      </span>
      <p className="text-sm text-gray-500">{text}</p>
      <div className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-white/60">
        Ver detalles <ArrowRight size={14} />
      </div>
    </button>
  );
}

/* MODAL */

type ModalProps = {
  open: boolean;
  onClose: () => void;
  item: CardItem | null;
};

function InfoModal({ open, onClose, item }: ModalProps) {
  if (!open || !item) return null;

  const accent =
    item.accent === "cyan"
      ? "from-cyan-500 to-blue-600"
      : item.accent === "purple"
        ? "from-purple-500 to-fuchsia-600"
        : "from-yellow-400 to-amber-500";

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <div className="relative w-full max-w-3xl rounded-3xl border border-white/10 bg-[#0a0f1e] shadow-[0_0_60px_rgba(0,0,0,0.6)]">
        <div className="flex items-start justify-between gap-3 p-6 border-b border-white/5">
          <div className="flex items-start gap-4">
            <div className="mt-1 rounded-2xl bg-white/5 border border-white/10 p-3">
              {item.icon}
            </div>
            <div>
              <h3 className="text-2xl font-extrabold">{item.title}</h3>
              {item.subtitle && (
                <p className="mt-1 text-sm text-gray-400">{item.subtitle}</p>
              )}
              <p className="mt-3 text-sm text-gray-300">{item.summary}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl border border-white/10 bg-white/5 p-2 hover:bg-white/10 transition"
            aria-label="Cerrar"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5">
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-white/90">
                <BadgeCheck size={16} className="text-cyan-300" />
                ¿Qué hace?
              </div>
              <ul className="mt-3 space-y-2 text-sm text-gray-300">
                {item.bullets.map((b, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400/80" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-white/90">
                <BadgeCheck size={16} className="text-purple-300" />
                ¿Qué incluye?
              </div>
              <ul className="mt-3 space-y-2 text-sm text-gray-300">
                {item.includes.map((b, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-purple-400/80" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Clock size={18} className="text-cyan-300 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400">
                    Tiempo estimado
                  </p>
                  <p className="text-sm text-gray-200 font-semibold">
                    {item.timeframe}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <DollarSign size={18} className="text-purple-300 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400">
                    Precio
                  </p>
                  <p className="text-sm text-gray-200 font-semibold">
                    {item.priceFrom}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                <p className="text-xs uppercase tracking-widest text-gray-400">
                  Resultado
                </p>
                <p className="mt-2 text-sm text-gray-200">{item.outcome}</p>
              </div>

              <a
                href={whatsappLink(
                  `Hola Atlas IA 👋 Me interesa: ${item.title}. Mi negocio es: _____. Quiero: _____.`
                )}
                target="_blank"
                rel="noreferrer"
                className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-bold text-sm text-black bg-gradient-to-r ${accent} hover:brightness-110 transition`}
              >
                <MessageCircle size={18} />
                Cotizar por WhatsApp
              </a>

              <button
                onClick={onClose}
                className="w-full rounded-full px-5 py-3 font-bold text-sm border border-white/10 bg-white/5 hover:bg-white/10 transition text-white"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-transparent blur-2xl" />
      </div>
    </div>
  );
}