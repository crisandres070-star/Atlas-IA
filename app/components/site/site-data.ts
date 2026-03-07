import type { LucideIcon } from "lucide-react";
import {
    Bot,
    Cpu,
    Globe2,
    Layers3,
    LayoutDashboard,
    Mail,
    MapPin,
    MessageCircle,
    PenTool,
    Rocket,
    Search,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

export type Accent = "cyan" | "blue" | "violet";

export type NavItem = {
    label: string;
    href: string;
};

export type HeroPillar = {
    label: string;
    progress: number;
};

export type HeroMetric = {
    value: string;
    label: string;
};

export type Service = {
    icon: LucideIcon;
    title: string;
    description: string;
    tag: string;
    accent: Accent;
    points: string[];
    note: string;
    imageSrc: string;
    imageAlt: string;
};

export type PortfolioItem = {
    title: string;
    description: string;
    category: string;
    accent: Accent;
    previewTitle: string;
    previewTags: string[];
    metrics: string[];
    imageSrc: string;
    imageAlt: string;
};

export type VisualAsset = {
    src: string;
    alt: string;
};

export type Brand = {
    name: string;
    tagline: string;
    iconSrc: string;
    iconAlt: string;
    horizontalLogoSrc: string;
    horizontalLogoAlt: string;
    fullLogoSrc: string;
    fullLogoAlt: string;
    footerMotto: string;
    footerDescription: string;
};

export const brand: Brand = {
    name: "Atlas IA",
    tagline: "Agencia de software, web e inteligencia artificial",
    iconSrc: "/branding/atlas-ia-icon.png",
    iconAlt: "Icono Atlas IA",
    horizontalLogoSrc: "/branding/atlas-ia-logo-horizontal.png",
    horizontalLogoAlt: "Logo horizontal Atlas IA",
    fullLogoSrc: "/branding/atlas-ia-logo-full.png",
    fullLogoAlt: "Logo completo Atlas IA",
    footerMotto: "Moderniza tu negocio.",
    footerDescription:
        "Creamos activos digitales de alto nivel para empresas y emprendedores que quieren vender mejor, automatizar procesos y escalar con tecnología.",
};

export type ProcessStep = {
    icon: LucideIcon;
    title: string;
    description: string;
};

export type Highlight = {
    icon: LucideIcon;
    title: string;
    description: string;
};

export type ContactMethod = {
    icon: LucideIcon;
    label: string;
    value: string;
    note: string;
    href?: string;
    external?: boolean;
};

export const navItems: NavItem[] = [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Portafolio", href: "#portafolio" },
    { label: "Proceso", href: "#proceso" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Contacto", href: "#contacto" },
];

export const heroTags = [
    "Dirección visual de alto nivel",
    "Arquitectura preparada para crecer",
    "IA aplicada a negocio real",
];

export const heroPillars: HeroPillar[] = [
    { label: "Experiencias web premium", progress: 92 },
    { label: "Procesos automatizados con IA", progress: 84 },
    { label: "Software personalizado escalable", progress: 88 },
];

export const heroMetrics: HeroMetric[] = [
    { value: "Narrativa", label: "Jerarquía y propuesta de valor claras" },
    { value: "Ingeniería", label: "Base moderna, limpia y profesional" },
    { value: "Escala", label: "Preparado para crecer hacia software y SaaS" },
];

export const heroVisual: VisualAsset = {
    src: "/images/atlas/hero-command-center.svg",
    alt: "Mockup premium de dashboard y sistema tecnológico para Atlas IA",
};

export const ctaVisual: VisualAsset = {
    src: "/images/atlas/cta-network.svg",
    alt: "Visual tecnológico con nodos, datos y paneles para el cierre comercial de Atlas IA",
};

export const services: Service[] = [
    {
        icon: Globe2,
        title: "Desarrollo Web",
        description:
            "Páginas web modernas, rápidas y profesionales para marcas, negocios y empresas.",
        tag: "Presencia digital premium",
        accent: "cyan",
        points: [
            "Narrativa clara para vender con confianza.",
            "Experiencia visual sólida en desktop y mobile.",
            "Base técnica lista para SEO, analítica y evolución.",
        ],
        note: "Ideal para marcas, empresas y servicios que necesitan verse a otro nivel.",
        imageSrc: "/images/atlas/service-web.svg",
        imageAlt: "Mockup visual de una interfaz web premium para desarrollo web",
    },
    {
        icon: Bot,
        title: "Automatización con IA",
        description:
            "Soluciones inteligentes para optimizar tareas, mejorar procesos y aumentar productividad.",
        tag: "Operación más eficiente",
        accent: "blue",
        points: [
            "Reducción de trabajo manual y tiempos operativos.",
            "Flujos conectados entre formularios, CRM y canales de contacto.",
            "Automatización enfocada en ahorro, orden y conversión.",
        ],
        note: "Pensado para empresas que quieren operar mejor sin sumar fricción.",
        imageSrc: "/images/atlas/service-automation.svg",
        imageAlt: "Visual de automatización inteligente con nodos y flujos conectados",
    },
    {
        icon: LayoutDashboard,
        title: "Software Personalizado",
        description:
            "Sistemas, dashboards y plataformas diseñadas a medida según las necesidades de tu negocio.",
        tag: "Arquitectura a medida",
        accent: "violet",
        points: [
            "Paneles, sistemas internos y herramientas de gestión.",
            "Lógica alineada a procesos reales del negocio.",
            "Arquitectura clara para mantener, ampliar e integrar.",
        ],
        note: "Para operaciones que necesitan una solución propia, no una plantilla genérica.",
        imageSrc: "/images/atlas/service-software.svg",
        imageAlt: "Dashboard visual para software personalizado y sistemas empresariales",
    },
    {
        icon: Rocket,
        title: "Desarrollo SaaS",
        description:
            "Construimos productos digitales escalables orientados a suscripción, automatización y crecimiento.",
        tag: "Producto listo para crecer",
        accent: "cyan",
        points: [
            "Diseño de producto con criterio comercial y técnico.",
            "Módulos listos para evolucionar por etapas.",
            "Base pensada para escalabilidad, métricas y recurrencia.",
        ],
        note: "Una base seria para lanzar, validar y escalar futuros productos digitales.",
        imageSrc: "/images/atlas/service-saas.svg",
        imageAlt: "Interfaz analítica para un producto SaaS escalable",
    },
];

export const portfolioItems: PortfolioItem[] = [
    {
        title: "Web Startup Moderna",
        description:
            "Landing orientada a conversión para presentar un producto digital con narrativa clara, visual poderosa y llamados a la acción precisos.",
        category: "Landing / Startup",
        accent: "cyan",
        previewTitle: "Lanzamiento de producto con foco comercial",
        previewTags: ["Hero de alto impacto", "Sección de valor", "CTA orientado a leads"],
        metrics: ["UI premium", "Performance", "Conversión"],
        imageSrc: "/images/atlas/portfolio-startup.svg",
        imageAlt: "Mockup de landing startup moderna con diseño tecnológico",
    },
    {
        title: "Web Corporativa Profesional",
        description:
            "Sitio institucional para transmitir confianza, estructura, servicios y propuesta de valor de una empresa seria y consolidada.",
        category: "Corporativo",
        accent: "blue",
        previewTitle: "Presencia digital sólida para empresas",
        previewTags: ["Arquitectura limpia", "Branding consistente", "Secciones estratégicas"],
        metrics: ["Confianza", "Jerarquía", "Escalabilidad"],
        imageSrc: "/images/atlas/portfolio-corporate.svg",
        imageAlt: "Mockup de web corporativa profesional para empresa de tecnología",
    },
    {
        title: "Web para Servicios y Profesionales",
        description:
            "Diseño comercial pensado para captar consultas, mostrar experiencia y facilitar el contacto en negocios basados en servicios.",
        category: "Servicios",
        accent: "violet",
        previewTitle: "Captación clara para venta de servicios",
        previewTags: ["Oferta destacada", "Portafolio visual", "Contacto directo"],
        metrics: ["Leads", "Claridad", "Posicionamiento"],
        imageSrc: "/images/atlas/portfolio-services.svg",
        imageAlt: "Mockup de web para servicios profesionales con foco comercial",
    },
];

export const processSteps: ProcessStep[] = [
    {
        icon: Search,
        title: "Análisis del proyecto",
        description:
            "Entendemos tus objetivos, tu negocio y la solución que necesitas.",
    },
    {
        icon: PenTool,
        title: "Diseño y desarrollo",
        description:
            "Creamos una propuesta visual y desarrollamos una solución moderna y funcional.",
    },
    {
        icon: ShieldCheck,
        title: "Optimización y pruebas",
        description:
            "Revisamos rendimiento, experiencia de usuario y detalles clave del proyecto.",
    },
    {
        icon: Rocket,
        title: "Lanzamiento",
        description:
            "Entregamos una solución lista para ser presentada, usada y escalada.",
    },
];

export const highlights: Highlight[] = [
    {
        icon: Sparkles,
        title: "Innovación",
        description:
            "Aplicamos diseño, desarrollo e inteligencia artificial con criterio estratégico y una ejecución cuidada.",
    },
    {
        icon: Layers3,
        title: "Escalabilidad",
        description:
            "Pensamos en estructuras limpias que permitan crecer desde una web comercial hasta plataformas y SaaS.",
    },
    {
        icon: Cpu,
        title: "Soluciones reales",
        description:
            "Construimos herramientas enfocadas en negocio, ventas, automatización y mejora operativa.",
    },
];

export const contactEmail = "contacto@atlasia.cl";
export const whatsappNumber = "56955307960";
export const whatsappDisplay = "+56 9 5530 7960";
export const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hola Atlas IA, quiero cotizar un proyecto."
)}`;

export const contactMethods: ContactMethod[] = [
    {
        icon: Mail,
        label: "Correo",
        value: contactEmail,
        note: "Respuesta profesional para consultas comerciales y proyectos.",
        href: `mailto:${contactEmail}`,
    },
    {
        icon: MessageCircle,
        label: "WhatsApp",
        value: whatsappDisplay,
        note: "Canal directo para cotizaciones y primeras reuniones.",
        href: whatsappUrl,
        external: true,
    },
    {
        icon: MapPin,
        label: "Ubicación",
        value: "Chile",
        note: "Atención remota para empresas, marcas y emprendedores.",
    },
];