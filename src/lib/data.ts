import { collection, getDocs, writeBatch, doc } from 'firebase/firestore';
import { db } from '@/firebase/config';

export type AgeRating = 'Iniciante' | 'Intermediário' | 'Avançado';
export type ContentType = 'video' | 'audio';

export interface Content {
  id: string;
  title: string;
  description: string;
  coverImageUrl: string;
  ageRating: AgeRating;
  contentUrl: string;
  contentType: ContentType;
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
      coverImageUrl: 'https://images.unsplash.com/photo-1561347981-969c80cf4463?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxwZXJzb24lMjBjb2Rpbmd8ZW58MHx8fHwxNzYyODU4MDY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      ageRating: 'Iniciante',
      contentUrl: 'https://www.youtube.com/watch?v=PkZNo7MFNFg',
      contentType: 'video',
      duration: '2h 30m',
      year: 2023,
    },
    {
      title: 'React: Construindo Interfaces',
      description: 'Mergulhe no React e aprenda a criar interfaces de usuário reativas e componentizadas.',
      coverImageUrl: 'https://images.unsplash.com/photo-1697952431907-8542919a16b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxjaXJjdWl0JTIwYm9hcmR8ZW58MHx8fHwxNzYyODc5NjE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      ageRating: 'Intermediário',
      contentUrl: 'https://www.youtube.com/watch?v=s2skans2dP4',
      contentType: 'video',
      duration: '4h 15m',
      year: 2022,
    },
    {
      title: 'Node.js: Backend com Express',
      description: 'Construa APIs RESTful poderosas e escaláveis com Node.js e o framework Express.',
      coverImageUrl: 'https://images.unsplash.com/photo-1513061379709-ef0cd1695189?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjaXR5JTIwbmlnaHR8ZW58MHx8fHwxNzYyODQyMzcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      ageRating: 'Intermediário',
      contentUrl: 'https://www.youtube.com/watch?v=IOfDoyP1Aq0',
      contentType: 'video',
      duration: '3h 45m',
      year: 2023,
    },
    {
      title: 'Python para Ciência de Dados',
      description: 'Introdução ao Python com foco em manipulação de dados usando Pandas e NumPy.',
      coverImageUrl: 'https://images.unsplash.com/photo-1738944910367-1544d7c1184a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxkbmElMjBzY2llbmNlfGVufDB8fHx8MTc2MjkwMjMxMnww&ixlib=rb-4.1.0&q=80&w=1080',
      ageRating: 'Avançado',
      contentUrl: 'https://www.youtube.com/watch?v=PcnJd4_s2i8',
      contentType: 'video',
      duration: '5h 00m',
      year: 2021,
    },
    {
      title: 'CSS Grid e Flexbox',
      description: 'Domine os layouts modernos da web com as ferramentas mais poderosas do CSS.',
      coverImageUrl: 'https://images.unsplash.com/photo-1690049121171-7cdbf383533b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxhYnN0cmFjdCUyMGNvbG9yfGVufDB8fHx8MTc2MjgyMjIwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      ageRating: 'Iniciante',
      contentUrl: 'https://www.youtube.com/watch?v=Kbj2Zss-58w',
      contentType: 'video',
      duration: '1h 50m',
      year: 2022,
    },
    {
      title: 'Introdução à Inteligência Artificial',
      description: 'Conceitos fundamentais de IA, machine learning e redes neurais de forma prática.',
      coverImageUrl: 'https://images.unsplash.com/photo-1674027444636-ce7379d51252?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxicmFpbiUyMG5ldHdvcmt8ZW58MHx8fHwxNzYyODcxMjYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      ageRating: 'Avançado',
      contentUrl: 'https://www.youtube.com/watch?v=JyGGMyR3xM0',
      contentType: 'video',
      duration: '4h 30m',
      year: 2023,
    },
];

// Popula o Firestore se a coleção 'content' estiver vazia
const populateFirestore = async () => {
    if (!db) return;
    const contentCollectionRef = collection(db, 'content');
    const batch = writeBatch(db);

    localContentFallback.forEach(contentItem => {
        const newDocRef = doc(contentCollectionRef);
        batch.set(newDocRef, { ...contentItem, id: newDocRef.id });
    });

    await batch.commit();
    console.log("Firestore populado com conteúdo inicial.");
};

export const initializeContent = async () => {
  if (allContent.length > 0) return; // Evita recarregar se já estiver populado
  if (!db) {
    // Fallback para dados locais se o DB não estiver pronto
    allContent = localContentFallback.map((c, i) => ({ ...c, id: `local-${i}` }));
    return;
  }
  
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
    allContent = localContentFallback.map((c, i) => ({ ...c, id: `local-${i}` }));
  }
};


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
