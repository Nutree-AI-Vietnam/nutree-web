import { referencesWithSupports } from '../../../app/(vi)/research/research-content';
import type { IntlPagesContent } from '../types';

export const research: IntlPagesContent['research'] = {
  title: 'Ciencia y fuentes | Nutree',
  description:
    'Las estimaciones nutricionales de Nutree siguen artículos revisados por pares, referencias de salud pública y reglas de producto documentadas. Esta página muestra las fuentes, las fórmulas y los límites.',
  copy: {
    eyebrow: 'Transparencia de la evidencia',
    title: 'Ciencia y fuentes',
    summary:
      'Las estimaciones nutricionales de Nutree siguen artículos revisados por pares, referencias de salud pública y reglas de producto documentadas. Esta página muestra las fuentes, las fórmulas y los límites.',
    reviewed: 'Última revisión: 29 de agosto de 2026',
    contents: 'En esta página',
    methodology: 'Cómo estima Nutree tus objetivos',
    sequence: [
      { title: 'Perfil', detail: 'Tú aportas los datos de perfil que se usan para las estimaciones.' },
      { title: 'BMR estimado', detail: 'Nutree estima el gasto energético en reposo; no mide el metabolismo.' },
      { title: 'Nivel base de actividad', detail: 'Un multiplicador de trabajo/actividad forma el nivel base. El movimiento que registras se trata aparte.' },
      { title: 'Ajuste según el objetivo', detail: 'La app aplica a la estimación una regla de producto propia de cada objetivo.' },
      { title: 'Reparto de macros', detail: 'Primero se fijan las reglas de proteína y grasa; las calorías objetivo restantes se asignan a los carbohidratos.' },
      { title: 'Redistribución semanal', detail: 'Los días anteriores registrados pueden subir o bajar los objetivos posteriores. Mañana no vuelve al plan diario original.' },
    ],
    sections: [
      {
        id: 'estimates',
        title: 'Estimaciones, no mediciones',
        paragraphs: [
          'Cuando no se dispone del porcentaje de grasa corporal, Nutree usa la ecuación de Mifflin–St Jeor. Cuando sí se dispone, Nutree usa como estimación alternativa un cálculo de Katch–McArdle a partir de la masa magra. Ninguno de los dos resultados es una medición directa del metabolismo, y Nutree no afirma que una de las dos ramas sea más precisa para todas las personas.',
          'El nivel base también usa un multiplicador de trabajo/actividad para la actividad que no es ejercicio. El movimiento que registras se acredita aparte, en lugar de subir ese nivel base.',
        ],
      },
      {
        id: 'macros',
        title: 'Macros y calorías mostradas',
        paragraphs: [
          'Nutree empieza los objetivos de macros con reglas de proteína basadas en el peso corporal, aplica reglas de grasa y luego asigna las calorías objetivo restantes a los carbohidratos. La literatura publicada sobre nutrición deportiva aporta contexto útil sobre proteínas y carbohidratos, pero no valida cada umbral ni cada resultado del producto.',
          'Las calorías del motor de nutrición se obtienen de los gramos de macros tras redondear a un decimal. Son estimaciones y pueden diferir de las etiquetas de los alimentos, de las bases de datos y de las mediciones de laboratorio.',
        ],
      },
      {
        id: 'weekly',
        title: 'Adaptación semanal',
        paragraphs: [
          'El peso cambia según el desequilibrio energético medio a lo largo de días y semanas, no según un solo día perfecto. Por eso Nutree usa un presupuesto calórico semanal. Comer menos al principio de la semana puede subir los objetivos diarios posteriores; comer más puede bajarlos. Mañana no vuelve al plan diario original.',
          'Los ensayos con patrones semanales desiguales en adultos con sobrepeso muestran una pérdida de peso similar a la de una dieta diaria uniforme. No ponen a prueba la regla de reparto de calorías sobrantes de Nutree. Nutree mantiene la proteína fija, ajusta carbohidratos y grasa dentro de los límites de la app y puede aplicar un mínimo basado en el BMR. Son salvaguardas del producto, no un tratamiento clínico ni un protocolo de ciclado de carbohidratos.',
        ],
      },
      {
        id: 'bmi',
        title: 'Contexto y límites del IMC',
        paragraphs: [
          'El IMC es una medida de cribado y clasificación basada en el peso y la estatura. No es un diagnóstico ni una medida directa de la grasa corporal.',
          'La interpretación puede variar según la composición corporal, la edad, el embarazo, la población y el contexto clínico. Úsalo como un dato más de contexto, no como una conclusión de salud individual.',
        ],
      },
    ],
    detailsTitle: 'Detalles del cálculo: reglas de producto de Nutree',
    details: [
      'El cálculo completo del TDEE aplica ajustes según el objetivo de −300 kcal para definición, +300 kcal para volumen y 0 kcal para recomposición.',
      'El cálculo completo del TDEE no fija un objetivo por debajo del BMR estimado ni del mínimo de la app según el sexo: 1.200 kcal para perfiles femeninos y 1.500 kcal para perfiles masculinos.',
      'Los límites de proteína, grasa y carbohidratos, los topes de cambio diario y el mínimo del 85 % del objetivo diario estándar basado en el BMR son salvaguardas de implementación. No son prescripciones clínicas ni están validados con evidencia para todas las personas.',
    ],
    detailsNote: 'Estos valores describen el comportamiento actual de la app y pueden cambiar. No deben interpretarse como consejo médico.',
    referencesTitle: 'Fuentes',
    referencesIntro:
      'Estas fuentes de referencia aportan contexto a las afirmaciones acotadas de más arriba. No validan todas las reglas de producto de Nutree.',
    references: referencesWithSupports({
      who: 'Contexto del cribado y la clasificación por IMC; el IMC no es un diagnóstico ni una medida directa de la grasa corporal.',
      yepes: 'Contexto sobre herramientas de encuesta de tamaño corporal con imágenes; no convierte el IMC ni las estimaciones a partir de imágenes en diagnóstico.',
      mifflin: 'Contexto de la ecuación predictiva de Mifflin–St Jeor.',
      hall: 'Contexto de que el cambio de peso sigue al desequilibrio energético medio a lo largo del tiempo, no a un solo día perfecto. No valida la regla de reparto de calorías sobrantes de Nutree ni sus topes diarios.',
      morton: 'Contexto sobre la ingesta de proteínas; no valida todas las reglas de macros de Nutree.',
      kerksick: 'Contexto amplio de nutrición deportiva, no una validación de los objetivos exactos de Nutree.',
      helms: 'Contexto de las tasas semanales prudentes de pérdida de grasa (alrededor del 0,5–1 % del peso corporal) y de fijar primero la proteína, con las calorías restantes para carbohidratos y grasa. No valida la redistribución de calorías sobrantes de Nutree ni sus topes diarios exactos.',
      harvie: 'Contexto de que un patrón semanal desigual puede producir una pérdida de peso similar a la de una dieta diaria uniforme en adultos con sobrepeso. No pone a prueba la redistribución de calorías sobrantes de Nutree.',
      burke: 'Contexto sobre carbohidratos para el entrenamiento y la competición.',
      trexler: 'Contexto sobre los componentes del TDEE y la adaptación metabólica; no valida la redistribución de Nutree.',
    }),
    disclaimerTitle: 'Aviso médico',
    disclaimer:
      'Los resultados de Nutree son estimaciones con fines educativos, no consejo médico, diagnóstico ni plan de tratamiento. Habla con un profesional sanitario cualificado si tienes una condición médica, estás embarazada, tienes antecedentes de trastorno de la conducta alimentaria, necesidades relacionadas con medicación o necesitas un objetivo por debajo del mínimo que muestra la app.',
    sourceLink: 'Abrir fuente',
  },
};
