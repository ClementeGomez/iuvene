export interface Post {
  path: string; // misma URL que en el sitio actual
  title: string;
  date: string; // ISO
  updated?: string;
  author: string;
  excerpt: string;
  img?: string;
  readable: boolean; // false = no se pudo migrar el contenido
  sections: { h: string; p?: string[]; list?: string[] }[];
  faqs?: { q: string; a: string }[];
}

const author = 'Dra. Mildred Sánchez';
const botoxImg = 'https://www.iuvene.mx/wp-content/uploads/2021/02/botox.jpg';

export const posts: Post[] = [
  {
    path: '/2026/11/22/cuidados-antes-y-despues-toxina-botulinica-mazatlan/',
    title: 'Cuidados antes y después de la toxina botulínica: guía médica',
    date: '2026-11-22',
    author,
    img: botoxImg,
    readable: true,
    excerpt: 'Indicaciones sencillas para que el medicamento actúe donde debe y el resultado se vea natural y dure más.',
    sections: [
      {
        h: 'Antes de tu aplicación',
        list: [
          'Valoración médica previa ($500 MXN, abonables): informa si tomas anticoagulantes, suplementos o medicamentos recientes.',
          'Evita el alcohol 24 horas antes: reduce el riesgo de pequeños moretones.',
          'Llega con el rostro limpio: desinfectamos la zona en consulta, pero facilita el procedimiento.',
        ],
      },
      {
        h: 'Primeras 4 a 24 horas',
        list: [
          'Primeras 4 horas: mantente erguida, sin recostarte ni agachar la cabeza por periodos largos.',
          'Sin masajes ni fricción: nada de faciales ni mascarillas con presión ese día.',
          'Primeras 24 horas: evita ejercicio intenso, sauna, vapor, albercas y sol directo.',
          'Puedes gesticular con naturalidad y usar protector solar suave.',
        ],
      },
    ],
    faqs: [
      { q: '¿Puedo hacer ejercicio después?', a: 'Conviene esperar al menos 24 horas antes de ejercicio intenso o calor fuerte, como sauna o vapor.' },
      { q: '¿Cuántas horas no debo acostarme?', a: 'Lo habitual es permanecer erguida y evitar recostarte o tomar siestas durante las primeras 4 horas.' },
      { q: '¿Puedo maquillarme el mismo día?', a: 'Sí, con suavidad, sin frotar ni masajear las zonas tratadas durante 24 horas.' },
      { q: '¿Cuándo es la revisión?', a: 'El resultado completo se evalúa alrededor de los 14 días.' },
    ],
  },
  {
    path: '/2026/11/22/diferencia-botox-xeomin-dysport-mazatlan/',
    title: 'Diferencia entre Bótox, Xeomin y Dysport',
    date: '2026-11-22',
    author,
    img: botoxImg,
    readable: false,
    excerpt: 'Comparativa de las tres marcas de toxina botulínica que se aplican en la clínica.',
    sections: [],
  },
  {
    path: '/2026/11/22/precio-toxina-botulinica-mazatlan/',
    title: 'Precio de la toxina botulínica en Mazatlán',
    date: '2026-11-22',
    author,
    img: botoxImg,
    readable: false,
    excerpt: 'Qué incluye el costo de la toxina botulínica y de qué depende.',
    sections: [],
  },
  {
    path: '/2026/11/22/cuanto-dura-la-toxina-botulinica/',
    title: '¿Cuánto dura la toxina botulínica? Duración y cuidados',
    date: '2026-11-22',
    author,
    img: botoxImg,
    readable: true,
    excerpt: 'En promedio, de 3 a 6 meses. Te explicamos de qué depende y cómo hacer que dure más.',
    sections: [
      {
        h: '¿Cuánto dura?',
        p: [
          'En promedio, el efecto dura de 3 a 6 meses. Los primeros cambios aparecen entre el día 3 y el 7, y el resultado completo se aprecia a los 14 días. Después, el músculo recupera su movimiento de forma gradual.',
        ],
      },
      {
        h: 'Factores que influyen',
        list: [
          'Zona tratada: los músculos muy activos, como los de alrededor de la boca, suelen necesitar retoques antes.',
          'Dosis: las técnicas de dosis baja ("baby") dan un efecto más suave y, a veces, más corto.',
          'Metabolismo y actividad física: en personas muy activas puede durar menos.',
          'Fuerza muscular y hábitos: gestos muy marcados, sol y tabaco influyen.',
          'Constancia: con aplicaciones periódicas, las líneas tienden a marcarse menos.',
        ],
      },
      {
        h: 'Cómo hacer que dure más',
        list: [
          'Protector solar diario, sobre todo con el clima de Mazatlán.',
          'Seguir los cuidados posteriores indicados por tu médico.',
          'Rutina de cuidado e hidratación de la piel.',
          'Agendar la siguiente cita antes de que el efecto desaparezca por completo.',
        ],
      },
    ],
    faqs: [
      { q: '¿Cuántos meses dura?', a: 'Generalmente entre 3 y 6 meses, según la zona, la dosis y cada persona.' },
      { q: '¿Dura más con el tiempo?', a: 'Muchos pacientes notan que, con aplicaciones regulares, las líneas se marcan menos y el efecto se percibe por más tiempo.' },
      { q: '¿Cada cuánto se puede repetir?', a: 'Lo habitual es esperar al menos 3 meses entre aplicaciones. Tu médico define el momento adecuado.' },
    ],
  },
  {
    path: '/2021/08/11/hilos-de-polidioxanona/',
    title: 'Hilos de polidioxanona (PDO)',
    date: '2021-08-11',
    updated: '2023-01-23',
    author,
    readable: false,
    excerpt: 'Qué son los hilos PDO y para qué sirven.',
    sections: [],
  },
  {
    path: '/2021/08/09/botox-que-es-y-sus-beneficios/',
    title: 'Bótox: ¿qué es y cuáles son sus beneficios?',
    date: '2021-08-09',
    updated: '2026-11-22',
    author,
    img: 'https://www.iuvene.mx/wp-content/uploads/2021/08/botox-300x225.png',
    readable: true,
    excerpt: 'Cómo actúa la toxina botulínica y por qué es uno de los tratamientos más solicitados.',
    sections: [
      {
        h: '¿Qué es el Bótox?',
        p: [
          'La toxina botulínica proviene de la bacteria que causa el botulismo, una enfermedad que produce parálisis muscular. Esa capacidad de relajar los músculos se aprovecha en medicina y, sobre todo, en estética, para suavizar las arrugas de expresión.',
        ],
      },
      {
        h: 'Beneficios',
        list: [
          'Los resultados se aprecian a partir del día 6 o 7 posterior a la aplicación.',
          'Es casi indoloro, porque se usan agujas de calibre fino.',
          'Conserva tu expresión facial.',
          'No obliga a suspender tus actividades cotidianas.',
        ],
      },
    ],
  },
];

export const postDisclaimer =
  'La toxina botulínica es un medicamento de uso médico que requiere valoración previa y personal de salud capacitado. Los resultados varían según la persona; esta información es orientativa y no sustituye una consulta médica.';
