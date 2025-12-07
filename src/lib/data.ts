import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/firebase/config'; // Assumindo que db está exportado de um arquivo de config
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

export const initializeContent = async () => {
  if (allContent.length > 0) return; // Evita recarregar se já estiver populado
  try {
    const contentCollection = collection(db, 'content');
    const contentSnapshot = await getDocs(contentCollection);
    allContent = contentSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Content));
  } catch (error) {
    console.error("Erro ao buscar conteúdo do Firestore: ", error);
    // Fallback para dados locais em caso de erro
    allContent = [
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
      // ... (manter os outros como fallback se necessário)
    ];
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
