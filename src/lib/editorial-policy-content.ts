import { SITE_CONFIG } from './constants';
import { LEGAL_COMPANY } from './legal-company';
import {
  EDITORIAL_PATH,
  EDITORIAL_POLICY_DATE,
  type EditorialLanguage,
} from './editorial-paths';
import { ORGANIZATION_ID, organization, WEBSITE_ID } from './structured-data';

export {
  EDITORIAL_ALTERNATES,
  EDITORIAL_LINK_LABEL,
  EDITORIAL_PATH,
  EDITORIAL_POLICY_DATE,
  editorialByline,
  editorialFromPath,
  editorialPath,
  isEditorialLanguage,
  type EditorialLanguage,
} from './editorial-paths';

interface EditorialSource {
  label: string;
  href: string;
}

interface EditorialCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  bylineTitle: string;
  byline: string[];
  numbersTitle: string;
  numbers: string[];
  sourcesTitle: string;
  sources: EditorialSource[];
  logsTitle: string;
  logs: string[];
  logsExampleLabel: string;
  logsExampleHref: string;
  updatesTitle: string;
  updates: string[];
  limitsTitle: string;
  limits: string[];
  relatedTitle: string;
  related: EditorialSource[];
}

const LOG_ARTICLE = '/blog/mon-viet-duoc-log-nhieu-nhat';
const USDA = 'https://fdc.nal.usda.gov/';
const VIETNAMESE_TABLE = 'https://tamanhhospital.vn/bang-calo-thuc-pham/';
const INTA_TABLE = 'https://vidanutritiva.com/alimentos-chile';
const BEDCA_TABLE = 'https://deporte-nutricion.net/tabla-alimentos-proteinas-calorias-macronutrientes-bedca';
const FAO_TABLE = 'https://www.fao.org/4/w0073s/w0073s1x.htm';

const EMAIL = LEGAL_COMPANY.email;

