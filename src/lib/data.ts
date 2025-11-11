import { PlaceHolderImages } from './placeholder-images';

export type AgeRating = 'Infantil' | 'Jovem' | 'Adulto';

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
    title: 'A Jornada da Programação',
    description: 'Explore o mundo da codificação desde os conceitos básicos até os tópicos avançados. Perfeito para iniciantes.',
    coverId: '7',
    ageRating: 'Jovem',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '1h 45m',
    year: 2023,
  },
  {
    id: '2',
    title: 'Mistérios do Universo',
    description: 'Uma viagem pelas estrelas, galáxias e buracos negros. Descubra os segredos do cosmos.',
    coverId: '9',
    ageRating: 'Jovem',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '2h 10m',
    year: 2022,
  },
  {
    id: '3',
    title: 'A Aventura dos Números',
    description: 'Aprenda matemática de uma forma divertida e interativa, com jogos e quebra-cabeças.',
    coverId: '11',
    ageRating: 'Infantil',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '55m',
    year: 2024,
  },
  {
    id: '4',
    title: 'A Arte de Falar em Público',
    description: 'Perca o medo e aprenda técnicas para se comunicar com confiança e clareza.',
    coverId: '20',
    ageRating: 'Adulto',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '1h 30m',
    year: 2023,
  },
  {
    id: '5',
    title: 'História: O Início de Tudo',
    description: 'Volte no tempo e descubra como as primeiras civilizações moldaram o mundo em que vivemos.',
    coverId: '14',
    ageRating: 'Jovem',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '1h 55m',
    year: 2021,
  },
  {
    id: '6',
    title: 'Cores e Formas',
    description: 'Uma introdução ao mundo da arte para os mais pequenos, explorando cores, formas e texturas.',
    coverId: '10',
    ageRating: 'Infantil',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '45m',
    year: 2023,
  },
  {
    id: '7',
    title: 'Inovação e Empreendedorismo',
    description: 'Aprenda a transformar suas ideias em negócios de sucesso com dicas de grandes empreendedores.',
    coverId: '12',
    ageRating: 'Adulto',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '2h 05m',
    year: 2024,
  },
  {
    id: '8',
    title: 'Segredos da Culinária',
    description: 'Torne-se um chef na sua própria cozinha. Aulas práticas de receitas fáceis e deliciosas.',
    coverId: '19',
    ageRating: 'Adulto',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '1h 15m',
    year: 2022,
  },
    {
    id: '9',
    title: 'A Ciência por Trás da Magia',
    description: 'Descubra os princípios científicos que explicam "truques de mágica" e ilusões de ótica.',
    coverId: '18',
    ageRating: 'Jovem',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '1h 20m',
    year: 2023,
  },
  {
    id: '10',
    title: 'O Reino Animal',
    description: 'Conheça os animais mais fascinantes do planeta e seus habitats naturais.',
    coverId: '3',
    ageRating: 'Infantil',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '1h 0m',
    year: 2022,
  },
  {
    id: '11',
    title: 'Finanças para o Futuro',
    description: 'Aprenda a gerir o seu dinheiro, investir e planear um futuro financeiro seguro.',
    coverId: '13',
    ageRating: 'Adulto',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '1h 40m',
    year: 2024,
  },
  {
    id: '12',
    title: 'Robótica para Iniciantes',
    description: 'Construa e programe o seu primeiro robô neste curso prático e empolgante.',
    coverId: '16',
    ageRating: 'Jovem',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: '2h 30m',
    year: 2024,
  },
];

export const continueWatching: ContinueWatchingContent[] = allContent
  .slice(0, 4)
  .map((content, index) => ({
    ...content,
    progress: (index + 1) * 20,
  }));

export const infantilContent = allContent.filter(c => c.ageRating === 'Infantil');
export const jovemContent = allContent.filter(c => c.ageRating === 'Jovem');
export const adultoContent = allContent.filter(c => c.ageRating === 'Adulto');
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
