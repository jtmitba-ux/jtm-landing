// Update this with your real Calendly or booking URL before launch
export const DEMO_LINK =
  "https://wa.me/51921587585?text=Hola%20JTM%2C%20quiero%20solicitar%20una%20demo.";

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface Work {
  anchorId: string;
  title: string;
  partner: string;
  logo: string;
  description: string;
  href: string;
}

export interface Plan {
  name: string;
  price: string;
  features: string[];
  recommended?: boolean;
}

export const services: Service[] = [
  {
    id: "jtm-os-card",
    title: "JTM OS",
    subtitle: "Sistemas Operativos Inteligentes",
    description:
      "Sistemas empresariales personalizados que centralizan operaciones, automatizan procesos y convierten herramientas dispersas en una sola plataforma inteligente.",
  },
  {
    id: "jtm-ws",
    title: "JTM WS",
    subtitle: "Páginas Web Inteligentes",
    description:
      "Sitios web cinematográficos, rápidos y profesionales diseñados para que las empresas se vean premium, vendan mejor y operen con autoridad digital.",
  },
  {
    id: "jtm-creators",
    title: "JTM CREATORS",
    subtitle: "Paquetes de Servicios de Marketing",
    description:
      "Paquetes de contenido, branding, campañas y estrategia digital para empresas listas para modernizar su presencia y migrar al mundo digital.",
  },
];

export const works: Work[] = [
  {
    anchorId: "ysique",
    title: "JTM × YSIQUE",
    partner: "YSIQUE",
    logo: "/logos/ysique-logo.png",
    description:
      "Diseñamos y desarrollamos el primer JTM OS creado exclusivamente para Ysique Salón. Una colaboración que convirtió a Ysique en el primer salón de belleza en Perú en operar con tecnología y metodología JTM, transformando por completo la gestión de su operación.",
    href: "#ysique",
  },
  {
    anchorId: "kinjo",
    title: "JTM × KINJO",
    partner: "KINJO",
    logo: "/logos/kinjo-logo.png",
    description:
      "Desarrollamos un JTM OS diseñado exclusivamente para Kinjo Poke, optimizando cada proceso del restaurante, incluyendo el flujo de pedidos de los clientes. Kinjo Poke representa el primer proyecto JTM en Brasil.",
    href: "#kinjo",
  },
];

export const plans: Plan[] = [
  {
    name: "Basic",
    price: "S/.49.99",
    features: ["Módulos Principales", "Dashboard General", "Soporte Especializado"],
  },
  {
    name: "Pro",
    price: "S/.149.99",
    features: [
      "Módulos Avanzados",
      "Dashboard General",
      "Herramientas de Automatización",
      "Soporte 24/7",
    ],
    recommended: true,
  },
  {
    name: "Enterprise",
    price: "S/.499.99",
    features: [
      "Personalización Completa",
      "Control Multi-Sede",
      "Reportes Avanzados",
      "Implementación Complementada",
    ],
  },
];
