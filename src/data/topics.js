export const topics = [
  ...Array.from({ length: 16 }, (_, i) => ({
    id: `b1-${i + 1}`,
    block: 'Bloque I: Organización Pública',
    title: `Tema ${i + 1}: Organización Pública ${i + 1}`,
  })),
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `b2-${i + 1}`,
    block: 'Bloque II: Actividad Administrativa y Ofimática',
    title: `Tema ${i + 17}: Actividad Administrativa y Ofimática ${i + 1}`,
  })),
];

export const topicMap = Object.fromEntries(topics.map((topic) => [topic.id, topic]));
