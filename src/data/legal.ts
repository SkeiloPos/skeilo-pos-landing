export interface LegalSection {
  id: string;
  n: string;
  title: string;
  body: string;
  points: string[];
}

export interface LegalDoc {
  slug: 'privacidad' | 'terminos';
  title: string;
  intro: string;
  otherLabel: string;
  otherHref: string;
  sections: LegalSection[];
}

export const LEGAL: Record<LegalDoc['slug'], LegalDoc> = {
  privacidad: {
    slug: "privacidad",
    title: "Política de privacidad",
    intro: "Qué datos recogemos, para qué los usamos y qué puedes decidir tú. Escrito sin letra pequeña.",
    otherLabel: "Ver términos y condiciones",
    otherHref: "/terminos",
    sections: [
      {
        id: "s1",
        n: "01",
        title: "Quiénes somos",
        body: "SkeiloPOS es el sistema de ventas y pedidos para negocios de bebidas frías. El responsable del tratamiento de tus datos es [razón social por confirmar], con domicilio en [dirección por confirmar].",
        points: [],
      },
      {
        id: "s2",
        n: "02",
        title: "Qué datos recogemos",
        body: "Solo lo necesario para darte el servicio y responder a tus solicitudes.",
        points: ["Datos de contacto: nombre, negocio, correo, WhatsApp o teléfono.","Datos de tu negocio: tipo de local, número de puntos de venta y lo que quieres mejorar.","Datos de uso del sitio: páginas visitadas y tipo de dispositivo, de forma agregada.","Datos de operación dentro del producto: productos, pedidos, ventas e inventario que tú cargas. [Alcance por confirmar]"],
      },
      {
        id: "s3",
        n: "03",
        title: "Para qué los usamos",
        body: "Usamos tus datos para responderte, agendar demos y mejorar el producto.",
        points: ["Contactarte sobre tu solicitud de demo.","Prestar y mantener el servicio contratado.","Enviarte novedades, solo si te suscribes, y puedes darte de baja cuando quieras.","Mejorar el sitio y el producto con datos agregados."],
      },
      {
        id: "s4",
        n: "04",
        title: "Con quién los compartimos",
        body: "No vendemos tus datos. Solo los compartimos con proveedores que nos ayudan a operar, como alojamiento, correo o pagos, bajo acuerdos de confidencialidad. [Lista de proveedores por confirmar]",
        points: [],
      },
      {
        id: "s5",
        n: "05",
        title: "Cuánto tiempo los conservamos",
        body: "Mientras tengas una relación con nosotros y el tiempo que exija la ley. Después los eliminamos o anonimizamos. [Plazos por confirmar]",
        points: [],
      },
      {
        id: "s6",
        n: "06",
        title: "Tus derechos",
        body: "Puedes pedirnos en cualquier momento:",
        points: ["Saber qué datos tenemos sobre ti.","Corregirlos o actualizarlos.","Eliminarlos o limitar su uso.","Retirar tu consentimiento para comunicaciones."],
      },
      {
        id: "s7",
        n: "07",
        title: "Seguridad",
        body: "Protegemos tus datos con medidas técnicas y de acceso por roles. Ningún sistema es infalible, por eso limitamos quién puede ver qué. [Medidas por confirmar]",
        points: [],
      },
      {
        id: "s8",
        n: "08",
        title: "Cookies",
        body: "Usamos cookies esenciales para que el sitio funcione y recordar tus preferencias, como el tema claro u oscuro. [Detalle de cookies analíticas por confirmar]",
        points: [],
      },
      {
        id: "s9",
        n: "09",
        title: "Cambios y contacto",
        body: "Si cambiamos esta política, actualizaremos la fecha de arriba. Para cualquier consulta escribe a [correo de privacidad por confirmar].",
        points: [],
      },
    ],
  },
  terminos: {
    slug: "terminos",
    title: "Términos y condiciones",
    intro: "Las reglas claras para usar SkeiloPOS: qué puedes esperar de nosotros y qué esperamos de ti.",
    otherLabel: "Ver política de privacidad",
    otherHref: "/privacidad",
    sections: [
      {
        id: "s1",
        n: "01",
        title: "Aceptación",
        body: "Al usar el sitio o contratar SkeiloPOS aceptas estos términos. Si no estás de acuerdo, por favor no uses el servicio.",
        points: [],
      },
      {
        id: "s2",
        n: "02",
        title: "Qué es SkeiloPOS",
        body: "Un sistema de ventas, pedidos e inventario para negocios de bebidas frías, que funciona desde tablet, computador o celular. Las funciones disponibles dependen del plan que elijas.",
        points: [],
      },
      {
        id: "s3",
        n: "03",
        title: "Tu cuenta",
        body: "Eres responsable de mantener segura tu cuenta y de lo que haga tu equipo con ella.",
        points: ["Da acceso solo a las personas que lo necesitan.","Usa datos verdaderos al registrarte.","Avísanos si sospechas de un acceso no autorizado."],
      },
      {
        id: "s4",
        n: "04",
        title: "Planes, pagos y facturación",
        body: "El precio y las condiciones de cada plan se muestran en la página de precios y se confirman antes de contratar. [Periodicidad, medios de pago e impuestos por confirmar]",
        points: [],
      },
      {
        id: "s5",
        n: "05",
        title: "Cancelación",
        body: "Puedes cancelar cuando quieras desde tu cuenta o escribiéndonos. [Condiciones de permanencia y reembolsos por confirmar]",
        points: [],
      },
      {
        id: "s6",
        n: "06",
        title: "Uso aceptable",
        body: "Usa SkeiloPOS solo para operar tu negocio.",
        points: ["No intentes acceder a cuentas o datos de otros.","No uses el servicio para actividades ilegales.","No copies, revendas ni alteres el software."],
      },
      {
        id: "s7",
        n: "07",
        title: "Tus datos y los nuestros",
        body: "Los datos de tu negocio son tuyos. Nos das permiso para usarlos solo para prestarte el servicio, como explica la política de privacidad. SkeiloPOS y su marca siguen siendo de sus titulares.",
        points: [],
      },
      {
        id: "s8",
        n: "08",
        title: "Disponibilidad y soporte",
        body: "Trabajamos para que el servicio esté disponible siempre, pero pueden ocurrir interrupciones por mantenimiento o causas externas. [Niveles de servicio por confirmar]",
        points: [],
      },
      {
        id: "s9",
        n: "09",
        title: "Limitación de responsabilidad",
        body: "Dentro de lo que permite la ley, no respondemos por pérdidas indirectas derivadas del uso del servicio. [Texto legal por confirmar con asesoría]",
        points: [],
      },
      {
        id: "s10",
        n: "10",
        title: "Cambios, ley aplicable y contacto",
        body: "Podemos actualizar estos términos y avisaremos los cambios importantes. Se rigen por las leyes de [país por confirmar]. Dudas: [correo de contacto por confirmar].",
        points: [],
      },
    ],
  },
};
