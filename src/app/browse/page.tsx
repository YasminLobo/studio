"use client";

import { useEffect, useState } from 'react';
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { ContentCarousel } from "@/components/content-carousel";
import { 
  initializeContent, 
  getContinueWatching,
  getTrendingContent,
  getInfantilContent,
  getJovemContent,
  getAdultoContent,
  Content 
} from "@/lib/data";

export default function BrowsePage() {
  const [featuredContent, setFeaturedContent] = useState<Content | null>(null);
  const [continueWatching, setContinueWatching] = useState<Content[]>([]);
  const [trendingContent, setTrendingContent] = useState<Content[]>([]);
  const [infantilContent, setInfantilContent] = useState<Content[]>([]);
  const [jovemContent, setJovemContent] = useState<Content[]>([]);
  const [adultoContent, setAdultoContent] = useState<Content[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      await initializeContent();
      const trending = getTrendingContent();
      setFeaturedContent(trending[0] || null);
      setContinueWatching(getContinueWatching());
      setTrendingContent(trending);
      setInfantilContent(getInfantilContent());
      setJovemContent(getJovemContent());
      setAdultoContent(getAdultoContent());
      setLoading(false);
    };

    loadData();
  }, []);

  if (loading || !featuredContent) {
    // Você pode adicionar um componente de loading aqui
    return <div>Carregando...</div>;
  }

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main>
        <Hero content={featuredContent} />
        <div className="container mx-auto px-4 md:px-6 py-8 space-y-12">
          <ContentCarousel title="Continue Assistindo" contents={continueWatching} />
          <ContentCarousel title="Em Alta" contents={trendingContent} />
          <ContentCarousel title="Iniciante" contents={infantilContent} />
          <ContentCarousel title="Intermediário" contents={jovemContent} />
          <ContentCarousel title="Avançado" contents={adultoContent} />
        </div>
      </main>
        <footer className="container mx-auto px-4 md:px-6 py-8 mt-12 text-center text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} SENAIFLIX. Todos os direitos reservados.</p>
        </footer>
    </div>
  );
}
