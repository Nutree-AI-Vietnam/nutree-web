import type { CalorieScannerContent } from './calorie-scanner-content';

/**
 * Spanish scanner page. Same sections and product facts as the English page, written for the
 * Spanish blog's voice (tú, meals people actually describe in Spanish). Not a line-by-line translation.
 */
export const CALORIE_SCANNER_ES: CalorieScannerContent = {
  metaTitle: 'Escáner de calorías con IA: foto, código y etiqueta | Nutree',
  metaDescription:
    'Haz una foto del plato, escanea el código de barras o la etiqueta. Nutree estima calorías, macros y micronutrientes, y los guarda en un presupuesto semanal.',
  keywords: [
    'escáner de calorías con IA',
    'contar calorías con una foto',
    'escanear código de barras calorías',
    'leer etiqueta nutricional',
    'registro de macros',
    'presupuesto semanal de calorías',
  ],
  breadcrumbHome: 'Inicio',
  breadcrumbCurrent: 'Escáner de calorías con IA',
  badge: 'Foto del plato · Código de barras · Etiqueta · Voz',
  h1: 'Escáner de calorías con IA',
  lead: 'Haz una foto del plato, escanea un código de barras o fotografía la etiqueta impresa. Nutree separa los ingredientes, estima calorías, macros y micronutrientes, y guarda cada registro en un presupuesto semanal que se va ajustando.',
  primaryCta: 'Crear mi plan',
  orDownload: 'o instálala directamente en iOS y Android',
  highlights: [
    'Foto, código de barras, etiqueta, voz y texto en el mismo flujo',
    'Ración de 0,5x a 2x y edición de cada ingrediente',
    'Sincroniza pasos y entrenos con Apple Health y Health Connect',
  ],
  modesEyebrow: 'Varias formas de anotar la comida',
  modesTitle: 'Cuatro maneras de escanear calorías en la misma cámara',
  modesSubtitle: 'No todas las comidas salen bien en una foto. Cambias de modo en un toque y el registro sigue siendo rápido.',
  modes: [
    {
      id: 'photo',
      title: 'Foto del plato',
      tagline: 'Ingrediente por ingrediente',
      description:
        'Apunta la cámara a un plato de casa, un menú del día o un táper. Nutree estima calorías, proteína, hidratos, grasa y algunos micronutrientes.',
      bestFor: 'Comida casera, menú del día, táper',
    },
    {
      id: 'barcode',
      title: 'Código de barras',
      tagline: 'El dato del envase, sin teclear la marca',
      description:
        'Escanea yogures, barritas, snacks y bebidas envasadas. El registro usa la ración que publica el fabricante.',
      bestFor: 'Compra envasada y bebidas',
    },
    {
      id: 'label',
      title: 'Etiqueta nutricional',
      tagline: 'Lee la tabla impresa',
      description:
        'Si el producto es local o acaba de salir y el código no está en la base, fotografía la tabla nutricional y la app lee las cifras.',
      bestFor: 'Productos locales, importados o nuevos',
    },
    {
      id: 'voice',
      title: 'Voz, texto y búsqueda',
      tagline: 'Dilo como se lo dirías a alguien',
      description:
        'Di o escribe «dos huevos, una tostada y un café con leche», o busca el alimento cuando no puedes hacer la foto.',
      bestFor: 'Sopas, batidos, cafés y comidas ya terminadas',
    },
  ],
  tableTitle: 'Foto, código, etiqueta o texto: qué modo encaja',
  tableHeaders: {
    scenario: 'Situación',
    mode: 'Modo que encaja',
    why: 'Por qué el número sale más limpio',
  },
  tableRows: [
    {
      scenario: 'Un plato con arroz, pollo y verdura, o una ensalada donde se ve cada cosa',
      mode: 'Foto del plato',
      why: 'La foto separa los alimentos y estima la ración de cada uno.',
    },
    {
      scenario: 'Yogur, un batido de proteína o un snack con código de barras',
      mode: 'Código de barras',
      why: 'Toma calorías y macros de la ración que declara el fabricante.',
    },
    {
      scenario: 'Un producto regional o nuevo que no aparece al escanear el código',
      mode: 'Etiqueta nutricional',
      why: 'Lee calorías, proteína, hidratos, azúcar y grasa de la tabla impresa.',
    },
    {
      scenario: 'Una sopa, un café con leche o un guiso con aceite que la foto no ve',
      mode: 'Voz o texto, y un retoque',
      why: 'Puedes decir la leche, el azúcar o el aceite que una foto plana no distingue.',
    },
  ],
  editEyebrow: 'Lo revisas antes de guardarlo',
  editTitle: 'La estimación es rápida y la ración se corrige en un toque',
  editBody: [
    'Una foto es una estimación, no una pesada. El aceite, la salsa y el fondo del bol se le escapan a cualquier cámara. Nutree no esconde eso detrás de un solo número.',
    'Antes de guardar ves cada ingrediente detectado, la puntuación del plato y una barra de 0,5x a 2x para que la ración coincida con lo que comiste.',
  ],
  editPoints: [
    'Lista de ingredientes con gramos y calorías de cada uno',
    'Multiplicadores 0,5x, 0,75x, 1x, 1,5x y 2x, y los macros se actualizan al momento',
    'Puedes sumar aceite, salsa, un topping o la bebida que iba con el plato',
  ],
  editDeepLinkLabel: 'Cómo estima Nutree y de dónde salen las fuentes',
  editDeepLinkHref: '/es/research',
  weekEyebrow: 'Lo que pasa después del escaneo',
  weekTitle: 'Cada registro entra en un presupuesto semanal que se ajusta',
  weekBody: [
    'Escanear el plato es solo la mitad. Un contador que se pone en rojo después de una cena y te pide empezar de cero al día siguiente no aguanta una semana real.',
    'Si un día te pasas, Nutree reparte ese exceso entre los días que quedan. La proteína se mantiene y se mueven los hidratos y la grasa. El lunes el objetivo se revisa con el peso y lo que has registrado.',
  ],
  weekPoints: [
    'El presupuesto de la semana se reequilibra sin un castigo al día siguiente',
    'El ajuste del lunes usa el peso y la ingesta que has ido anotando',
    'La siguiente comida se sugiere con lo que te queda de proteína y de calorías',
  ],
  howToName: 'Cómo escanear las calorías de una comida con Nutree',
  howToDescription:
    'Tres pasos para registrar una comida con foto, código o etiqueta, ajustar la ración y guardarla en el presupuesto de la semana.',
  howToSteps: [
    {
      name: 'Elige cómo capturar la comida',
      text: 'Abre Nutree y elige foto del plato, código de barras, etiqueta nutricional, o voz y texto.',
    },
    {
      name: 'Revisa los ingredientes y la ración',
      text: 'Mira el desglose con calorías, macros y micronutrientes, y pulsa de 0,5x a 2x si la ración no es la tuya.',
    },
    {
      name: 'Guárdalo en el presupuesto de la semana',
      text: 'Al guardar se actualizan los macros del día, se reequilibra la semana y aparece una idea para la siguiente comida.',
    },
  ],
  faqEyebrow: 'Respuestas concretas',
  faqTitle: 'Preguntas frecuentes del escáner de calorías con IA',
  faqSubtitle: 'Qué puede y qué no puede hacer una foto, y qué más registra Nutree.',
  faqItems: [
    {
      question: '¿Qué tan preciso es un escáner de calorías a partir de una foto?',
      answer:
        'La foto da una estimación a partir de lo que se ve y del tamaño aparente de la ración, no una pesada en báscula. Nutree separa el plato en ingredientes que puedes editar, con multiplicadores de ración, para corregir el aceite, la salsa o el tamaño antes de guardar.',
    },
    {
      question: '¿Nutree también lee códigos de barras y etiquetas impresas?',
      answer:
        'Sí. En el mismo flujo puedes pasar de la foto al código de barras de un envasado, a la cámara de la etiqueta, a la voz o el texto, o a la búsqueda en la base de alimentos.',
    },
    {
      question: '¿Qué anota además de las calorías?',
      answer:
        'Calorías, proteína, hidratos, grasa y micronutrientes como vitaminas y minerales, además del agua, los pasos y los entrenos.',
    },
    {
      question: '¿Cómo hago la foto para que la estimación se acerque más?',
      answer:
        'Hazla antes de comer, con luz clara y un ángulo de unos 45 grados, con todo el plato dentro del encuadre. Si la bebida o la salsa no se ven, anótalas aparte.',
    },
    {
      question: '¿Sirve para cocinas distintas y varios idiomas?',
      answer:
        'Sí. Reconoce comida casera, platos de Asia y de Vietnam, y comidas de otros sitios, en 7 idiomas, con unidades métricas o imperiales.',
    },
    {
      question: '¿Se sincroniza con Apple Health y Health Connect?',
      answer:
        'Sí. En iOS se conecta con Apple Health, en Android con Health Connect, y con relojes compatibles, para que el movimiento del día entre en el mismo panel.',
    },
  ],
  relatedTitle: 'Calculadoras, comparativas y el resto de preguntas',
  relatedLinks: [
    { label: 'Ciencia y fuentes', href: '/es/research', kind: 'blog' },
    { label: 'Calculadoras de TDEE, macros y proteína', href: '/es/tools', kind: 'tools' },
    { label: 'Comparar apps para contar calorías', href: '/es/compare', kind: 'compare' },
    { label: 'Preguntas frecuentes', href: '/es/faq', kind: 'faq' },
  ],
};