export const EDITORIAL_COPY: Record<EditorialLanguage, EditorialCopy> = {
  vi: {
    metaTitle: 'Chính sách biên tập | Nutree',
    metaDescription:
      'Bài trên Nutree do Đội ngũ Nutree viết. Trang này nói số calo lấy từ bảng thành phần nào, số liệu log trong app được gộp thế nào, và cách đính chính.',
    h1: 'Chính sách biên tập',
    intro:
      'Trang này ghi cách Nutree ký tên bài viết, lấy số calo, công bố số liệu tổng hợp từ app, và sửa khi có lỗi. Không có tên bác sĩ hay chuyên gia dinh dưỡng đứng sau byline.',
    bylineTitle: 'Ai viết',
    byline: [
      'Bài trên blog tiếng Việt ký tên Đội ngũ Nutree. Blog tiếng Anh ký The Nutree team, blog tiếng Tây Ban Nha ký El equipo de Nutree. Đó là byline chung của đội ngũ, không phải tên một người, và không phải huy hiệu đã được bác sĩ duyệt.',
      'Nutree không ghi học vị, chứng chỉ hay ảnh chân dung tác giả, vì chưa có người thật được xác nhận cho vai trò đó. Người đại diện trên đăng ký doanh nghiệp không phải tác giả bài viết.',
    ],
    numbersTitle: 'Số calo trong bài được ước tính thế nào',
    numbers: [
      'Số calo của một món là ước tính. Bài cộng khẩu phần ví dụ với giá trị trên 100 g lấy từ bảng thành phần thực phẩm mà bài đó dẫn. Khẩu phần trong ví dụ là giả định của bài khi bài nói rõ như vậy, không phải một suất chuẩn của mọi quán.',
      'Mỗi bài liệt kê nguồn của chính bài đó. Nguồn dưới đây là các bảng thành phần đã được dẫn trong bài trên site, không phải danh sách mọi trang web từng được nhắc tới.',
    ],
    sourcesTitle: 'Bảng thành phần đang được dẫn',
    sources: [
      {
        label: 'Bảng thành phần thực phẩm Việt Nam, Viện Dinh dưỡng Quốc gia. Các bài trích bảng này qua trang tổng hợp của BVĐK Tâm Anh.',
        href: VIETNAMESE_TABLE,
      },
      { label: 'USDA FoodData Central, bộ dữ liệu thành phần thực phẩm của Bộ Nông nghiệp Hoa Kỳ.', href: USDA },
      {
        label: 'Tabla de Composición de Alimentos de Chile (INTA). Bài tiếng Tây Ban Nha dẫn bảng này qua trang vidanutritiva.com.',
        href: INTA_TABLE,
      },
      {
        label: 'BEDCA, cơ sở dữ liệu thành phần thực phẩm của Tây Ban Nha, khi một bài tiếng Tây Ban Nha dẫn số liệu BEDCA.',
        href: BEDCA_TABLE,
      },
      { label: 'Bảng thành phần thực phẩm của FAO, khi bài dẫn số liệu từ bảng đó.', href: FAO_TABLE },
    ],
    logsTitle: 'Số liệu tổng hợp từ nhật ký trong app',
    logs: [
      'Khi một bài công bố món nào được ghi nhiều trên Nutree, số liệu là tổng hợp và ẩn danh. Bài không nêu tên, tài khoản hay thông tin nhận dạng của bất kỳ người dùng nào.',
      'Một món chỉ được đưa vào bảng khi bản trích có ít nhất 50 lượt log đã hoàn tất của món đó và ít nhất 20 người dùng khác nhau. Con số công bố là trung vị và khoảng tứ phân vị, không phải kết quả đo trong phòng thí nghiệm.',
      'Ngưỡng và cách tính này được nêu trong bài công bố bảng xếp hạng. Khoảng ngày của bản trích cũng nằm trong bài đó, và chỉ đúng với bản trích ấy.',
    ],
    logsExampleLabel: 'Món Việt được log nhiều nhất trên Nutree',
    logsExampleHref: LOG_ARTICLE,
    updatesTitle: 'Cập nhật và đính chính',
    updates: [
      'Ngày đăng là ngày bài được xuất bản. Ngày cập nhật chỉ đổi khi nội dung bài thay đổi có chủ đích. Sửa một liên kết nhỏ không buộc phải đổi ngày. Bài không bị đẩy ngày cập nhật nếu chữ không đổi.',
      'Trên trang bài, ngày đăng và ngày cập nhật hiện cạnh byline khi hai ngày khác nhau. Dữ liệu có cấu trúc dùng cùng hai ngày đó cho datePublished và dateModified.',
      `Nếu thấy một số hoặc một nguồn sai, viết cho ${EMAIL}. Nutree sửa trong bài và đổi ngày cập nhật. Trang không gắn tên người duyệt cho lần sửa đó.`,
    ],
    limitsTitle: 'Không phải tư vấn y tế',
    limits: [
      'Bài viết, công cụ tính trên web và ước tính trong app là thông tin để bạn nhìn một bữa ăn hoặc một mục tiêu năng lượng. Chúng không phải chẩn đoán, đơn thuốc hay tư vấn y tế cho riêng bạn.',
      'Công cụ tính nêu công thức, giới hạn và danh sách nguồn ngay trên trang của công cụ. Kết quả là ước tính từ công thức đó.',
    ],
    relatedTitle: 'Trang liên quan',
    related: [
      { label: 'Về Nutree', href: '/about' },
      { label: 'Khoa học và nguồn', href: '/research' },
      { label: 'Liên hệ', href: '/contact' },
    ],
  },
  en: {
    metaTitle: 'Editorial policy | Nutree',
    metaDescription:
      'Nutree articles are signed by the Nutree team. This page states which food tables the calorie figures use, how app-log aggregates are built, and how corrections are made.',
    h1: 'Editorial policy',
    intro:
      'This page records how Nutree signs articles, estimates calorie figures, publishes aggregates from the app, and corrects a mistake. No doctor or dietitian is named as the author.',
    bylineTitle: 'Who writes',
    byline: [
      'English articles are signed The Nutree team. Vietnamese articles are signed Đội ngũ Nutree, and Spanish articles are signed El equipo de Nutree. That is a shared team byline, not a person’s name, and not a badge that a clinician reviewed the piece.',
      'Nutree does not show a degree, a credential or an author portrait, because no real person is confirmed in that role. The representative on the business registration is not the author of the articles.',
    ],
    numbersTitle: 'How calorie figures are estimated',
    numbers: [
      'A calorie figure for a dish is an estimate. The article adds up an example portion using per-100 g values from a food composition table it cites. When the article says the portion is an assumption, it is an assumption, not a standard serving from every restaurant.',
      'Each article lists its own sources. The tables below are the composition tables those articles already cite, not every website a post happens to mention.',
    ],
    sourcesTitle: 'Composition tables the articles cite',
    sources: [
      {
        label: 'Vietnamese food composition table from the National Institute of Nutrition (Bảng thành phần thực phẩm Việt Nam, Viện Dinh dưỡng Quốc gia). Articles quote it through the Tâm Anh hospital compilation they link.',
        href: VIETNAMESE_TABLE,
      },
      { label: 'USDA FoodData Central, the U.S. Department of Agriculture food composition database.', href: USDA },
      {
        label: 'INTA Chile food composition table (Tabla de Composición de Alimentos de Chile). Spanish articles cite it through the vidanutritiva.com page they link.',
        href: INTA_TABLE,
      },
      {
        label: 'BEDCA, the Spanish food composition database, where a Spanish article cites a BEDCA figure.',
        href: BEDCA_TABLE,
      },
      { label: 'The FAO food composition table, where an article cites a figure from it.', href: FAO_TABLE },
    ],
    logsTitle: 'Aggregates from app logs',
    logs: [
      'When an article ranks dishes by how often they are logged in Nutree, the figures are aggregated and anonymized. The article does not name a person, an account or any identifier.',
      'A dish is included only when the extract has at least 50 completed logs of that dish and at least 20 different users. The published number is a median and an interquartile range, not a laboratory measurement of the dish.',
      'That threshold is the one stated in the article that publishes the ranking. The date range of the extract is stated there too, and it applies to that extract.',
    ],
    logsExampleLabel: 'Which Vietnamese dishes are logged most in Nutree',
    logsExampleHref: LOG_ARTICLE,
    updatesTitle: 'Updates and corrections',
    updates: [
      'The published date is the day the article went up. The updated date changes only when the article’s content is deliberately revised. A small link fix does not require a new date. The date is not bumped when the words did not change.',
      'On the article, the published date is shown next to the byline, and the updated date is shown when the two differ. Structured data uses those same days for datePublished and dateModified.',
      `If a figure or a source is wrong, email ${EMAIL}. Nutree corrects the article and changes the updated date. The correction is not signed by a named reviewer.`,
    ],
    limitsTitle: 'Not medical advice',
    limits: [
      'Articles, the calculators on this site and the estimates in the app are information to help you look at a meal or an energy target. They are not a diagnosis, a prescription or personal medical advice.',
      'Each calculator states its formula, its limits and its sources on its own page. The result is an estimate from that formula.',
    ],
    relatedTitle: 'Related pages',
    related: [
      { label: 'About Nutree', href: '/en/about' },
      { label: 'Science and sources', href: '/en/research' },
      { label: 'Contact', href: '/en/contact' },
    ],
  },
  es: {
    metaTitle: 'Política editorial | Nutree',
    metaDescription:
      'Los artículos de Nutree los firma el equipo de Nutree. Esta página explica de qué tablas salen las calorías, cómo se agregan los registros de la app y cómo se corrige un error.',
    h1: 'Política editorial',
    intro:
      'Esta página dice quién firma los artículos, de dónde salen las calorías, cómo se publican los datos agregados de la app y qué pasa cuando hay que corregir algo. No hay un médico ni un dietista-nutricionista firmando.',
    bylineTitle: 'Quién escribe',
    byline: [
      'En español los artículos los firma El equipo de Nutree. En vietnamita la firma es Đội ngũ Nutree y en inglés, The Nutree team. Es la firma del equipo, no el nombre de una persona, y no es una insignia de revisión clínica.',
      'Nutree no muestra un título, un número de colegiado ni un retrato de autor, porque no hay una persona real confirmada en ese papel. Quien figura como representante en el registro de la empresa no es el autor de los artículos.',
    ],
    numbersTitle: 'Cómo se estiman las calorías',
    numbers: [
      'La cifra de un plato es una estimación. El artículo suma una ración de ejemplo con los valores por 100 g de una tabla de composición que cita. Cuando el artículo dice que el peso es una suposición, lo es: no es la ración estándar de todos los restaurantes.',
      'Cada artículo lista sus propias fuentes. Las tablas de abajo son las de composición que esos artículos ya citan, no todas las webs que un texto menciona de paso.',
    ],
    sourcesTitle: 'Tablas de composición que citan los artículos',
    sources: [
      {
        label: 'Tabla de composición de alimentos de Vietnam del Instituto Nacional de Nutrición (Bảng thành phần thực phẩm Việt Nam, Viện Dinh dưỡng Quốc gia). Los artículos la citan a través de la recopilación del hospital Tâm Anh.',
        href: VIETNAMESE_TABLE,
      },
      { label: 'USDA FoodData Central, la base de composición de alimentos del Departamento de Agricultura de Estados Unidos.', href: USDA },
      {
        label: 'Tabla de Composición de Alimentos de Chile (INTA). Los artículos en español la citan en la página de vidanutritiva.com que enlazan.',
        href: INTA_TABLE,
      },
      {
        label: 'BEDCA, la base española de composición de alimentos, cuando un artículo en español cita una cifra de BEDCA.',
        href: BEDCA_TABLE,
      },
      { label: 'La tabla de composición de la FAO, cuando un artículo cita una cifra de esa tabla.', href: FAO_TABLE },
    ],
    logsTitle: 'Datos agregados de los registros de la app',
    logs: [
      'Cuando un artículo ordena platos según cuántas veces se registran en Nutree, las cifras son agregadas y anónimas. El artículo no nombra a una persona, una cuenta ni ningún identificador.',
      'Un plato entra en la tabla solo si el extracto tiene al menos 50 registros completados de ese plato y al menos 20 usuarios distintos. El número publicado es una mediana y un rango intercuartílico, no una medición de laboratorio del plato.',
      'Ese umbral es el que declara el artículo que publica el ranking. El intervalo de fechas del extracto también está ahí, y vale para ese extracto.',
    ],
    logsExampleLabel: 'Qué platos vietnamitas se registran más en Nutree (artículo en vietnamita)',
    logsExampleHref: LOG_ARTICLE,
    updatesTitle: 'Actualizaciones y correcciones',
    updates: [
      'La fecha de publicación es el día en que salió el artículo. La fecha de actualización cambia solo cuando el contenido se revisa a propósito. Arreglar un enlace pequeño no obliga a cambiarla. No se adelanta la fecha si el texto no cambió.',
      'En el artículo, la fecha de publicación aparece junto a la firma, y la de actualización cuando las dos no coinciden. Los datos estructurados usan esos mismos días en datePublished y dateModified.',
      `Si una cifra o una fuente está mal, escribe a ${EMAIL}. Nutree corrige el artículo y cambia la fecha de actualización. La corrección no la firma un revisor con nombre.`,
    ],
    limitsTitle: 'No es consejo médico',
    limits: [
      'Los artículos, las calculadoras de esta web y las estimaciones de la app son información para mirar una comida o un objetivo de energía. No son un diagnóstico, una receta ni un consejo médico personal.',
      'Cada calculadora explica su fórmula, sus límites y sus fuentes en su propia página. El resultado es una estimación de esa fórmula.',
    ],
    relatedTitle: 'Páginas relacionadas',
    related: [
      { label: 'Sobre Nutree (en inglés)', href: '/en/about' },
      { label: 'Ciencia y fuentes', href: '/es/research' },
      { label: 'Contacto', href: '/es/contact' },
    ],
  },
};

export function editorialStructuredData(language: EditorialLanguage) {
  const copy = EDITORIAL_COPY[language];
  const url = `${SITE_CONFIG.url}${EDITORIAL_PATH[language]}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'WebPage',
        '@id': `${url}#editorial-policy`,
        url,
        name: copy.h1,
        description: copy.metaDescription,
        inLanguage: language,
        datePublished: EDITORIAL_POLICY_DATE,
        dateModified: EDITORIAL_POLICY_DATE,
        isPartOf: { '@id': WEBSITE_ID },
        publisher: { '@id': ORGANIZATION_ID },
        about: { '@id': ORGANIZATION_ID },
      },
    ],
  };
}
