import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const usage: LegalPageContent = {
  title: 'Política de Uso',
  description:
    'Lo que esta página dice sobre el pago en el sitio web de Nutree. No dice que el sitio web envíe un correo de activación ni un deeplink.',
  toc: 'Índice',
  backHome: 'Volver al inicio',
  home: 'Inicio',
  copyright: 'Nutree. Todos los derechos reservados.',
  links: { privacy: 'Política de Privacidad', terms: 'Términos de Servicio' },
  effectiveDate: '27/08/2026',
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: 'Alcance',
      body: [
        `Esta Política de Uso se refiere al sitio web de Nutree (${LEGAL_COMPANY.websiteDisplay}). Proveedor: ${LEGAL_COMPANY.legalNameEn}. Correo electrónico publicado de la empresa: ${LEGAL_COMPANY.email}.`,
        'La página de compra en vietnamita puede mostrar una transferencia anual única por VietQR. La página de compra en inglés no muestra ese pago por VietQR. La compra dentro de la app en Apple, la compra dentro de la app en Google Play y el pago web a través de Paddle se describen en la [Política de Pago](/es/payment). Esta página no dice que esos tres canales utilicen un deeplink del sitio web.',
        'Esta página no dice que el sitio web envíe un correo de activación ni un deeplink.',
      ],
    },
    {
      title: 'Paso 1 — Elija un plan en el sitio web',
      body: [
        'En la página de compra en vietnamita, VietQR se ofrece para un solo plan: una transferencia anual única. Esta página no dice que ese pago ofrezca un plan mensual.',
        'El importe que aparece en la pantalla que está utilizando es el importe correspondiente a esa pantalla. Esta página no publica un segundo precio.',
      ],
      images: [
        {
          src: '/images/vi/dashboard.webp',
          alt: 'Vista previa de la app de Nutree',
          caption: 'Ilustración de la app de Nutree.',
        },
      ],
    },
    {
      title: 'Paso 2 — Complete el pago',
      body: [
        'Siga las instrucciones de pago que aparecen en pantalla (por ejemplo, transferencia bancaria con VietQR y el importe exacto indicado).',
        'Transfiera el importe exacto y conserve su recibo de pago o la referencia de la transacción.',
        `Si el pago le pide que envíe un recibo, envíelo a través de [Facebook Messenger](https://m.me/1019820571221637) o a ${LEGAL_COMPANY.email}, junto con el concepto de la transferencia o la referencia del pedido.`,
      ],
      images: [
        {
          src: '/pay/mbbank-vietqr.png',
          alt: 'Ejemplo de pago de Nutree mediante transferencia bancaria con VietQR',
          caption: 'Ejemplo: escanee el código VietQR o copie los datos bancarios y luego transfiera el importe exacto.',
        },
      ],
    },
    {
      title: 'Paso 3 — Correo electrónico y enlaces',
      body: [
        'Esta página no dice que a un pago realizado en el sitio web le siga un correo de activación o un deeplink.',
        'Si recibe un mensaje sobre una compra, compruebe quién lo envió antes de abrir un enlace. Nutree no solicita contraseñas bancarias por correo electrónico ni por chat.',
        `Si necesita ayuda, póngase en contacto a través de [Facebook Messenger](https://m.me/1019820571221637) o de ${LEGAL_COMPANY.email}, con su comprobante de pago y la dirección de correo electrónico que utilizó.`,
      ],
    },
    {
      title: 'Paso 4 — Uso de la app',
      body: [
        'Esta página no ofrece pasos de activación específicos para cada dispositivo.',
        'La compra dentro de la app en Apple, la compra dentro de la app en Google Play y el pago web a través de Paddle se rigen por la [Política de Pago](/es/payment). No utilizan la pantalla de VietQR en vietnamita.',
        'Instale Nutree desde la tienda de su dispositivo si aún no la tiene.',
      ],
      images: [
        {
          src: '/images/vi/meal-scanning.webp',
          alt: 'Escaneo de comidas en Nutree',
          caption: 'Ilustración del escaneo de comidas en la app de Nutree.',
        },
      ],
    },
    {
      title: 'Coincidencia de la cuenta y seguridad',
      body: [
        'Cuando una pantalla le pida iniciar sesión, utilice el correo electrónico que esa pantalla solicite.',
        'Si recibe un enlace sobre una compra, no lo comparta. Esta página no indica cuánto tiempo dura un enlace.',
        'Nutree no solicita su contraseña bancaria por correo electrónico ni por chat.',
      ],
    },
    {
      title: 'Resolución de problemas',
      body: [
        `No ha llegado ningún correo del sitio web: esta página no dice que el sitio web envíe uno. Si necesita ayuda, póngase en contacto a través de [Facebook Messenger](https://m.me/1019820571221637) o de ${LEGAL_COMPANY.email}, con el comprobante de pago.`,
        `Si no aparece el acceso de pago, póngase en contacto a través del mismo enlace de Messenger o de ${LEGAL_COMPANY.email}, con su recibo.`,
      ],
    },
    {
      title: 'Políticas relacionadas',
      body: [
        'Consulte también: [Política de Pago](/es/payment) · [Política de Precios](/es/pricing) · [Cancelación y reembolsos](/es/cancellation) · [Reclamaciones y soporte](/es/complaints) · [Términos de Servicio](/es/terms).',
      ],
    },
  ],
};
