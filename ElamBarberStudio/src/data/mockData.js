// src/data/mockData.js

export const BARBERS_MOCK = [
  { id: 0, name: "Cualquiera disponible" },
  { id: 1, name: "Javier" },
  { id: 2, name: "Fabricio" },
  { id: 3, name: "Gonzalo" },
];

// Nombres de los barberos reales (sin "Cualquiera disponible").
// Lo usan el panel admin y la validación de la agenda.
// Para sumar un barbero alcanza con agregarlo arriba en BARBERS_MOCK.
export const BARBER_NAMES = BARBERS_MOCK.filter(
  (barber) => barber.name !== "Cualquiera disponible",
).map((barber) => barber.name);

export const SERVICES_MOCK = [
  // --- CABELLO Y COMBOS ---
  {
    id: 1,
    name: "Corte",
    description: "Corte tradicional o degradado.",
    durationMinutes: 45,
    price: 18000,
    category: "cabello",
  },
  {
    id: 2,
    name: "Corte + Ceja",
    description: "Corte de cabello y perfilado de cejas.",
    durationMinutes: 45,
    price: 21000,
    category: "combos",
    includesBrows: true,
  },
  {
    id: 3,
    name: "Corte + Barba",
    description: "Corte de cabello y perfilado de barba.",
    durationMinutes: 45,
    price: 23000,
    category: "combos",
  },
  {
    id: 4,
    name: "Corte + Barba + Ceja",
    description: "Servicio completo de cabello, barba y cejas.",
    durationMinutes: 60,
    price: 25000,
    category: "combos",
    includesBrows: true,
  },
  {
    id: 5,
    name: "Cejas",
    description: "Perfilado y definición de cejas.",
    durationMinutes: 15,
    price: 3000,
    category: "facial",
    includesBrows: true,
  },
  {
    id: 6,
    name: "Jubilado y Niño",
    description: "Corte para jubilados y niños.",
    durationMinutes: 45,
    price: 12000,
    category: "cabello",
  },

  // --- FACIAL Y TRATAMIENTOS ---
  {
    id: 7,
    name: "Depilación con Cera",
    description: "Depilación de nariz u orejas.",
    durationMinutes: 15,
    price: 7000,
    category: "facial",
  },
  {
    id: 8,
    name: "Hidratación de Cabello",
    description: "Tratamiento de hidratación capilar intensivo.",
    durationMinutes: 20,
    price: 6000,
    category: "tratamientos",
  },
  {
    id: 9,
    name: "Limpieza de Cutis",
    description: "Limpieza facial profunda.",
    durationMinutes: 40,
    price: 10000,
    category: "facial",
  },
  {
    id: 10,
    name: "Pigmentación",
    description: "Pigmentación y definición de contornos.",
    durationMinutes: 15,
    price: 10000,
    category: "tratamientos",
  },

  // --- COLOR ---
  {
    id: 11,
    name: "Global",
    description: "Coloración global de cambio de tono.",
    durationMinutes: 180,
    price: 50000,
    category: "color",
  },
  {
    id: 12,
    name: "Claros",
    description: "Trabajo técnico de iluminación y decoloración.",
    durationMinutes: 180,
    price: 40000,
    category: "color",
  },

  // --- PLANES Y PROMOS ---
  {
    id: 13,
    name: "Plan Mensual: Corte (Lun a Jue)",
    description: "Corte ilimitado de lunes a jueves. ¡Cejas bonificadas!",
    durationMinutes: 45,
    price: 30000,
    category: "planes",
    includesBrows: true,
    isPromo: true,
  },
  {
    id: 14,
    name: "Plan Mensual: Corte (Lun a Sáb)",
    description: "Corte ilimitado de lunes a sábado. ¡Cejas bonificadas!",
    durationMinutes: 45,
    price: 50000,
    category: "planes",
    includesBrows: true,
    isPromo: true,
  },
  {
    id: 15,
    name: "Plan Mensual: Corte + Barba (Lun a Jue)",
    description: "Corte y barba ilimitados de lunes a jueves. ¡Cejas bonificadas!",
    durationMinutes: 60,
    price: 50000,
    category: "planes",
    includesBrows: true,
    isPromo: true,
  },
  {
    id: 16,
    name: "Plan Mensual: Corte + Barba (Lun a Sáb)",
    description: "Corte y barba ilimitados de lunes a sábado. ¡Cejas bonificadas!",
    durationMinutes: 60,
    price: 50000,
    category: "planes",
    includesBrows: true,
    isPromo: true,
  },
];