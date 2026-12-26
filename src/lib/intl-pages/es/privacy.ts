import type { LegalPageContent } from '../../legal-content';

export const privacy: LegalPageContent = {
  title: 'Política de Privacidad',
  description:
    'Cómo Nutree recopila, utiliza, comparte, conserva y protege datos personales como los registros de comidas, las fotos y los datos de la cuenta.',
  toc: 'Índice',
  backHome: 'Volver al inicio',
  home: 'Inicio',
  copyright: 'Nutree. Todos los derechos reservados.',
  links: { privacy: 'Política de Privacidad', terms: 'Términos de Servicio' },
  tableHeaders: ['Destinatario', 'Finalidad', 'Datos implicados'],
  effectiveDate: '13 de julio de 2026',
  updatedDate: '26 de diciembre de 2026',
  version: '3.0',
  sections: [
    {
      title: 'Introducción',
      body: [
        'Esta Política explica cómo NUTREE AI VIETNAM JOINT STOCK COMPANY («Nutree», «nosotros» o «nuestro») recopila, utiliza, comparte, conserva y protege los datos personales cuando usted utiliza Nutree.',
        'Esta Política es un aviso de privacidad y, por sí sola, no constituye consentimiento para todas las actividades de tratamiento. Cuando se requiera consentimiento, Nutree solicitará a usted, o a su padre, madre o tutor legal, una confirmación aparte, clara y específica para cada finalidad.',
      ],
    },
    {
      title: 'Información que recopilamos',
      body: [
        'Datos de cuenta e identidad: nombre, correo electrónico, identificador de inicio de sesión, ID de usuario, estado de la cuenta y comunicaciones con soporte.',
        'Datos de edad y de tutor: rango de edad, estado de elegibilidad, datos de contacto del padre, madre o tutor legal, parentesco, alcance del consentimiento, versión de la política, fecha y hora del consentimiento, método de verificación y registro de retirada del consentimiento cuando corresponda.',
        'Datos de perfil y relacionados con la salud: estatura, peso, nivel de actividad, objetivos de salud o nutrición, preferencias y restricciones alimentarias, historial nutricional y datos de progreso.',
        'Datos de comidas y contenido: fotos de comidas, registros de alimentos, ingredientes, porciones, marcas de tiempo, calorías, macronutrientes, micronutrientes, correcciones y notas que usted introduzca.',
        'Datos del dispositivo y técnicos: tipo de dispositivo, sistema operativo, versión de la app, diagnósticos, registros de fallos, tokens de notificaciones push y eventos de analítica de producto limitados.',
        'Los datos de Apple Health o de plataformas similares solo se recopilan después de que usted autorice el acceso a través del sistema operativo y únicamente para las funciones que decida utilizar.',
      ],
    },
    {
      title: 'Datos personales sensibles',
      body: [
        'Nutree trata algunos datos que pueden considerarse datos personales sensibles, entre ellos información de salud, peso, estatura, nivel de actividad, objetivos de salud, historial nutricional, fotos de comidas y datos inferidos a partir de estos elementos.',
        'Antes de tratar datos sensibles cuando se requiera consentimiento, Nutree explica el carácter sensible de los datos, las finalidades de uso, los destinatarios implicados y cómo se puede retirar el consentimiento.',
        'Nutree limita el acceso a los datos sensibles, aplica salvaguardas adecuadas y no utiliza los datos de salud de menores para publicidad conductual.',
      ],
    },
    {
      title: 'Consentimiento y bases legales',
      body: [
        'Nutree trata datos para prestar el servicio, mantener la seguridad, cumplir obligaciones legales, responder a solicitudes y apoyar operaciones legítimas del producto cuando la ley lo permita.',
        'Nutree solicita un consentimiento aparte cuando se requiere para datos de salud, procesamiento de IA e imágenes, importación desde Apple Health, analítica opcional o reproducción de sesiones, y comunicaciones de marketing.',
        'El consentimiento no se recoge mediante casillas premarcadas. Cuando Nutree registra un consentimiento, almacena la versión de la política aceptada, el alcance, la hora y el método de verificación, de modo que la elección pueda demostrarse y retirarse posteriormente.',
      ],
    },
    {
      title: 'Cómo utilizamos la información',
      body: [
        'Ofrecer el análisis de fotos de comidas, el registro de alimentos, las estimaciones nutricionales, el seguimiento del progreso y las sugerencias de comidas personalizadas.',
        'Crear y mantener cuentas, confirmar la elegibilidad, gestionar los flujos de consentimiento del tutor, procesar suscripciones y prestar soporte.',
        'Mejorar la fiabilidad de la app, medir el rendimiento de las funciones, diagnosticar errores, prevenir abusos y cumplir los requisitos legales y de las plataformas.',
        'Enviar mensajes del servicio, recordatorios, actualizaciones de progreso y marketing opcional únicamente cuando esté permitido.',
        'No vendemos datos personales ni utilizamos datos de salud, datos de menores o datos nutricionales sensibles para publicidad conductual.',
      ],
    },
    {
      title: 'Servicios de terceros',
      body: [
        'Nutree utiliza proveedores de servicios únicamente para las finalidades necesarias para operar la App. Esta lista debe coincidir con los SDK, servicios de backend y encargados del tratamiento que realmente se utilizan en producción.',
      ],
      table: [
        ['Proveedor de autenticación, incluido Firebase Auth si está habilitado', 'Inicio de sesión en la cuenta y gestión de identidad', 'Correo electrónico, ID de usuario, identificadores de autenticación'],
        ['Proveedor de IA, como Gemini, OpenAI u otro proveedor configurado', 'Análisis de imágenes o texto de comidas', 'Fotos de comidas, descripciones de comidas y contexto nutricional necesarios para la solicitud'],
        ['Almacenamiento de objetos o alojamiento de imágenes, como Cloudinary o almacenamiento en la nube', 'Almacenar fotos de comidas y recursos relacionados', 'Fotos de comidas, URL de imágenes, metadatos de almacenamiento'],
        ['RevenueCat, Apple App Store, Google Play y Paddle (comerciante registrado para el pago web de Nutree)', 'Gestión de suscripciones y verificación de compras', 'ID de usuario de la app, estado de la compra, metadatos de la transacción'],
        ['PostHog o proveedor de analítica de producto', 'Analítica de producto; reproducción de sesiones solo cuando esté habilitada y sea lícita', 'Eventos de uso, información del dispositivo, datos de sesión enmascarados'],
        ['Sentry o proveedor de monitorización de errores', 'Diagnóstico de fallos y errores', 'Registros de fallos, información del dispositivo, datos de diagnóstico depurados'],
        ['Apple Health o API de salud de la plataforma', 'Importar datos de salud o actividad autorizados por el usuario', 'Solo los tipos de datos aprobados por el usuario en la pantalla de permisos del sistema operativo'],
        ['Proveedores de alimentos, traducción, backend, nube y bases de datos', 'Validación de alimentos, traducción, procesamiento principal, almacenamiento y entrega', 'Datos necesarios para la función solicitada o para la función de infraestructura'],
      ],
    },
    {
      title: 'IA y procesamiento de imágenes',
      body: [
        'Cuando usted escanea o describe una comida, Nutree puede enviar la imagen, el texto y el contexto nutricional pertinente a su proveedor de IA configurado para identificar alimentos y estimar la nutrición.',
        'Los resultados de la IA son estimaciones. Usted puede revisar, corregir o eliminar los registros de comidas en la App. Nutree no presenta los resultados de la IA como consejo médico. Las calorías, los macronutrientes y los objetivos diarios que Nutree calcula a partir de información de salud o nutrición son estimaciones. No son una medición clínica ni constituyen consejo médico.',
        'Nutree alineará los ajustes de los proveedores, los contratos, los plazos de conservación y esta Política. Si Nutree utiliza algún dato para entrenar modelos más allá de prestar el servicio, solicitará un consentimiento aparte cuando se requiera.',
        'Las fotos de comidas y los registros de IA se conservan únicamente según sea necesario para el historial de comidas, el soporte, la seguridad, el cumplimiento legal y los flujos de eliminación descritos en esta Política.',
      ],
    },
    {
      title: 'Analítica y reproducción de sesiones',
      body: [
        'Nutree puede utilizar analítica para comprender el uso del producto y mejorar su fiabilidad. La analítica previa al consentimiento, cuando se utilice, se limita a lo necesario y no debe identificar a un usuario menor de edad.',
        'La reproducción de sesiones está desactivada para usuarios menores de 18 años. Para todos los usuarios, Nutree enmascara los campos sensibles, las fotos de comidas, el peso, los objetivos, las pantallas de suscripción y otros contenidos sensibles cuando se utilicen herramientas de reproducción o diagnóstico.',
        'Nutree no utiliza datos de salud, datos de menores ni datos nutricionales sensibles para anuncios conductuales, audiencias similares ni finalidades publicitarias análogas.',
      ],
    },
    {
      title: 'Privacidad de los menores',
      body: [
        'Nutree está destinada a usuarios de 16 años o más. Nutree no permite que los usuarios menores de 16 años creen una cuenta ni usen la App. Conforme a la legislación vietnamita, una persona menor de 16 años se considera menor.',
        'El padre, la madre o el tutor legal puede solicitar el acceso, la rectificación, la exportación, la limitación o la eliminación de los datos de un menor; retirar el consentimiento; o solicitar el cierre de la cuenta a través de la App o en privacy@nutreeai.com.',
        'Si Nutree descubre que ha recopilado datos de un usuario menor de 16 años, restringirá o detendrá el tratamiento y eliminará los datos conforme a lo exigido por la legislación aplicable.',
        'Para los usuarios fuera de Vietnam, Nutree aplica los umbrales de edad y los requisitos de consentimiento parental locales. Si Nutree descubre que ha recopilado datos de un usuario no elegible sin la autorización requerida, restringirá o detendrá el tratamiento y eliminará los datos conforme a lo exigido por la legislación aplicable.',
      ],
    },
    {
      title: 'Conservación de datos',
      body: [
        'Nutree conserva los datos personales mientras su cuenta esté activa y durante el tiempo necesario para prestar el servicio, cumplir la ley, resolver disputas, hacer cumplir los términos, mantener la seguridad o acreditar el historial de consentimientos.',
        'Cuando usted elimina su cuenta, Nutree elimina o desidentifica los datos activos de la cuenta, los registros de comidas y las fotos según su flujo de eliminación. Las copias de seguridad, los registros de seguridad, los registros de pagos y las copias de los proveedores pueden seguir calendarios de conservación distintos cuando sea necesario por motivos legales o técnicos.',
        'Los registros de consentimiento pueden conservarse cuando sea necesario para demostrar que el consentimiento se obtuvo, se modificó o se retiró.',
      ],
    },
    {
      title: 'Sus derechos',
      body: [
        'Según la legislación aplicable, usted puede solicitar el acceso, la rectificación, la exportación, la limitación, la eliminación, la oposición o la retirada del consentimiento respecto de sus datos personales.',
        'Un padre, madre o tutor legal puede ejercer estos derechos en nombre de un menor una vez que Nutree verifique la identidad y la autoridad del solicitante.',
        'Puede presentar solicitudes a través de la App o contactando con privacy@nutreeai.com. Nutree responderá dentro del plazo exigido por la legislación aplicable.',
      ],
    },
    {
      title: 'Seguridad de los datos',
      body: [
        'Nutree utiliza HTTPS/TLS en tránsito, controles de acceso, salvaguardas de los proveedores, monitorización y controles operativos diseñados para proteger los datos personales.',
        'Nutree procura limitar los datos sensibles en los registros, los diagnósticos, la analítica y los flujos de soporte. La monitorización de errores debe depurar correos electrónicos, valores de salud, descripciones de comidas, URL de imágenes y cargas útiles sensibles similares siempre que sea viable.',
        'Ningún sistema es completamente seguro. Si un incidente de datos exige notificación, Nutree notificará a los usuarios, tutores o autoridades afectados conforme a lo exigido por la legislación aplicable.',
      ],
    },
    {
      title: 'Usuarios internacionales y transferencias',
      body: [
        'Nutree es operada por NUTREE AI VIETNAM JOINT STOCK COMPANY. Los datos pueden tratarse en Vietnam y en otras regiones donde operen nuestros proveedores de nube, IA, analítica, pagos, soporte o infraestructura.',
        'Si usted se encuentra en la UE/EEE o en el Reino Unido, se aplica el RGPD o el RGPD del Reino Unido. Nutree trata los datos personales sobre estas bases jurídicas, según se describe en esta Política: ejecución de un contrato para prestar el servicio y las suscripciones; consentimiento, cuando esta Política lo solicita; intereses legítimos en la seguridad y las operaciones del producto cuando la ley lo permite; y obligación legal. Los datos de salud, nutrición y datos relacionados son datos de categoría especial y se tratan con su consentimiento explícito, que usted puede retirar. Puede solicitar el acceso, la rectificación, la supresión, la limitación, la portabilidad o la oposición, y puede retirar el consentimiento. También puede presentar una reclamación ante su autoridad de control local. Las transferencias de datos personales fuera del EEE o del Reino Unido se basan en garantías adecuadas, como las Cláusulas Contractuales Tipo.',
        'La edad a la que una persona puede consentir servicios digitales varía según el país y suele situarse entre los 13 y los 16 años. Cuando la ley local exige el consentimiento parental por debajo de esa edad, ese consentimiento es necesario. La edad mínima de Nutree para crear una cuenta o usar la App es 16 años.',
        'Si usted se encuentra en otro país, incluidos Singapur, Tailandia, Australia, Canadá, Japón, Corea o Brasil, puede tener derechos conforme a la ley local, incluidas la PDPA de Singapur, la PDPA de Tailandia, la LGPD o normas similares. Puede ejercer esos derechos a través de la App o escribiendo a privacy@nutreeai.com.',
        'Los usuarios menores de Estados Unidos pueden requerir consentimiento parental verificable conforme a la COPPA cuando sea aplicable. Cuando se requieran salvaguardas transfronterizas, subencargados o avisos locales, Nutree mantendrá la documentación y las divulgaciones adecuadas.',
      ],
    },
    {
      title: 'Datos de salud del consumidor en Estados Unidos',
      body: [
        'Esta sección se aplica a los usuarios de Estados Unidos, incluso conforme a la ley My Health My Data de Washington y a leyes similares de datos de salud del consumidor en Nevada, Connecticut y otros estados.',
        'Los datos relacionados con la salud que recopila Nutree incluyen registros de alimentos, fotos de comidas, peso y otras medidas corporales, nivel de actividad, objetivos de salud o nutrición, preferencias y restricciones alimentarias, historial nutricional, datos de progreso e información de salud que usted introduce, incluidos los datos de Apple Health o de plataformas similares que usted autorice.',
        'Nutree usa estos datos para ofrecer análisis de comidas, registro de alimentos, estimaciones nutricionales, seguimiento del progreso, sugerencias de comidas personalizadas, operaciones de cuenta y suscripción, soporte, seguridad y cumplimiento legal, según se describe en esta Política.',
        'Nutree comparte estos datos solo con las categorías de proveedores de servicios indicadas en Servicios de terceros: autenticación, análisis de comidas con IA, almacenamiento de imágenes, procesadores de suscripción y pago, analítica de producto, monitorización de errores, API de salud de la plataforma que usted autorice, y proveedores de alimentos, traducción, backend, nube y bases de datos. El intercambio se limita a lo necesario para operar Nutree. Nutree no vende datos de salud del consumidor ni otros datos personales.',
        'Puede solicitar el acceso o la eliminación de estos datos, o retirar el consentimiento, a través de la App, escribiendo a privacy@nutreeai.com o siguiendo los pasos de eliminación de la cuenta en https://nutreeai.com/es/delete-account.',
      ],
    },
    {
      title: 'Cambios en la Política',
      body: [
        'Nutree puede actualizar esta Política para reflejar cambios de producto, tecnológicos, legales u operativos.',
        'Si un cambio afecta de forma sustancial a los menores, a los datos sensibles o a un tratamiento que requiere consentimiento, Nutree solicitará un nuevo consentimiento cuando la ley lo exija, en lugar de basarse únicamente en el uso continuado.',
      ],
    },
    {
      title: 'Contacto',
      body: [
        'Para consultas o solicitudes sobre privacidad, póngase en contacto con NUTREE AI VIETNAM JOINT STOCK COMPANY en privacy@nutreeai.com.',
        'Las notificaciones legales pueden enviarse a legal@nutreeai.com. Nutree podrá publicar datos adicionales de registro de la empresa, dirección y canales de solicitud en la App o en su sitio web a medida que se finalicen.',
      ],
    },
  ],
};
