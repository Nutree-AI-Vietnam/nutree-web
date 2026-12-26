import type { TranslationStrings } from '../../translations';

export const faq: TranslationStrings['faq'] = {
  pageTitle: 'Preguntas frecuentes',
  pageDescription:
    'Encuentra respuestas a las preguntas más habituales sobre Nutree: registro de comidas, suscripciones, eliminación de la cuenta, idiomas y cómo contactar con soporte.',
  sections: [
    {
      title: 'Primeros pasos',
      items: [
        {
          question: '¿Qué es Nutree AI?',
          answer:
            'Nutree es un asistente de nutrición con IA que registra tus macros, planifica tus comidas y adapta tus objetivos diarios de forma automática. No es solo un contador de calorías: entiende tus metas y ajusta tu presupuesto semanal para que te mantengas en el camino en tu vida real.',
        },
        {
          question: '¿Cómo creo una cuenta?',
          answer:
            'Descarga la app de Nutree e inicia sesión con tu cuenta de Google o de Apple. No necesitas correo electrónico ni contraseña.',
        },
        {
          question: '¿Qué idiomas admite Nutree?',
          answer:
            'La app de Nutree admite 16 idiomas: inglés, vietnamita, español, francés, alemán, japonés, chino simplificado, chino tradicional, coreano, tailandés, indonesio, malayo, ruso, jemer, birmano y árabe. Las páginas principales de nutreeai.com están disponibles en esos mismos 16 idiomas; el blog está en inglés, vietnamita y japonés.',
        },
      ],
    },
    {
      title: 'Seguimiento de comidas',
      items: [
        {
          question: '¿Cómo registro una comida?',
          answer:
            'Puedes registrar una comida haciendo una foto, escaneando un código de barras o describiéndola con texto sencillo. La IA descompone los ingredientes y calcula los macros automáticamente.',
        },
        {
          question: '¿Qué tan precisa es el escaneo de comidas con IA?',
          answer:
            'La IA analiza cada ingrediente por separado para lograr una alta precisión. Siempre puedes revisar y editar los resultados después de escanear.',
        },
        {
          question: '¿Puedo editar una comida después de escanearla?',
          answer:
            'Sí. Toca cualquier comida registrada para editar los ingredientes, ajustar las porciones o añadir los que falten.',
        },
        {
          question: '¿Qué pasa si la IA no reconoce mi comida?',
          answer:
            'Usa la entrada manual de texto para describir tu comida. La IA entiende la mayoría de las descripciones de alimentos en los 16 idiomas de la app.',
        },
        {
          question: '¿Cuántas comidas puedo escanear?',
          answer:
            'Tu plan personalizado incluye escaneos con IA ilimitados, sugerencias de comidas y todas las funciones.',
        },
      ],
    },
    {
      title: 'Nutrición y objetivos',
      items: [
        {
          question: '¿Cómo se calculan mis objetivos diarios?',
          answer:
            'Los objetivos diarios se basan en tus medidas corporales, tu nivel de actividad y tu meta, usando el TDEE (gasto energético total diario) con fórmulas basadas en evidencia.',
        },
        {
          question: '¿Qué es la función de presupuesto semanal?',
          answer:
            'Tienes un presupuesto semanal de calorías, no siete días idénticos. Si comes menos al principio, tus objetivos diarios posteriores pueden subir; si comes más, pueden bajar. Mañana no vuelve a tu plan diario original. La proteína se mantiene fija; los carbohidratos y las grasas pueden variar. Es una regla de producto de Nutree, basada en el contexto del balance energético semanal, no un protocolo clínico de ciclado de carbohidratos.',
        },
        {
          question: '¿Puedo ajustar mis objetivos de nutrición?',
          answer:
            'Sí. Actualiza tu meta (definición, volumen o recomposición) y tus medidas corporales cuando quieras en Ajustes → Mi plan.',
        },
        {
          question: '¿Cómo se ajusta Nutree cuando cambia mi día?',
          answer:
            'De forma automática. Las calorías que no usaste o las que te sobraron se reparten entre los días que aún quedan de la semana, con límites a la variación diaria. El plan diario original es la base, no un reinicio para el día siguiente.',
        },
      ],
    },
    {
      title: 'Sugerencias de comidas',
      items: [
        {
          question: '¿Cómo funcionan las sugerencias de comidas con IA?',
          answer:
            'Las sugerencias se generan según los macros diarios que te quedan, tu preferencia de tiempo de cocción y los ingredientes que tengas. Cada sugerencia incluye porciones y recetas paso a paso.',
        },
        {
          question: '¿Puedo recibir sugerencias en mi idioma?',
          answer:
            'Sí. Los nombres, las descripciones y las recetas de las comidas se generan en el idioma de la app que hayas elegido.',
        },
        {
          question: '¿Puedo filtrar por tiempo de cocción o por ingredientes?',
          answer:
            'Sí. Indica el tiempo de cocción del que dispones y enumera los ingredientes que tienes a mano antes de generar las sugerencias.',
        },
      ],
    },
    {
      title: 'Suscripción y precios',
      items: [
        {
          question: '¿Nutree tiene un plan gratuito?',
          answer:
            'No. Nutree no tiene un plan gratuito. Nutree está disponible mediante planes Premium personalizados. Tu precio y las condiciones de facturación se muestran antes de que te suscribas.',
        },
        {
          question: '¿Qué incluye un plan personalizado?',
          answer:
            'Tu plan incluye escaneos con IA ilimitados, sugerencias de comidas y toda la experiencia de Nutree adaptada a tus metas.',
        },
        {
          question: '¿Cómo cancelo mi suscripción?',
          answer:
            'iOS: Ajustes → ID de Apple → Suscripciones → Nutree → Cancelar. Eliminar la app no cancela la facturación. Android: Google Play → Perfil → Pagos y suscripciones → Suscripciones → Nutree → Cancelar. Pago web con Paddle: usa el enlace «Gestionar suscripción» del correo de la transacción de Paddle o visita paddle.net. VietQR es una transferencia única y no tiene una renovación que cancelar.',
        },
        {
          question: '¿Cuándo se me cobrará Premium?',
          answer:
            'Solo después de que confirmes la compra en el canal que estés usando. Apple, Google Play, Paddle y el pago por VietQR muestran el importe antes de que confirmes. Esta página no publica ese precio. VietQR es una transferencia única y no se renueva automáticamente.',
        },
        {
          question: '¿Cómo solicito un reembolso?',
          answer:
            'Nutree admite un reembolso dentro de los 14 días posteriores a la compra. Esto cubre las compras por VietQR y web, Google Play y la App Store. En las compras de la App Store, Apple decide el reembolso según su propio proceso en reportaproblem.apple.com. En Google Play, solicita el reembolso en Google Play; dentro de las 48 horas siguientes a un cargo, Google revisa esas solicitudes. Pasadas las 48 horas, contacta con Nutree. Cancelar una suscripción de Google Play detiene las renovaciones, pero no reembolsa por sí solo un cargo ya realizado. Paddle es el comerciante registrado del pago web, y los términos del comprador están en https://www.paddle.com/legal/buyer-terms. Esa referencia no supone renunciar a un derecho del consumidor al que la ley no permita renunciar. VietQR no se renueva automáticamente. Ayuda: https://m.me/1019820571221637 o support@nutreeai.com. Pasos publicados: nutreeai.com/es/cancellation.',
        },
        {
          question: '¿Cómo restauro mi compra en un dispositivo nuevo?',
          answer:
            'Una suscripción de Apple o de Google Play se puede restaurar en la app de Nutree iniciando sesión con la misma cuenta de la tienda. Esta respuesta no dice que un pago web con Paddle o una transferencia por VietQR se restauren automáticamente. Si no tienes acceso, contacta con https://m.me/1019820571221637 o con support@nutreeai.com.',
        },
      ],
    },
    {
      title: 'Privacidad y datos',
      items: [
        {
          question: '¿Mis datos de alimentación son privados?',
          answer:
            'Sí. Tus datos se almacenan de forma segura en nuestros servidores en la nube. Nutree no vende datos personales. Los datos solo se comparten con los proveedores de servicios necesarios para operar Nutree, según se indica en la Política de Privacidad: https://nutreeai.com/es/privacy.',
        },
        {
          question: '¿Guardan mis fotos de comidas?',
          answer:
            'Las fotos de comidas se guardan para tu historial de comidas y para volver a analizarlas. Lo que este sitio web hace y no hace cuando se elimina una cuenta se explica en nutreeai.com/es/delete-account.',
        },
        {
          question: '¿Cómo elimino mi cuenta?',
          answer:
            'En la app de Nutree, abre Ajustes → Gestión de la cuenta → Eliminar cuenta. Eliminar la cuenta no cancela una suscripción de la App Store, de Google Play ni de otra tienda. Este sitio web no elimina la cuenta por ti y no indica una fecha de borrado. Pasos: nutreeai.com/es/delete-account.',
        },
      ],
    },
    {
      title: 'Solución de problemas',
      items: [
        {
          question: 'El escaneo de comidas no funciona, ¿qué hago?',
          answer:
            'Asegúrate de tener buena iluminación, sujeta el teléfono con firmeza y mantén el plato completo dentro del encuadre. Si sigue fallando, prueba con la entrada manual de texto.',
        },
        {
          question: 'Mis objetivos diarios parecen incorrectos.',
          answer:
            'Revisa tus medidas corporales y tu meta en Ajustes → Mi plan. Los objetivos se actualizan automáticamente cuando haces cambios.',
        },
        {
          question: '¿Cómo contacto con soporte?',
          answer:
            'Escríbenos a support@nutreeai.com, envíanos un mensaje por Facebook Messenger o síguenos en TikTok @nutree.ai.',
        },
      ],
    },
  ],
};
