import { PlaceHolderImages } from './placeholder-images';

export type AgeRating = 'Iniciante' | 'Intermediário' | 'Avançado';

export interface Content {
  id: string;
  title: string;
  description: string;
  coverId: string;
  ageRating: AgeRating;
  videoUrl: string;
  duration: string;
  year: number;
}

export interface ContinueWatchingContent extends Content {
  progress: number; // Percentage
}

const findImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    return { imageUrl: 'https://picsum.photos/seed/error/800/450', imageHint: 'error image' };
  }
  return { imageUrl: image.imageUrl, imageHint: image.imageHint };
}

export const allContent: Content[] = [
  {
    id: '1',
    title: 'JavaScript Moderno: O Início',
    description: 'Aprenda os fundamentos do JavaScript, a linguagem da web. Cobre ES6+, async/await e mais.',
    coverId: '16',
    ageRating: 'Iniciante',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '2h 30m',
    year: 2023,
  },
  {
    id: '2',
    title: 'React: Construindo Interfaces',
    description: 'Mergulhe no ecossistema React e aprenda a criar componentes reutilizáveis e interfaces dinâmicas.',
    coverId: '1',
    ageRating: 'Intermediário',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '3h 15m',
    year: 2024,
  },
  {
    id: '3',
    title: 'Python para Ciência de Dados',
    description: 'Explore bibliotecas como Pandas, NumPy e Matplotlib para analisar e visualizar dados.',
    coverId: '15',
    ageRating: 'Intermediário',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '4h',
    year: 2023,
  },
  {
    id: '4',
    title: 'Dominando o Terminal Linux',
    description: 'Aprenda a navegar e gerenciar seu sistema usando a linha de comando como um profissional.',
    coverId: '7',
    ageRating: 'Iniciante',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '1h 45m',
    year: 2022,
  },
  {
    id: '5',
    title: 'Inteligência Artificial com Genkit',
    description: 'Construa seu primeiro aplicativo de IA generativa usando o framework Genkit do Google.',
    coverId: '18',
    ageRating: 'Avançado',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '2h 50m',
    year: 2024,
  },
  {
    id: '6',
    title: 'HTML e CSS: A Base de Tudo',
    description: 'Crie a estrutura e o estilo de suas primeiras páginas web. Essencial para qualquer dev web.',
    coverId: '10',
    ageRating: 'Iniciante',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '2h 10m',
    year: 2023,
  },
  {
    id: '7',
    title: 'Design Patterns em TypeScript',
    description: 'Eleve seu código a outro nível aplicando padrões de projeto para criar software robusto e escalável.',
    coverId: '12',
    ageRating: 'Avançado',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '3h',
    year: 2024,
  },
  {
    id: '8',
    title: 'Next.js: Renderização no Servidor',
    description: 'Crie aplicações React performáticas com renderização no servidor e geração de sites estáticos.',
    coverId: '6',
    ageRating: 'Intermediário',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '2h 45m',
    year: 2023,
  },
];

export const continueWatching: ContinueWatchingContent[] = allContent
  .slice(0, 4)
  .map((content, index) => ({
    ...content,
    progress: (index + 1) * 20,
  }));

export const infantilContent = allContent.filter(c => c.ageRating === 'Iniciante');
export const jovemContent = allContent.filter(c => c.ageRating === 'Intermediário');
export const adultoContent = allContent.filter(c => c.ageRating === 'Avançado');
export const trendingContent = [...allContent].sort((a, b) => b.year - a.year);

export function getContentById(id: string): Content | undefined {
  return allContent.find(content => content.id === id);
}

export function getImageById(id: string) {
    const image = PlaceHolderImages.find((img) => img.id === id);
    if (!image) {
      return { imageUrl: 'https://picsum.photos/seed/error/800/450', imageHint: 'error image' };
    }
    return { imageUrl: image.imageUrl, imageHint: image.imageHint };
}
