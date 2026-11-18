export interface Service {
  title: string;
  description: string;
  features: string[];
  note: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export interface Audience {
  id: string;
  label: string;
  services: Service[];
}

const note = "Mano de obra y materiales estándar";
const image = "/images/planos-obra.jpg";
const imageAlt = "Equipo de obra revisando planos";

export const audiences: Audience[] = [
  {
    id: "hogar",
    label: "Quiero remodelar mi casa",
    services: [
      {
        title: "Ampliaciones y Construcción en Seco",
        description: "Sumá metros a tu casa sin obra húmeda ni tiempos de secado.",
        features: [
          "Aislación térmica y acústica incluida",
          "Terminación lista para pintar",
          "Materiales de primera calidad",
        ],
        note,
        image,
        imageAlt,
        whatsappMessage: "Hola! Quiero consultar por Ampliaciones y Construcción en Seco.",
      },
      {
        title: "Refacción de Baños y Cocinas",
        description: "Renovamos tu espacio completo, de las instalaciones a la terminación final.",
        features: [
          "Cañerías e instalaciones nuevas",
          "Revestimientos cerámicos o porcelanato",
          "Presupuesto cerrado, sin sorpresas",
        ],
        note,
        image,
        imageAlt,
        whatsappMessage: "Hola! Quiero consultar por Refacción de Baños y Cocinas.",
      },
      {
        title: "Pintura Profesional",
        description: "Preparamos bien la superficie para que el resultado dure en el tiempo.",
        features: [
          "Tratamiento de humedad incluido",
          "Interior y exterior",
          "Pinturas de primera línea",
        ],
        note,
        image,
        imageAlt,
        whatsappMessage: "Hola! Quiero consultar por Pintura Profesional.",
      },
      {
        title: "Colocación de Pisos y Revestimientos",
        description: "Nivelamos antes de colocar, para que no queden desniveles ni fallas.",
        features: [
          "Cerámicos y porcelanato",
          "Zócalos y guardas incluidos",
          "Terminación prolija y precisa",
        ],
        note,
        image,
        imageAlt,
        whatsappMessage: "Hola! Quiero consultar por Colocación de Pisos y Revestimientos.",
      },
    ],
  },
  {
    id: "estudio",
    label: "Soy arquitecto / estudio",
    services: [
      {
        title: "Ejecución de Obra para Estudios",
        description: "Ejecutamos tus proyectos respetando planos, tiempos y detalles.",
        features: [
          "Seguimiento según documentación",
          "Informes de avance periódicos",
          "Personal especializado",
        ],
        note,
        image,
        imageAlt,
        whatsappMessage: "Hola! Soy arquitecto/a y quiero consultar por Ejecución de Obra.",
      },
    ],
  },
];