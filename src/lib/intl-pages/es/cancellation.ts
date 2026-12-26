import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const cancellation: LegalPageContent = {
  title: 'Política de Cancelación y Reembolsos',
  description:
    'Cómo cancelar una suscripción de Nutree, qué acceso se mantiene tras cancelar y cómo se gestionan los reembolsos en cada tienda.',
  toc: 'Índice',
  backHome: 'Volver al inicio',
  home: 'Inicio',
  copyright: 'Nutree. Todos los derechos reservados.',
  links: { privacy: 'Política de Privacidad', terms: 'Términos de Servicio' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.2',
  sections: [
    {
      title: 'Resumen',
      body: [
        `Nutree se vende a través de cuatro canales: compra dentro de la app en Apple, compra dentro de la app en Google Play, pago web a través de Paddle y una transferencia bancaria única por VietQR. Proveedor: ${LEGAL_COMPANY.legalNameEn}. Dirección: ${LEGAL_COMPANY.addressEn}. Ayuda para cancelaciones: Facebook Messenger o ${LEGAL_COMPANY.email}.`,
        'Las compras de Apple, Google Play y Paddle pueden renovarse hasta que se cancelen en ese canal. VietQR es un pago único y no se renueva automáticamente.',
        'Nutree admite un reembolso dentro de los 14 días posteriores a la compra. Esto cubre las compras por VietQR y web, Google Play y la App Store. En las compras de la App Store, Apple decide el reembolso según su propio proceso. Paddle es el comerciante registrado del pago web. Consulte los [Términos del comprador de Paddle](https://www.paddle.com/legal/buyer-terms). Esto no supone renunciar a un derecho del consumidor al que la legislación aplicable no permita renunciar.',
      ],
    },
    {
      title: 'Cómo cancelar',
      body: [
        'Pago web de Nutree (Paddle): utilice el enlace «Gestionar suscripción» del correo electrónico de su transacción de Paddle o visite [paddle.net](https://paddle.net).',
        'Compra dentro de la app en Apple: abra Ajustes en su iPhone o iPad, toque su nombre y, a continuación, toque Suscripciones. Seleccione Nutree, toque Cancelar suscripción y confirme.',
        'Compra dentro de la app en Google Play: Google Play → Perfil → Pagos y suscripciones → Suscripciones → Nutree → Cancelar.',
        'VietQR: no hay ninguna renovación que cancelar. La transferencia es única. Se admite un reembolso dentro de los 14 días posteriores a una compra por VietQR; contacte con Nutree con el justificante de la transferencia.',
        'Eliminar la app de Nutree o su cuenta de Nutree no cancela una suscripción de Apple, Google Play o Paddle.',
      ],
    },
    {
      title: 'Qué ocurre después de cancelar',
      body: [
        'Tras una cancelación correcta, la renovación automática se detiene. Usted conserva las funciones de pago hasta el final del período de facturación en curso que ya haya pagado.',
        'Cuando finaliza el período, el acceso de pago termina, salvo que vuelva a suscribirse. Las funciones gratuitas o limitadas (si las hay) pueden seguir disponibles según el diseño del producto.',
        'Puede volver a suscribirse más adelante a través de cualquier canal de compra de Nutree disponible.',
      ],
    },
    {
      title: 'Pago web a través de Paddle',
      body: [
        'Las compras realizadas mediante el pago web de Nutree son procesadas por Paddle. Paddle es el comerciante registrado de esas compras.',
        'Se admite un reembolso dentro de los 14 días posteriores a una compra en el pago web. Solicítelo a través de Paddle o contacte con Nutree. Consulte los [Términos del comprador de Paddle](https://www.paddle.com/legal/buyer-terms).',
        'Esto no supone renunciar a un derecho del consumidor al que la legislación aplicable no permita renunciar.',
        `Para obtener ayuda para localizar una transacción de Paddle, utilice Facebook Messenger o escriba a ${LEGAL_COMPANY.email} indicando el correo electrónico de su cuenta de Nutree, el ID de la transacción, la fecha y el importe.`,
      ],
    },
    {
      title: 'Reembolsos de compras dentro de la app en Google Play',
      body: [
        'Dentro de las 48 horas siguientes a un cargo de Google Play, puede solicitar un reembolso en Google Play con la cuenta que realizó el pago. Google revisa y resuelve estas solicitudes. Consulte [Solicitar un reembolso en Google Play](https://support.google.com/googleplay/answer/15574897).',
        'Se admite un reembolso dentro de los 14 días posteriores a una compra en Google Play. Transcurridas 48 horas, póngase en contacto con Nutree. Revisamos cada solicitud y podemos realizar el reembolso a través de Google Play.',
        'Cancelar una suscripción de Google Play detiene las renovaciones futuras. No reembolsa un cargo ya realizado.',
        `Para ponerse en contacto con Nutree, utilice Facebook Messenger o escriba a ${LEGAL_COMPANY.email} indicando el correo electrónico de su cuenta de Nutree y el número de pedido que figura en su recibo de Google Play.`,
      ],
    },
    {
      title: 'Reembolsos de compras dentro de la app en iOS (Apple App Store)',
      body: [
        'Se admite un reembolso dentro de los 14 días posteriores a una compra en la App Store. Para las compras procesadas por la Apple App Store, Apple decide el reembolso según su propio proceso.',
        'Visite [reportaproblem.apple.com](https://reportaproblem.apple.com), inicie sesión con el ID de Apple utilizado en la compra, seleccione la transacción de Nutree y envíe la solicitud de reembolso.',
        `Para obtener ayuda con la activación o con la falta de acceso tras un pago en la App Store, utilice Facebook Messenger o escriba a ${LEGAL_COMPANY.email} indicando el correo electrónico de su cuenta de Nutree y el recibo de Apple o el ID de la transacción.`,
      ],
    },
    {
      title: 'Eliminación de la cuenta frente a cancelación',
      body: [
        'Cancele una suscripción de Apple, Google Play o Paddle en ese canal, siguiendo los pasos anteriores. VietQR no se renueva, por lo que no hay ninguna renovación que cancelar.',
        'Eliminar la cuenta de Nutree = el control de la cuenta dentro de la app descrito en la página pública de eliminación. Esta política no promete una fecha en la que se borren los datos.',
        'Son acciones distintas. Eliminar la cuenta no cancela una suscripción de Apple, Google Play o Paddle.',
      ],
    },
    {
      title: 'Contacto y reclamaciones',
      body: [
        `Ayuda para cancelaciones: [Facebook Messenger](https://m.me/1019820571221637) o ${LEGAL_COMPANY.email}.`,
        'Para reclamaciones formales o escalamientos, consulte nuestra [Política de Reclamaciones](/es/complaints).',
      ],
    },
  ],
};
