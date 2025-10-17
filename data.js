/* Datos mock — AutoProtec+ Rojo Futurista Pro */

/* Planes: name, price, coverage, extras, description */
const PLANS = [
  {
    id: "Basico",
    name: "Plan Básico",
    price: "$19.900 / mes",
    coverage: "Daños a terceros",
    extras: ["Asistencia vial 24/7", "Gestión digital de siniestros"],
    desc: "Protección esencial para conductores que buscan seguridad básica y asistencia inmediata."
  },
  {
    id: "Intermedio",
    name: "Plan Intermedio",
    price: "$34.900 / mes",
    coverage: "Robo y daños parciales",
    extras: ["Auto sustituto", "Grúa 24/7", "Atención prioritaria"],
    desc: "Cobertura pensada para un conductor activo que necesita respaldo adicional."
  },
  {
    id: "Premium",
    name: "Plan Premium",
    price: "$49.900 / mes",
    coverage: "Cobertura total",
    extras: ["IA predictiva", "Cobertura internacional", "Reparación prioritaria"],
    desc: "Protección total con beneficios prioritarios y tecnología predictiva."
  }
];

/* Beneficios (list) */
const BENEFITS = [
  { title: "Talleres Certificados", text: "Red nacional con estándares de calidad y repuestos originales." },
  { title: "Atención 24/7", text: "Línea dedicada, activación rápida y soporte humano." },
  { title: "Pagos Flexibles", text: "Mensual, trimestral o anual con pasarelas seguras." },
  { title: "Contrato Digital", text: "Firma electrónica y gestión documental sin papeles." }
];

/* Servicios / Tecnología */
const SERVICES = [
  { title: "IA Predictiva", text: "Modelos que predicen riesgos por zona, fecha y comportamiento de conducción." },
  { title: "Monitoreo en Tiempo Real", text: "Alertas automáticas y geolocalización para asistencia rápida." },
  { title: "Análisis de Siniestros", text: "Procesos optimizados para resolver reclamaciones en tiempo récord." }
];

/* Opiniones (mock realistas) */
const OPINIONS = [
  { stars: 5, text: "Me ayudaron en menos de 10 minutos cuando me quedé en la autopista. Excelente servicio.", author: "Carlos M., Bogotá" },
  { stars: 5, text: "El proceso de cotización fue claro y la atención humana me resolvió todas las dudas.", author: "Laura G., Medellín" },
  { stars: 4, text: "Buena cobertura y respuesta rápida. Mejoraría la app, pero la atención lo compensa.", author: "Andrés R., Cali" }
];
