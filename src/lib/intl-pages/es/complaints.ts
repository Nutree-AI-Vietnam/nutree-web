import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const complaints: LegalPageContent = {
  title: 'Reclamaciones y Soporte',
  description:
    'Cómo recibe y resuelve Nutree los comentarios, las solicitudes de soporte y las reclamaciones sobre cuentas, pagos y datos.',
  toc: 'Índice',
  backHome: 'Volver al inicio',
  home: 'Inicio',
  copyright: 'Nutree. Todos los derechos reservados.',
  links: { privacy: 'Política de Privacidad', terms: 'Términos de Servicio' },
  tableHeaders: ['Paso', 'Etapa', 'Plazo indicado en esta página'],
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: 'Alcance y principios',
      body: [
        `Se aplica al soporte y a las reclamaciones sobre cuentas, funciones, precios, pagos, renovaciones, terminación, datos y calidad del servicio de Nutree. Proveedor: ${LEGAL_COMPANY.legalNameEn}. Dirección: ${LEGAL_COMPANY.addressEn}.`,
        'La recepción es gratuita. Actuamos de buena fe, protegemos la información de quien nos escribe y no solicitaremos contraseñas, códigos de un solo uso (OTP), CVV ni números completos de tarjeta de pago.',
      ],
    },
    {
      title: 'Canales de recepción',
      body: [
        `Correo electrónico publicado de la empresa: ${LEGAL_COMPANY.email}.`,
        `La ayuda con pagos y acceso utiliza los mismos contactos que la Política de Pago: [Facebook Messenger](https://m.me/1019820571221637) o ${LEGAL_COMPANY.email}.`,
        'Soporte o comentarios dentro de la app, cuando estén disponibles.',
        `Correo postal: ${LEGAL_COMPANY.legalNameEn}, ${LEGAL_COMPANY.addressEn}.`,
        `Sitio web: ${LEGAL_COMPANY.websiteDisplay}.`,
        'Esta página no establece un orden de preferencia entre estos contactos ni publica un plazo de respuesta.',
      ],
    },
    {
      title: 'Información que debe proporcionar',
      body: [
        'Nombre o cuenta y correo electrónico registrado.',
        'Qué ocurrió, cuándo y qué función o plan estaba implicado.',
        'El recibo del canal que le cobró (Apple, Google Play, Paddle o la transferencia por VietQR), si la reclamación se refiere a un pago. Puede ocultar los datos que no sean necesarios.',
        'Capturas de pantalla, versión de la app, dispositivo y pasos que ya haya probado.',
        'El resultado que desea obtener. No envíe nunca contraseñas, códigos OTP ni números completos de tarjeta.',
      ],
    },
    {
      title: 'Proceso',
      body: [
        'Esta página no publica un compromiso de 3, 7 o 15 días hábiles. Aquí no se indica ningún plazo sustitutivo.',
      ],
      table: [
        ['1', 'Recepción y clasificación', 'Esta página no publica ningún plazo'],
        ['2', 'Verificación', 'Esta página no publica ningún plazo'],
        ['3', 'Propuesta de resolución', 'Esta página no publica ningún plazo'],
        ['4', 'Casos complejos', 'Esta página no publica ningún plazo'],
        ['5', 'Resultado / reconsideración', 'Esta página no publica ningún plazo'],
      ],
    },
    {
      title: 'Resultados y escalamiento',
      body: [
        'Los resultados pueden incluir orientación, corrección de errores, ayuda con el derecho de acceso o una respuesta por escrito. Nutree admite un reembolso dentro de los 14 días posteriores a la compra, que cubre las compras por VietQR y web, Google Play y la App Store. En las compras de la App Store, Apple decide el reembolso según su propio proceso. Google Play revisa las solicitudes de reembolso realizadas dentro de las 48 horas siguientes a un cargo. Pasado ese plazo, las revisa Nutree. Consulte la política de Cancelación y reembolsos.',
        'Puede solicitar una reconsideración aportando nuevas pruebas. También puede dirigirse a las autoridades de consumo o a los tribunales conforme a la legislación vietnamita. Esta política no limita los derechos del consumidor a los que no se pueda renunciar.',
      ],
    },
  ],
};
