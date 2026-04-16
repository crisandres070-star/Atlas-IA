import type { LucideIcon } from "lucide-react";
import {
    Bot,
    BrainCircuit,
    Check,
    Code2,
    Compass,
    Figma,
    Globe,
    Handshake,
    LayoutDashboard,
    Lightbulb,
    LineChart,
    MonitorSmartphone,
    Rocket,
    ServerCog,
    ShieldCheck,
    Sparkles,
    Target,
    Workflow,
} from "lucide-react";

export type NavItem = {
    label: string;
    href: string;
};

export type StatItem = {
    label: string;
    value: number;
    prefix?: string;
    suffix?: string;
};

export type ServiceItem = {
    title: string;
    description: string;
    icon: LucideIcon;
    hint: string;
};

export type PortfolioItem = {
    title: string;
    category: string;
    description: string;
    objective: string;
    solution: string;
    approach: string;
    result: string;
    image: string;
    tags: string[];
};

export type ProcessStep = {
    number: string;
    title: string;
    description: string;
    icon: LucideIcon;
};

export type StackItem = {
    label: string;
};

export type ValueItem = {
    title: string;
    description: string;
    icon: LucideIcon;
};

export type Testimonial = {
    name: string;
    quote: string;
    avatar: string;
};

export type PricingPlan = {
    name: string;
    monthly: string;
    oneTime: string;
    description: string;
    highlighted?: boolean;
    badge?: string;
    features: string[];
};

export type FaqItem = {
    question: string;
    answer: string;
};

export type Brand = {
    horizontalLogoSrc: string;
    horizontalLogoAlt: string;
    tagline: string;
};

export const country = "Chile";
export const websiteUrl = "https://atlas-ia.vercel.app";
export const contactEmail = "contacto@atlasia.cl";
export const whatsappDisplay = "+56 9 5530 7960";
export const whatsappRaw = "56955307960";
export const brand: Brand = {
    horizontalLogoSrc: "/branding/atlas-ia-logo-horizontal.png",
    horizontalLogoAlt: "Logo Atlas IA",
    tagline: "Agencia de desarrollo web, software e IA en Chile",
};
export const whatsappUrl = `https://wa.me/${whatsappRaw}?text=${encodeURIComponent(
    "Hola Atlas IA, quiero cotizar un proyecto."
)}`;

