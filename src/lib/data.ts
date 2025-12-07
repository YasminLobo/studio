
import { collection, getDocs, writeBatch } from 'firebase/firestore';
import { db } from '@/firebase/config';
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

let allContent: Content[] = [];

const localContentFallback: Omit<Content, 'id'>[] = [
    {
      title: 'JavaScript Moderno: O Início',
      description: 'Aprenda os fundamentos do JavaScript, a linguagem da web. Cobre ES6+, async/await e mais.',
      coverId: '16',
      ageRating: 'Iniciante',
      videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
      duration: '2h 30m',
      year: 2023,
    },
    {
      title: 'React: Construindo Interfaces',
      description: 'Mergulhe no React e aprenda a criar interfaces de usuário reativas e componentizadas.',
      coverId: '7',
      ageRating: 'Intermediário',
      videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
      duration: '4h 15m',
      year: 2022,
    },
    {
      title: 'Node.js: Backend com Express',
      description: 'Construa APIs RESTful poderosas e escaláveis com Node.js e o framework Express.',
      coverId: '2',
      ageRating: 'Intermediário',
      videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
      duration: '3h 45m',
      year: 2023,
    },
    {
      title: 'Python para Ciência de Dados',
      description: 'Introdução ao Python com foco em manipulação de dados usando Pandas e NumPy.',
      coverId: '15',
      ageRating: 'Avançado',
      videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
      duration: '5h 00m',
      year: 2021,
    },
    {
      title: 'CSS Grid e Flexbox',
      description: 'Domine os layouts modernos da web com as ferramentas mais poderosas do CSS.',
      coverId: '1',
      ageRating: 'Iniciante',
      videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
      duration: '1h 50m',
      year: 2022,
    },
    {
      title: 'Introdução à Inteligência Artificial',
      description: 'Conceitos fundamentais de IA, machine learning e redes neurais de forma prática.',
      coverId: '18',
      ageRating: 'Avançado',
      videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
      duration: '4h 30m',
      year: 2023,
    },
    {
      title: 'TypeScript: Tipagem para JavaScript',
      description: 'Adicione segurança e robustez ao seu código JavaScript com a tipagem estática do TypeScript.',
      coverId: '6',
      ageRating: 'Intermediário',
      videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
      duration: '2h 55m',
      year: 2022,
    },
    {
        title: 'Algoritmos e Estruturas de Dados',
        description: 'Uma base sólida em algoritmos e estruturas de dados para resolver problemas complexos.',
        coverId: '3',
        ageRating: 'Avançado',
        videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
        duration: '6h 20m',
        year: 2020
    },
    {
        title: 'HTML5 e Semântica',
        description: 'Aprenda a estruturar suas páginas da web de forma correta e semântica com HTML5.',
        coverId: '5',
        ageRating: 'Iniciante',
        videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
        duration: '1h 30m',
        year: 2023
    },
    {
        title: 'Testes de Software: Jest & Testing Library',
        description: 'Garanta a qualidade do seu código com testes automatizados para aplicações React.',
        coverId: '12',
        ageRating: 'Intermediário',
        videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
        duration: '3h 10m',
        year: 2022
    },
];

// Popula o Firestore se a coleção 'content' estiver vazia
const populateFirestore = async () => {
    const contentCollectionRef = collection(db, 'content');
    const batch = writeBatch(db);

    localContentFallback.forEach(contentItem => {
        const docRef = collection(db, 'content').doc();
        batch.set(docRef, { ...contentItem, id: docRef.id });
    });

    await batch.commit();
    console.log("Firestore populado com conteúdo inicial.");
};

export const initializeContent = async () => {
  if (allContent.length > 0) return; // Evita recarregar se já estiver populado
  
  try {
    const contentCollection = collection(db, 'content');
    const contentSnapshot = await getDocs(contentCollection);

    if (contentSnapshot.empty) {
        // Se o banco estiver vazio, popula com os dados locais
        await populateFirestore();
        // Depois de popular, busca os dados novamente
        const newContentSnapshot = await getDocs(contentCollection);
        allContent = newContentSnapshot.docs.map(doc => doc.data() as Content);
    } else {
        allContent = contentSnapshot.docs.map(doc => doc.data() as Content);
    }

  } catch (error) {
    console.error("Erro ao buscar ou popular conteúdo do Firestore: ", error);
    // Em caso de erro, usa os dados locais como fallback
    allContent = localContentFallback.map((c, i) => ({ ...c, id: (i + 1).toString() }));
  }
};

const findImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    return { imageUrl: 'https://picsum.photos/seed/error/800/450', imageHint: 'error image' };
  }
  return { imageUrl: image.imageUrl, imageHint: image.imageHint };
}

export const getContinueWatching = (): ContinueWatchingContent[] => allContent
  .slice(0, 4)
  .map((content, index) => ({
    ...content,
    progress: (index + 1) * 20,
  }));

export const getInfantilContent = () => allContent.filter(c => c.ageRating === 'Iniciante');
export const getJovemContent = () => allContent.filter(c => c.ageRating === 'Intermediário');
export const getAdultoContent = () => allContent.filter(c => c.ageRating === 'Avançado');
export const getTrendingContent = () => [...allContent].sort((a, b) => b.year - a.year);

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
