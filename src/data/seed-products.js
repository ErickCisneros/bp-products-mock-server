import { PORT } from "../config.js";

const logo = (initials) =>
  `http://localhost:${PORT}/assets/logos/${initials}.svg`;

export const seedProducts = [
  {
    id: "trj-crd",
    name: "Tarjetas de Crédito",
    description: "Tarjeta de consumo bajo la modalidad de crédito",
    logo: "https://www.visa.com.ec/dam/VCOM/regional/lac/SPA/Default/Pay%20With%20Visa/Tarjetas/visa-signature-400x225.jpg",
    date_release: "2023-02-01",
    date_revision: "2024-02-01",
  },
  {
    id: "trj-deb",
    name: "Tarjeta de Débito",
    description: "Tarjeta para compras y retiros con cargo directo a tu cuenta",
    logo: logo("TD"),
    date_release: "2023-03-15",
    date_revision: "2024-03-15",
  },
  {
    id: "cta-aho",
    name: "Cuenta de Ahorros",
    description:
      "Cuenta para guardar tu dinero con intereses y disponibilidad inmediata",
    logo: logo("CA"),
    date_release: "2023-04-10",
    date_revision: "2024-04-10",
  },
  {
    id: "cta-cor",
    name: "Cuenta Corriente",
    description:
      "Cuenta para el manejo diario de fondos con chequera y banca digital",
    logo: logo("CC"),
    date_release: "2023-05-02",
    date_revision: "2024-05-02",
  },
  {
    id: "cre-hip",
    name: "Crédito Hipotecario",
    description:
      "Financiamiento para la compra de vivienda con plazos de hasta 20 años",
    logo: logo("CH"),
    date_release: "2023-06-20",
    date_revision: "2024-06-20",
  },
  {
    id: "cre-con",
    name: "Crédito de Consumo",
    description: "Préstamo para gastos personales con cuotas fijas mensuales",
    logo: logo("CD"),
    date_release: "2023-07-05",
    date_revision: "2024-07-05",
  },
  {
    id: "cre-veh",
    name: "Crédito Vehicular",
    description: "Financiamiento para la compra de vehículos nuevos y usados",
    logo: logo("CV"),
    date_release: "2023-08-14",
    date_revision: "2024-08-14",
  },
  {
    id: "pol-acu",
    name: "Póliza de Acumulación",
    description:
      "Inversión a plazo fijo con tasa preferencial y capital garantizado",
    logo: logo("PA"),
    date_release: "2023-09-01",
    date_revision: "2024-09-01",
  },
  {
    id: "seg-vid",
    name: "Seguro de Vida",
    description:
      "Cobertura de protección para ti y tu familia ante imprevistos",
    logo: logo("SV"),
    date_release: "2023-10-18",
    date_revision: "2024-10-18",
  },
  {
    id: "seg-med",
    name: "Seguro Médico",
    description:
      "Plan de asistencia médica con cobertura nacional y red de clínicas",
    logo: logo("SM"),
    date_release: "2023-11-27",
    date_revision: "2024-11-27",
  },
  {
    id: "ban-mov",
    name: "Banca Móvil",
    description:
      "Aplicación para consultar saldos, transferir y pagar servicios",
    logo: logo("BM"),
    date_release: "2024-01-09",
    date_revision: "2025-01-09",
  },
  {
    id: "fon-inv",
    name: "Fondo de Inversión",
    description:
      "Portafolio administrado para hacer crecer tus ahorros a mediano plazo",
    logo: logo("FI"),
    date_release: "2024-02-22",
    date_revision: "2025-02-22",
  },
];
