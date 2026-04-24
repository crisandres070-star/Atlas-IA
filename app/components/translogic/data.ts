import { Box, Snowflake, Truck } from "lucide-react";

export const fleetServices = [
    {
        title: "Carga Pesada",
        description:
            "Flota de alto tonelaje para maquinaria, contenedores y estructuras de gran volumen con control de rutas criticas.",
        specs: ["Hasta 45 toneladas", "Monitoreo satelital", "Protocolos de seguridad"],
        image:
            "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1400&q=80",
        icon: Box,
    },
    {
        title: "Refrigerados",
        description:
            "Cadena de frio certificada para alimentos, farmaceutica y carga sensible con trazabilidad continua.",
        specs: ["-18 C a 8 C", "Sensores IoT", "Alertas de temperatura"],
        image:
            "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80",
        icon: Snowflake,
    },
    {
        title: "Last Mile",
        description:
            "Distribucion urbana inteligente para entregas de alta frecuencia con ventanas horarias dinamicas.",
        specs: ["Despacho en 24h", "Ruteo dinamico", "Prueba de entrega digital"],
        image:
            "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1400&q=80",
        icon: Truck,
    },
];

export const kpiMetrics = [
    { label: "Camiones en Ruta", value: "148", delta: "+12 hoy" },
    { label: "Entregas a Tiempo", value: "97.8%", delta: "+1.6%" },
    { label: "Temperatura de Carga", value: "3.2 C", delta: "Estable" },
];
