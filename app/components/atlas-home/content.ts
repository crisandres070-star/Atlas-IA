export const navItems = [
    { label: "Servicios", href: "#servicios" },
    { label: "Portafolio", href: "#portafolio" },
    { label: "Proceso", href: "#proceso" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Contacto", href: "#contacto" },
] as const;

export const statItems = [
    { value: 30, suffix: "+", label: "proyectos" },
    { value: 100, suffix: "%", label: "satisfaccion" },
    { value: 3, suffix: "", label: "paises" },
    { value: 5, suffix: "", label: "anos experiencia" },
] as const;

export const services = [
    {
        title: "Desarrollo Web",
        description: "Sitios y plataformas de alto rendimiento con UX orientada a conversion.",
        bullets: ["Next.js + TypeScript", "SEO tecnico", "Arquitectura escalable"],
    },
    {
        title: "Automatizacion con IA",
        description: "Orquestamos procesos con IA, integraciones y agentes para ahorrar horas operativas.",
        bullets: ["Workflows n8n", "RAG y asistentes", "Integraciones API"],
    },
    {
        title: "Software Personalizado",
        description: "Aplicaciones internas y productos digitales adaptados a tu modelo de negocio.",
        bullets: ["Clean architecture", "Testing", "Seguridad"],
    },
    {
        title: "SaaS",
        description: "Diseño y desarrollo de productos SaaS con foco en MRR y crecimiento sostenido.",
        bullets: ["Multi-tenant", "Billing", "Analitica"],
    },
] as const;

export const portfolioItems = [
    {
        title: "Logistica Predictiva",
        description: "Panel de operaciones para trazabilidad y optimizacion de rutas en tiempo real.",
        result: "↑ 40% en leads",
        tech: ["Next.js", "Supabase", "OpenAI"],
        image:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
    },
    {
        title: "Clinica Digital",
        description: "Sistema web para reservas, recordatorios automaticos y gestion de pacientes.",
        result: "Lanzado en 3 semanas",
        tech: ["React", "Node.js", "Stripe"],
        image:
            "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1600&q=80",
    },
    {
        title: "E-commerce B2B",
        description: "Plataforma para ventas mayoristas con reglas comerciales y portal de clientes.",
        result: "↑ 31% conversion",
        tech: ["Next.js", "Prisma", "Vercel"],
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800",
    },
] as const;

export const processSteps = [
    {
        number: "01",
        title: "Discovery",
        description: "Entendemos tu negocio, objetivos y restricciones para definir una ruta realista.",
    },
    {
        number: "02",
        title: "Diseno UI/UX",
        description: "Diseñamos una experiencia clara y prototipos validados antes de programar.",
    },
    {
        number: "03",
        title: "Desarrollo",
        description: "Construimos con codigo limpio, escalable y enfocado en resultados medibles.",
    },
    {
        number: "04",
        title: "Lanzamiento",
        description: "Desplegamos, instrumentamos analitica y acompanamos el crecimiento continuo.",
    },
] as const;

export const stackLogos = [
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "OpenAI",
    "Supabase",
    "Vercel",
    "Tailwind",
    "Figma",
    "n8n",
] as const;

export const testimonials = [
    {
        name: "Valentina R.",
        company: "Nova Retail",
        text: "Atlas IA modernizo nuestro stack y automatizo procesos clave. El impacto se vio en semanas.",
        avatar: "https://i.pravatar.cc/140?img=32",
    },
    {
        name: "Matias C.",
        company: "Andes Logistics",
        text: "Equipo extremadamente prolijo. Cumplieron plazos y superaron el alcance original del proyecto.",
        avatar: "https://i.pravatar.cc/140?img=12",
    },
    {
        name: "Camila P.",
        company: "Clinica Horizonte",
        text: "Nuestro flujo operativo cambió por completo. Ahora tomamos decisiones con datos en tiempo real.",
        avatar: "https://i.pravatar.cc/140?img=44",
    },
] as const;

export const faqItems = [
    {
        q: "¿Cuánto tarda un proyecto?",
        a: "Depende del alcance. Una landing premium puede tardar 2-3 semanas; una plataforma completa, 6-12 semanas.",
    },
    {
        q: "¿Trabajan con empresas fuera de Chile?",
        a: "Si. Operamos en Chile y Latam con procesos remotos claros y seguimiento semanal.",
    },
    {
        q: "¿Qué pasa después del lanzamiento?",
        a: "Incluimos monitoreo inicial, mejoras de rendimiento y un plan de soporte evolutivo.",
    },
    {
        q: "¿Pueden integrarse con nuestro stack actual?",
        a: "Si. Diseñamos integraciones con APIs, ERPs, CRMs y herramientas de automatizacion existentes.",
    },
    {
        q: "¿Ofrecen solo desarrollo o también estrategia?",
        a: "Ambos. Podemos acompañar desde discovery y diseño hasta desarrollo y growth.",
    },
    {
        q: "¿Cómo se cotiza?",
        a: "Con una llamada de contexto y una propuesta estructurada por alcance, plazos y entregables.",
    },
] as const;
