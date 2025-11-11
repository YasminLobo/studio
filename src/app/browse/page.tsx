import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { ContentCarousel } from "@/components/content-carousel";
import {
  continueWatching,
  trendingContent,
  infantilContent,
  jovemContent,
  adultoContent,
} from "@/lib/data";

export default function BrowsePage() {
  const featuredContent = trendingContent[0];

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main>
        <Hero content={featuredContent} />
        <div className="container mx-auto px-4 md:px-6 py-8 space-y-12">
          <ContentCarousel title="Continue Assistindo" contents={continueWatching} />
          <ContentCarousel title="Em Alta" contents={trendingContent} />
          <ContentCarousel title="Para Crianças" contents={infantilContent} />
          <ContentCarousel title="Para Jovens" contents={jovemContent} />
          <ContentCarousel title="Para Adultos" contents={adultoContent} />
        </div>
      </main>
        <footer className="container mx-auto px-4 md:px-6 py-8 mt-12 text-center text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} SENAIFLIX. Todos os direitos reservados.</p>
        </footer>
    </div>
  );
}
