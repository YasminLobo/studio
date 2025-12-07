'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addDoc, collection, doc } from 'firebase/firestore';
import { useFirebase } from '@/firebase/provider';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Header } from '@/components/header';
import type { AgeRating } from '@/lib/data';

type ContentType = 'video' | 'audio';

export default function AdminPage() {
  const { db } = useFirebase();
  const { toast } = useToast();
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [contentUrl, setContentUrl] = useState('');
  const [ageRating, setAgeRating] = useState<AgeRating | ''>('');
  const [year, setYear] = useState(new Date().getFullYear());
  const [duration, setDuration] = useState('');
  const [coverImageUrl, setCoverImageUrl] = useState('');
  const [contentType, setContentType] = useState<ContentType | ''>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db || !title || !contentUrl || !ageRating || !coverImageUrl || !contentType) {
      toast({
        variant: 'destructive',
        title: 'Erro de Validação',
        description: 'Por favor, preencha todos os campos obrigatórios.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const contentCollectionRef = collection(db, 'content');
      const newDocRef = doc(contentCollectionRef);
      
      await addDoc(contentCollectionRef, {
        id: newDocRef.id,
        title,
        description,
        contentUrl,
        ageRating,
        year,
        duration,
        coverImageUrl,
        contentType,
      });

      toast({
        title: 'Sucesso!',
        description: `"${title}" foi adicionado ao catálogo.`,
      });

      // Limpa o formulário
      setTitle('');
      setDescription('');
      setContentUrl('');
      setAgeRating('');
      setYear(new Date().getFullYear());
      setDuration('');
      setCoverImageUrl('');
      setContentType('');

      // Redireciona para a página de browse após um pequeno delay
      setTimeout(() => router.push('/browse'), 1000);

    } catch (error: any) {
      console.error('Erro ao adicionar conteúdo:', error);
      toast({
        variant: 'destructive',
        title: 'Erro no Servidor',
        description: 'Não foi possível adicionar o conteúdo. Tente novamente.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-24">
        <Card className="max-w-2xl mx-auto bg-card/80 backdrop-blur-sm border-primary/20">
          <CardHeader>
            <CardTitle className="text-3xl font-headline text-primary">
              // Adicionar Novo Conteúdo
            </CardTitle>
            <CardDescription>
              Preencha o formulário para adicionar um novo vídeo ou áudio ao catálogo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Título</Label>
                <Input
                  id="title" value={title} onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex: Dominando o React Hooks" required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description" value={description} onChange={(e) => setDescription(e.target.value)}
                  placeholder="Uma breve sinopse sobre o conteúdo..."
                />
              </div>
               <div className="space-y-2">
                <Label htmlFor="coverImageUrl">URL da Imagem de Capa</Label>
                <Input
                    id="coverImageUrl" value={coverImageUrl} onChange={(e) => setCoverImageUrl(e.target.value)}
                    placeholder="https://exemplo.com/imagem.jpg" required type="url"
                    />
                <p className="text-xs text-muted-foreground">
                    Cole a URL de uma imagem pública para a capa do conteúdo.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="contentType">Tipo de Conteúdo</Label>
                    <Select
                        onValueChange={(value: ContentType) => setContentType(value)}
                        value={contentType} required
                    >
                        <SelectTrigger id="contentType">
                        <SelectValue placeholder="Selecione o tipo" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="video">Vídeo</SelectItem>
                        <SelectItem value="audio">Áudio (MP3)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="contentUrl">URL do Conteúdo</Label>
                    <Input
                        id="contentUrl" value={contentUrl} onChange={(e) => setContentUrl(e.target.value)}
                        placeholder="https://... (YouTube, MP3, etc)" required type="url"
                    />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="ageRating">Classificação</Label>
                  <Select
                    onValueChange={(value: AgeRating) => setAgeRating(value)}
                    value={ageRating} required
                  >
                    <SelectTrigger id="ageRating">
                      <SelectValue placeholder="Selecione o nível" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Iniciante">Iniciante</SelectItem>
                      <SelectItem value="Intermediário">Intermediário</SelectItem>
                      <SelectItem value="Avançado">Avançado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="year">Ano de Lançamento</Label>
                    <Input
                        id="year" value={year} onChange={(e) => setYear(Number(e.target.value))}
                        type="number" required
                    />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="duration">Duração</Label>
                    <Input
                        id="duration" value={duration} onChange={(e) => setDuration(e.target.value)}
                        placeholder="Ex: 2h 15m"
                    />
                </div>
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? 'Adicionando...' : 'Adicionar ao Catálogo'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