export const navItems: NavItem[] = [
    { label: "Servicios", href: "#servicios" },
    { label: "Portafolio", href: "#portafolio" },
    { label: "Proceso", href: "#proceso" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Contacto", href: "#contacto" },
];

export const heroTech = ["Next.js", "React", "Node.js", "OpenAI", "Vercel", "Stripe"];

export const stats: StatItem[] = [
    { prefix: "+", value: 30, label: "proyectos" },
    { value: 100, suffix: "%", label: "satisfaccion" },
    { value: 3, label: "paises" },
    { value: 5, label: "años experiencia" },
];

export const services: ServiceItem[] = [
    {
        title: "Automatizacion de procesos",
        description:
            "Optimizamos tareas repetitivas y flujos operativos para reducir trabajo manual, ahorrar tiempo y mejorar la eficiencia del negocio.",
        icon: Workflow,
        hint: "Eficiencia operativa",
    },
    {
        title: "Integracion de inteligencia artificial",
        description:
            "Incorporamos herramientas de IA en procesos, atencion, analisis y operacion para transformar tareas complejas en soluciones mas rapidas y utiles.",
        icon: Bot,
        hint: "IA aplicada al negocio",
    },
    {
        title: "Desarrollo web profesional",
        description:
            "Creamos sitios web modernos, rapidos y bien estructurados para marcas y empresas que necesitan presencia digital seria y orientada a resultados.",
        icon: Globe,
        hint: "Presencia digital solida",
    },
    {
        title: "Software a medida",
        description:
            "Desarrollamos sistemas personalizados segun la necesidad de cada cliente, adaptados a su operacion, equipo y objetivos reales.",
        icon: Code2,
        hint: "Solucion personalizada",
    },
    {
        title: "Soluciones SaaS",
        description:
            "Construimos productos digitales escalables listos para crecer, monetizar y evolucionar como una solucion tecnologica solida.",
        icon: LayoutDashboard,
        hint: "Producto digital escalable",
    },
];

export const portfolio: PortfolioItem[] = [
    {
        title: "Dashboard de monitoreo de piscinas",
        category: "Monitoreo operacional",
        description:
            "Sistema visual para monitorear multiples piscinas con datos operativos consolidados y lectura clara para el equipo tecnico.",
        objective: "Reducir trabajo manual y mejorar visibilidad operativa.",
        solution: "Dashboard para visualizar datos de varias piscinas y exportarlos en formato ordenado.",
        approach: "Automatizacion de lectura y consolidacion de datos para apoyar operacion y control.",
        result: "Solucion aplicada para seguimiento tecnico y exportacion estructurada.",
        image: "/images/atlas/cases/piscinas-cover.png",
        tags: ["Dashboard", "Operacion", "Excel"],
    },
    {
        title: "Control de acceso vehicular",
        category: "Sistema interno",
        description:
            "Plataforma para registrar entrada y salida de vehiculos, validar informacion y mantener trazabilidad operativa por porteria.",
        objective: "Ordenar el acceso vehicular y reducir errores manuales.",
        solution: "Sistema interno con registro, validacion y control de movimientos.",
        approach: "Digitalizacion de procesos criticos y mejora del control operativo.",
        result: "Operacion mas ordenada con historial claro de movimientos.",
        image: "/images/atlas/cases/acceso-vehicular-cover.png",
        tags: ["Trazabilidad", "Control", "Registro"],
    },
    {
        title: "Atlas Docs IA",
        category: "IA documental",
        description:
            "Solucion orientada a analizar documentos y convertir informacion extensa en datos, alertas y contexto util para operacion.",
        objective: "Acelerar revision documental y detectar informacion relevante con mas rapidez.",
        solution: "Plataforma de lectura, analisis y extraccion de valor desde documentos.",
        approach: "IA aplicada para transformar documentacion en informacion accionable.",
        result: "Flujo documental mas agil y con mejor capacidad de analisis.",
        image: "/images/atlas/cases/atlas-docs-cover.jpeg",
        tags: ["IA", "Documentos", "Alertas"],
    },
    {
        title: "Salud Alerta IA",
        category: "Analitica y reporting",
        description:
            "Sistema para transformar datos en reportes visuales y señales operativas que faciliten seguimiento de riesgo y tendencias.",
        objective: "Entregar lectura clara y util para monitoreo de contexto.",
        solution: "Dashboard y reporting con indicadores, visualizacion y salida en reportes.",
        approach: "Visualizacion estrategica y automatizacion de reportes.",
        result: "Informacion operativa mas clara para seguimiento y analisis.",
        image: "/images/atlas/cases/salud-alerta-cover.png",
        tags: ["Indicadores", "Riesgo", "Reportes"],
    },
    {
        title: "Finanzas IA",
        category: "Plataforma digital",
        description:
            "App para ordenar informacion financiera personal, visualizar metricas y apoyar decisiones con una experiencia moderna.",
        objective: "Dar claridad, organizacion y apoyo inteligente al usuario.",
        solution: "Plataforma con modulos, visualizacion y herramientas orientadas a orden financiero.",
        approach: "Producto digital escalable con foco en experiencia y utilidad real.",
        result: "Base de producto lista para evolucionar por etapas.",
        image: "/images/atlas/cases/finanzas-ia-cover.jpeg",
        tags: ["Finanzas", "UX", "Escalable"],
    },
];

export const processSteps: ProcessStep[] = [
    {
        number: "01",
        title: "Discovery",
        description: "Levantamos objetivos, contexto comercial y prioridades reales del proyecto.",
        icon: Compass,
    },
    {
        number: "02",
        title: "Diseno UI/UX",
        description: "Definimos estructura y experiencia para comunicar mejor y facilitar acciones clave.",
        icon: Figma,
    },
    {
        number: "03",
        title: "Desarrollo",
        description: "Implementamos con buena base tecnica, integraciones necesarias y foco en operacion.",
        icon: ServerCog,
    },
    {
        number: "04",
        title: "Lanzamiento",
        description: "Publicamos, medimos y proponemos mejoras para la siguiente etapa de crecimiento.",
        icon: Rocket,
    },
];

export const stack: StackItem[] = [
    { label: "React" },
    { label: "Next.js" },
    { label: "Node.js" },
    { label: "Python" },
    { label: "OpenAI" },
    { label: "Supabase" },
    { label: "Vercel" },
    { label: "Tailwind" },
    { label: "Figma" },
    { label: "n8n" },
];

export const values: ValueItem[] = [
    {
        title: "Negocio primero",
        description: "No partimos por lo visual: partimos por el problema y el objetivo comercial.",
        icon: Target,
    },
    {
        title: "Base escalable",
        description: "Construimos arquitectura y procesos para crecer sin rehacer cada etapa.",
        icon: LineChart,
    },
    {
        title: "Ejecucion acompanada",
        description: "Trabajamos contigo en decisiones clave, desde la definicion hasta la salida a produccion.",
        icon: ShieldCheck,
    },
];

export const testimonials: Testimonial[] = [
    {
        name: "Camila R.",
        quote:
            "Se noto orden desde el primer avance. El resultado final nos dio una base digital clara y facil de usar.",
        avatar: "https://i.pravatar.cc/240?img=45",
    },
    {
        name: "Felipe M.",
        quote:
            "Trabajar con Atlas IA fue directo y profesional. Entendieron rapido la necesidad operativa y la resolvieron bien.",
        avatar: "https://i.pravatar.cc/240?img=12",
    },
    {
        name: "Sofia A.",
        quote:
            "Nos gusto la combinacion entre criterio tecnico y comunicacion clara. Todo el proceso se sintio serio y ordenado.",
        avatar: "https://i.pravatar.cc/240?img=33",
    },
];

export const pricingPlans: PricingPlan[] = [
    {
        name: "Inicio Digital",
        monthly: "Desde $350.000 CLP",
        oneTime: "Desde $350.000 CLP",
        description: "Ideal para marcas, emprendimientos o negocios que necesitan una presencia profesional y una base digital solida.",
        features: [
            "Landing page o sitio informativo",
            "Diseno moderno y responsive",
            "Seccion de servicios y contacto",
            "Optimizacion base",
            "Base lista para crecer",
        ],
    },
    {
        name: "Automatizacion y Negocio",
        monthly: "Desde $800.000 CLP",
        oneTime: "Desde $800.000 CLP",
        description: "Pensado para empresas o negocios que necesitan mejorar procesos, captar mejor y operar con mas eficiencia.",
        highlighted: true,
        badge: "Mas solicitado",
        features: [
            "Web profesional o sistema inicial",
            "Automatizacion de tareas clave",
            "Integracion de formularios o flujos",
            "Estructura escalable",
            "Enfoque practico para operacion",
        ],
    },
    {
        name: "Solucion a Medida",
        monthly: "Cotizacion personalizada",
        oneTime: "Cotizacion personalizada",
        description: "Para empresas que necesitan software, automatizacion avanzada o una solucion digital disenada segun su operacion.",
        features: [
            "Desarrollo personalizado",
            "Integracion segun necesidad",
            "Arquitectura escalable",
            "Enfoque estrategico y tecnico",
            "Propuesta segun alcance del proyecto",
        ],
    },
];

export const faqs: FaqItem[] = [
    {
        question: "Cuanto tarda un proyecto?",
        answer:
            "Depende del alcance. Una landing puede tomar entre 1 y 2 semanas, y una web completa entre 3 y 6 semanas.",
    },
    {
        question: "Trabajan con empresas fuera de Chile?",
        answer:
            "Si. Trabajamos remoto con equipos en Chile, Latam y otros mercados de habla hispana.",
    },
    {
        question: "Que pasa despues del lanzamiento?",
        answer:
            "Ofrecemos soporte, mejoras continuas y evolucion del producto segun metricas y objetivos.",
    },
    {
        question: "Pueden integrar IA en procesos existentes?",
        answer:
            "Si. Analizamos tu operacion y diseñamos automatizaciones que conectan herramientas ya usadas por tu equipo.",
    },
    {
        question: "Incluyen SEO y performance?",
        answer:
            "Todos los proyectos incluyen buenas practicas tecnicas de SEO, rendimiento y accesibilidad desde el inicio.",
    },
    {
        question: "Como se inicia el trabajo?",
        answer:
            "Partimos con una reunion breve para entender objetivos, revisar alcance y proponerte una ruta de trabajo clara.",
    },
];

export const ctaHighlights = [
    { label: "Desarrollo web", icon: MonitorSmartphone },
    { label: "Automatizacion IA", icon: Workflow },
    { label: "Software a medida", icon: BrainCircuit },
    { label: "Enfoque comercial", icon: Lightbulb },
    { label: "Acompanamiento", icon: Sparkles },
    { label: "Cobertura remota", icon: Handshake },
    { label: "Tecnologia moderna", icon: Check },
];
