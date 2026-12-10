import type { LegalDocument, LegalDocumentId } from "../types/landing";

export const LEGAL_OPERATOR = {
  productName: "Pizarra Táctica IA",
  operatorName: "Roldan Stephen Velazco Rondon",
  jurisdiction: "Ciudad Autónoma de Buenos Aires (CABA), República Argentina",
  contactEmail: "pizarratacticaia@gmail.com",
  paymentProcessor: "Paddle (Paddle.com Market Limited / Paddle.com Inc.)",
  lastUpdated: "Diciembre 2026",
} as const;

export const LEGAL_DOCUMENTS: readonly LegalDocument[] = [
  {
    id: "terminos",
    label: "Términos y Condiciones",
    title: "Términos y Condiciones de Uso",
    subtitle:
      "Condiciones generales aplicables al uso del software SaaS Pizarra Táctica IA.",
    updatedAt: LEGAL_OPERATOR.lastUpdated,
    sections: [
      {
        heading: "1. Identificación del titular y descripción del servicio",
        paragraphs: [
          `Pizarra Táctica IA es un servicio digital en modalidad Software as a Service (SaaS) orientado a entrenadores, cuerpos técnicos y clubes para la planificación, diseño, animación y análisis táctico deportivo.`,
          `El titular y operador responsable del servicio es ${LEGAL_OPERATOR.operatorName}, con domicilio en ${LEGAL_OPERATOR.jurisdiction} y correo electrónico oficial de contacto y soporte: ${LEGAL_OPERATOR.contactEmail}.`,
        ],
      },
      {
        heading: "2. Modalidades de acceso y suscripciones",
        paragraphs: [
          "El acceso a Pizarra Táctica IA se ofrece bajo dos modalidades: (a) Plan Gratis, con acceso gratuito a funcionalidades limitadas según lo detallado en la sección de Planes; y (b) Plan Pro, disponible mediante suscripción recurrente mensual o anual con acceso ampliado e ilimitado a las herramientas de la plataforma.",
          "Los precios, características y límites de cada plan se informan de manera previa y transparente antes de la contratación. El usuario podrá elegir entre ciclo de facturación mensual o anual.",
        ],
      },
      {
        heading: "3. Procesamiento de pagos y facturación (Paddle)",
        paragraphs: [
          `La comercialización, el cobro, la emisión de comprobantes y la gestión fiscal de las suscripciones del Plan Pro se procesan a través de ${LEGAL_OPERATOR.paymentProcessor}, quien actúa como distribuidor autorizado y Merchant of Record (Comerciante Registrado).`,
          "Según la jurisdicción fiscal del comprador, Paddle calculará y aplicará los impuestos correspondientes antes de confirmar el pago. Las suscripciones del Plan Pro se renuevan automáticamente al finalizar cada período mensual o anual salvo que el usuario cancele la renovación antes de la fecha de cobro siguiente.",
        ],
      },
      {
        heading: "4. Propiedad intelectual y responsabilidad del usuario",
        paragraphs: [
          `El software, código fuente, diseño de interfaz, logotipos, recursos gráficos y documentación de ${LEGAL_OPERATOR.productName} son propiedad exclusiva de ${LEGAL_OPERATOR.operatorName} y están protegidos por la normativa de propiedad intelectual vigente. El usuario recibe una licencia personal, no exclusiva e intransferible para utilizar la plataforma conforme a estos términos.`,
          "El usuario conserva los derechos sobre las jugadas, ejercicios, fichas y contenidos tácticos que cree o cargue en su cuenta, y es único responsable por la veracidad de los datos ingresados, la confidencialidad de sus credenciales de acceso y el uso adecuado de sus dispositivos.",
        ],
      },
      {
        heading: "5. Modificaciones del servicio y jurisdicción aplicable",
        paragraphs: [
          "Podremos introducir mejoras técnicas, actualizaciones funcionales o ajustes en estos Términos y Condiciones. En caso de cambios sustanciales que afecten suscripciones vigentes, se notificará con antelación razonable al correo electrónico registrado.",
          `Estos Términos y Condiciones se rigen por las leyes de la República Argentina. Ante cualquier controversia serán competentes los Tribunales Ordinarios de la ${LEGAL_OPERATOR.jurisdiction}, sin perjuicio de las normas de orden público de la Ley N.º 24.240 de Defensa del Consumidor que resulten aplicables.`,
        ],
      },
    ],
  },
  {
    id: "privacidad",
    label: "Política de Privacidad",
    title: "Política de Privacidad y Protección de Datos",
    subtitle:
      "Información transparente sobre el tratamiento de datos personales conforme a la Ley N.º 25.326.",
    updatedAt: LEGAL_OPERATOR.lastUpdated,
    sections: [
      {
        heading: "1. Responsable del tratamiento",
        paragraphs: [
          `El responsable del tratamiento de los datos personales recolectados a través de ${LEGAL_OPERATOR.productName} es ${LEGAL_OPERATOR.operatorName}, con domicilio en ${LEGAL_OPERATOR.jurisdiction} y correo electrónico de contacto: ${LEGAL_OPERATOR.contactEmail}.`,
          "El tratamiento de los datos personales se realiza en estricto cumplimiento de la Ley N.º 25.326 de Protección de los Datos Personales de la República Argentina y sus normas reglamentarias.",
        ],
      },
      {
        heading: "2. Datos que recopilamos",
        paragraphs: [
          "Podemos recopilar: (a) datos de registro y cuenta proporcionados por el usuario, tales como nombre o apodo y correo electrónico; (b) datos técnicos básicos de uso, navegador y dispositivo necesarios para garantizar el funcionamiento y la seguridad de la plataforma; y (c) datos de facturación y pago.",
          `Los datos de pago y facturación de las suscripciones del Plan Pro son procesados directamente de forma cifrada y segura por ${LEGAL_OPERATOR.paymentProcessor} como Merchant of Record. ${LEGAL_OPERATOR.productName} no accede ni almacena números completos de tarjetas de crédito o débito en sus servidores.`,
        ],
      },
      {
        heading: "3. Finalidad, conservación y medidas de seguridad",
        paragraphs: [
          "Utilizamos los datos personales únicamente para prestar y sincronizar el servicio SaaS, gestionar cuentas y suscripciones, brindar soporte técnico, responder consultas o sugerencias enviadas voluntariamente y cumplir obligaciones legales.",
          "Conservamos la información durante el tiempo necesario para cumplir dichas finalidades o mientras la cuenta permanezca activa, aplicando medidas técnicas y organizativas razonables (cifrado en tránsito HTTPS, cabeceras de seguridad HTTP y controles de acceso) para proteger los datos contra accesos no autorizados, pérdida o alteración.",
        ],
      },
      {
        heading: "4. Derechos ARCO y órgano de control (AAIP)",
        paragraphs: [
          `El titular de los datos personales puede ejercer gratuitamente en cualquier momento sus derechos de Acceso, Rectificación, Actualización y Supresión (derechos ARCO) enviando una solicitud al correo electrónico ${LEGAL_OPERATOR.contactEmail}.`,
          "La Agencia de Acceso a la Información Pública (AAIP), en su carácter de Órgano de Control de la Ley N.º 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.",
        ],
      },
    ],
  },
  {
    id: "reembolsos",
    label: "Política de Reembolsos",
    title: "Política de Cancelación y Reembolsos",
    subtitle:
      "Condiciones claras para cancelar tu suscripción o solicitar el reintegro de tu compra.",
    updatedAt: LEGAL_OPERATOR.lastUpdated,
    sections: [
      {
        heading: "1. Cancelación en cualquier momento",
        paragraphs: [
          "Puedes cancelar la renovación automática de tu suscripción mensual o anual del Plan Pro en cualquier momento antes de la fecha de cobro del siguiente ciclo, sin penalidades ni trámites complejos.",
          `Cómo cancelar paso a paso: (1) Abre el correo de recibo o factura enviado por ${LEGAL_OPERATOR.paymentProcessor} al momento de tu compra y haz clic en el enlace de gestión de suscripción para desactivar la renovación automática; o (2) Escríbenos a ${LEGAL_OPERATOR.contactEmail} desde el correo de tu cuenta indicando tu deseo de cancelar.`,
          "Una vez cancelada la renovación, no se realizarán nuevos cobros y conservarás el acceso completo al Plan Pro hasta el último día del período ya abonado.",
        ],
      },
      {
        heading: "2. Plazo de devolución de 10 días corridos (reembolso del 100%)",
        paragraphs: [
          "Conforme al derecho de revocación aplicable y a los estándares de protección al comprador de Paddle, puedes solicitar el reembolso íntegro (100% del monto abonado) dentro de los primeros 10 días corridos contados desde la contratación inicial de tu suscripción mensual o anual, sin necesidad de expresar causa ni penalidad alguna.",
        ],
      },
      {
        heading: "3. Procedimiento y plazos de acreditación",
        paragraphs: [
          `Para gestionar tu devolución dentro del plazo indicado, puedes utilizar el Botón de Arrepentimiento disponible en esta misma página, contactar al soporte de ${LEGAL_OPERATOR.paymentProcessor} desde tu recibo de compra, o enviar un correo electrónico a ${LEGAL_OPERATOR.contactEmail} indicando tu email de compra y el número de orden o recibo.`,
          "Una vez aprobada la solicitud, el reembolso se procesa automáticamente al mismo medio de pago utilizado originalmente. Los plazos de acreditación en tu resumen o cuenta dependen de los tiempos operativos de Paddle y de la entidad bancaria o emisora de tu tarjeta (habitualmente entre 5 y 10 días hábiles).",
        ],
      },
    ],
  },
  {
    id: "arrepentimiento",
    label: "Botón de Arrepentimiento",
    title: "Botón de Arrepentimiento",
    subtitle:
      "Artículo 34 de la Ley N.º 24.240 y Resolución SCI N.º 424/2020 de la República Argentina.",
    updatedAt: LEGAL_OPERATOR.lastUpdated,
    sections: [
      {
        heading: "Derecho de revocación de la contratación (10 días corridos)",
        paragraphs: [
          `En cumplimiento del Artículo 34 de la Ley N.º 24.240 de Defensa del Consumidor y la Resolución N.º 424/2020 de la Secretaría de Comercio Interior de la República Argentina, informamos que tienes derecho a revocar la contratación de tu suscripción al Plan Pro de ${LEGAL_OPERATOR.productName} dentro de los 10 (diez) días corridos contados a partir de la fecha de contratación o de acceso al servicio, sin expresión de causa, sin costo y sin responsabilidad alguna.`,
          `Titular responsable: ${LEGAL_OPERATOR.operatorName} (${LEGAL_OPERATOR.jurisdiction}) · Pagos procesados por ${LEGAL_OPERATOR.paymentProcessor} · Soporte: ${LEGAL_OPERATOR.contactEmail}.`,
        ],
      },
      {
        heading: "Cómo ejercer tu arrepentimiento",
        paragraphs: [
          "Completa tu correo de compra a continuación (el número de orden o recibo de Paddle es opcional) y confirma tu solicitud. Dentro de las 24 horas posteriores recibirás en tu correo electrónico el código de identificación de trámite y la confirmación de gestión del reembolso íntegro.",
        ],
      },
    ],
  },
] as const;

export function getLegalDocumentById(id: LegalDocumentId): LegalDocument {
  const found = LEGAL_DOCUMENTS.find((doc) => doc.id === id);
  return found ?? LEGAL_DOCUMENTS[0]!;
}
