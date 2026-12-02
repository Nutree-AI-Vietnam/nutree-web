import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const pricing: LegalPageContent = {
  title: 'Política de Precios',
  description:
    'Cómo se informan y se confirman los precios de las suscripciones de Nutree. Los importes exactos se muestran en la app antes de pagar.',
  toc: 'Índice',
  backHome: 'Volver al inicio',
  home: 'Inicio',
  copyright: 'Nutree. Todos los derechos reservados.',
  links: { privacy: 'Política de Privacidad', terms: 'Términos de Servicio' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: 'Sobre esta política',
      body: [
        `Documento 03/2026/CSG-NT. Esta Política de Precios se aplica a los planes de suscripción digital de Nutree que ofrece en Vietnam ${LEGAL_COMPANY.legalNameEn} (nombre comercial: ${LEGAL_COMPANY.tradeName}).`,
        `Número de registro empresarial: ${LEGAL_COMPANY.taxId}. Domicilio social: ${LEGAL_COMPANY.addressEn}. Sitio web: ${LEGAL_COMPANY.websiteDisplay}. Soporte: ${LEGAL_COMPANY.email}.`,
        'Se ha elaborado tomando como referencia la normativa vietnamita sobre precios, protección del consumidor y comercio electrónico.',
        'Las compras se completan mediante compra dentro de la app en Apple, compra dentro de la app en Google Play, pago web a través de Paddle o una transferencia bancaria única por VietQR.',
      ],
    },
    {
      title: 'Dónde se indican los precios',
      body: [
        'Esta página de política no fija el precio. El pago por VietQR en vietnamita de este sitio web muestra el importe anual en esa pantalla antes de que usted realice la transferencia. Apple muestra su importe en la hoja de confirmación de Apple. Google Play muestra su importe en Google Play. Paddle muestra su importe en el pago de Paddle. El importe que usted confirma en la pantalla que está utilizando es el importe de esa compra.',
      ],
    },
    {
      title: 'Tipos de plan',
      body: [
        'Apple, Google Play y Paddle pueden ofrecer planes de renovación automática. El nombre del plan, el período y el precio aparecen en ese canal antes de que usted confirme. Esta página no enumera esos precios.',
        'El pago por VietQR del sitio web ofrece un solo plan: una transferencia anual única. No ofrece un plan mensual por VietQR. VietQR no se renueva automáticamente. Cómo cancelar un plan con renovación: [Cancelación y reembolsos](/es/cancellation).',
      ],
    },
    {
      title: 'Qué obtiene después de la compra',
      body: [
        'Una vez confirmado el pago, su cuenta desbloquea las funciones de pago descritas en la pantalla de compra en el momento de su transacción; por ejemplo, planificación nutricional personalizada, herramientas de registro y análisis de comidas, seguimiento del progreso y otras funciones de Nutree que publiquemos.',
        'La lista exacta de funciones se muestra antes de que usted confirme. Podemos mejorar o sustituir funciones con el tiempo sin eliminar el acceso de pago principal durante un período que usted ya haya pagado, salvo que el cambio sea necesario por motivos de seguridad, legales, de normas de las plataformas o por una razón técnica legítima. Le notificaremos los cambios que le afecten de forma sustancial.',
      ],
    },
    {
      title: 'Precio mostrado y cargo final',
      body: [
        'Cada canal muestra el importe antes de que usted confirme. Apple lo muestra en una compra dentro de la app en Apple, Google Play en una compra en Google Play, Paddle en el pago de Paddle y VietQR como el importe de la transferencia única.',
        'El importe que usted confirma en ese canal es el importe de esa compra. Esta página no publica el precio. Los impuestos o la forma de mostrar la moneda siguen lo que establezca ese canal.',
      ],
    },
    {
      title: 'Códigos promocionales, referidos y ofertas especiales',
      body: [
        'Nutree puede permitir un código promocional o un código de referido antes de la compra, o realizar una oferta por tiempo limitado o un experimento de precios.',
        'Cada programa tiene sus propios requisitos de elegibilidad, duración, público, límites de uso y descuento. Las ofertas no pueden canjearse por dinero en efectivo, no son acumulables salvo que así lo indiquemos, y pueden rechazarse si han caducado, si no se cumplen los requisitos, si ya se han utilizado o si se han usado de forma abusiva.',
        'Si una oferta modifica el importe que usted paga, ese importe seguirá apareciendo en el canal en el que confirma (Apple, Google Play, Paddle o la pantalla de VietQR) antes de que pague.',
      ],
    },
    {
      title: 'Renovación automática y cambios de precio',
      body: [
        'Las compras de Apple, Google Play y Paddle pueden renovarse hasta que usted cancele en ese canal. Cualquier cargo posterior es el que ese canal muestre. VietQR no se renueva automáticamente. Esta página no fija un precio de renovación.',
        'Podemos ajustar los precios de los ciclos futuros. Cuando la plataforma lo exija, se le notificará y es posible que deba aceptar el nuevo precio. No cobraremos importes adicionales por la parte de un ciclo que usted ya haya pagado.',
        'Un precio mostrado en un momento dado no es una promesa de que nunca vaya a cambiar. Los precios promocionales se aplican únicamente conforme a las condiciones publicadas para esa oferta.',
      ],
    },
    {
      title: 'Si un precio parece incorrecto',
      body: [
        'Si la pantalla de Nutree y el importe de confirmación en Apple, Google Play, Paddle o la pantalla de VietQR difieren, compruebe el importe en ese canal antes de confirmar.',
        `Si un cargo ya realizado parece incorrecto, póngase en contacto a través de [Facebook Messenger](https://m.me/1019820571221637) o de ${LEGAL_COMPANY.email}, con el recibo de ese canal. Consulte [Pago](/es/payment) y [Cancelación y reembolsos](/es/cancellation).`,
      ],
    },
    {
      title: 'Contacto',
      body: [
        `Consultas sobre esta Política de Precios: ${LEGAL_COMPANY.legalNameEn}; correo electrónico ${LEGAL_COMPANY.email}; sitio web ${LEGAL_COMPANY.websiteDisplay}.`,
        'Relacionado: [Política de Pago](/es/payment) · [Cancelación y reembolsos](/es/cancellation) · [Reclamaciones](/es/complaints).',
      ],
    },
    {
      title: 'Entrada en vigor y actualizaciones',
      body: [
        `Esta política entra en vigor el ${LEGAL_COMPANY.effectiveDate}, versión ${LEGAL_COMPANY.version}, para el producto Nutree prestado por ${LEGAL_COMPANY.tradeName}.`,
        'Publicamos esta política en nuestro sitio web oficial y/o en la app. Ante cambios sustanciales, actualizaremos la fecha de entrada en vigor y se lo notificaremos de forma adecuada antes de que el cambio se aplique, salvo que la ley exija su aplicación inmediata.',
        'Cuando la presentación de los precios o las condiciones de facturación cambien de forma sustancial, actualizamos esta política y las pantallas de compra dentro de la app según sea necesario.',
      ],
    },
  ],
};
