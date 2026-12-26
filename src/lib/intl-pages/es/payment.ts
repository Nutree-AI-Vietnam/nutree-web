import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const payment: LegalPageContent = {
  title: 'Política de Pago',
  description:
    'Cómo funcionan las compras de Nutree en Apple, Google Play, Paddle y VietQR de pago único, y lo que este sitio web no restaura.',
  toc: 'Índice',
  backHome: 'Volver al inicio',
  home: 'Inicio',
  copyright: 'Nutree. Todos los derechos reservados.',
  links: { privacy: 'Política de Privacidad', terms: 'Términos de Servicio' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.1',
  sections: [
    {
      title: 'Alcance',
      body: [
        `Nutree se ofrece mediante compra dentro de la app en Apple, compra dentro de la app en Google Play, pago web a través de Paddle y una transferencia bancaria única por VietQR. Proveedor: ${LEGAL_COMPANY.legalNameEn}. Dirección: ${LEGAL_COMPANY.addressEn}.`,
      ],
    },
    {
      title: 'Método de pago',
      body: [
        'Compra dentro de la app en Apple: usted paga con el método de pago de la cuenta de Apple. Apple muestra el importe antes de que usted confirme. Se admite un reembolso dentro de los 14 días. Apple decide el reembolso según su propio proceso.',
        'Compra dentro de la app en Google Play: usted paga con el método de pago de la cuenta de Google Play. Google Play muestra el importe antes de que usted confirme. Se admite un reembolso dentro de los 14 días.',
        'Pago web a través de Paddle: Paddle es el comerciante registrado y muestra el importe en su pago. Se admite un reembolso dentro de los 14 días posteriores a una compra en el pago web. Consulte los [Términos del comprador de Paddle](https://www.paddle.com/legal/buyer-terms) y la [Política de Cancelación y Reembolsos](/es/cancellation). Esto no supone renunciar a un derecho del consumidor al que la legislación aplicable no permita renunciar.',
        'VietQR: usted transfiere el importe único que se muestra en el pago. No se renueva automáticamente. Se admite un reembolso dentro de los 14 días posteriores a una compra por VietQR.',
        `${LEGAL_COMPANY.tradeName} no almacena números completos de tarjeta en este sitio web.`,
      ],
    },
    {
      title: 'Proceso de pago',
      body: [
        'Elija el canal que está utilizando. Apple, Google Play, Paddle y la pantalla de VietQR muestran cada uno el importe antes de que usted confirme. Esta página no publica ese importe.',
        'Apple puede solicitar Face ID, Touch ID o una contraseña. El importe confirmado en ese canal es el importe de esa transacción.',
        'El acceso se desbloquea después de una transacción verificada y completada con éxito.',
      ],
    },
    {
      title: 'Activación y restauración',
      body: [
        'Una compra completada es el derecho de acceso correspondiente a esa transacción. Esta página no describe una acción de Restaurar en el sitio web, y no dice que un pago web a través de Paddle o una transferencia por VietQR se restauren automáticamente.',
        `Si falta el acceso, compruebe la red y el estado en el canal con el que pagó y, a continuación, póngase en contacto a través de [Facebook Messenger](https://m.me/1019820571221637) o de ${LEGAL_COMPANY.email}, con su recibo.`,
      ],
    },
    {
      title: 'Renovación automática y cancelación',
      body: [
        'Los planes de Apple y de Google Play se renuevan hasta que se cancelen en esa tienda. El pago web a través de Paddle se renueva hasta que se cancele a través de Paddle. VietQR no se renueva automáticamente.',
        'Eliminar la app o una cuenta de Nutree no cancela una suscripción de Apple, Google Play o Paddle.',
      ],
    },
    {
      title: 'Cargos fallidos, duplicados o no reconocidos',
      body: [
        'Si un cargo falla, siga las indicaciones del canal que utilizó: Apple, Google Play o Paddle. Una transferencia por VietQR es única; si no se completa, el pago puede mostrar el importe de nuevo. Esta página no añade un plazo para reintentarlo.',
        `Ante un cargo duplicado o no reconocido, revise el historial en el canal que se lo facturó. En el caso de una compra de Apple, revise también la cuenta de Apple y Compartir en familia si lo gestiona otra persona. A continuación, póngase en contacto a través de [Facebook Messenger](https://m.me/1019820571221637) o de ${LEGAL_COMPANY.email}, con el recibo. No envíe un número completo de tarjeta.`,
      ],
    },
    {
      title: 'Contacto',
      body: [
        `Ayuda con pagos: [Facebook Messenger](https://m.me/1019820571221637) o ${LEGAL_COMPANY.email}. Consulte también la [Política de Cancelación y Reembolsos](/es/cancellation).`,
      ],
    },
  ],
};
