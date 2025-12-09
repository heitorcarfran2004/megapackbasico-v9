'use client';

import { useParams, useRouter } from 'next/navigation';
import { filminhos } from '@/lib/content-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowLeft, PlayCircle, Lock } from 'lucide-react';
import Link from 'next/link';
import { useUser } from '@/firebase';
import { useEffect, useState } from 'react';
import { LoadingSpinner } from '@/components/loading-spinner';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { BlockedContentDialog } from '@/components/BlockedContentDialog';

export default function FilminhoPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const filminho = filminhos.find((f) => f.slug === slug);

  const { user, isUserLoading } = useUser();
  const [selectedVideoUrl, setSelectedVideoUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingSpinner className="h-12 w-12" />
      </div>
    );
  }

  if (!filminho) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center">
        <p className="text-2xl font-bold">Filminho não encontrado</p>
        <Link href="/" passHref>
          <Button variant="link" className="mt-4">
            Voltar para a Home
          </Button>
        </Link>
      </div>
    );
  }

  const renderVideoItem = (video: (typeof filminho.videos)[0], index: number) => {
    const isLocked = index >= 10;
    
    const videoButton = (
      <button 
        className="group relative block w-full aspect-video overflow-hidden rounded-lg shadow-lg transition-transform hover:scale-105"
        onClick={() => !isLocked && setSelectedVideoUrl(video.url)}
        disabled={isLocked}
        aria-label={isLocked ? `Episódio ${video.id} bloqueado` : `Assistir Episódio ${video.id}`}
      >
        <Image
          src={video.thumbnail}
          alt={`Thumbnail do vídeo ${video.id}`}
          fill
          unoptimized={true}
          className="object-cover"
        />
        {isLocked ? (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <Lock className="h-10 w-10 text-white/80" />
          </div>
        ) : (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <PlayCircle className="h-16 w-16 text-white/80 transition-all group-hover:text-white group-hover:scale-110" />
          </div>
        )}
         <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
          Episódio {video.id}
        </div>
      </button>
    );

    if (isLocked) {
      return (
        <BlockedContentDialog key={video.id}>
          {/* We need a wrapper div here because the trigger needs a single child element. */}
          <div className="cursor-pointer">
            <div className="group relative block w-full aspect-video overflow-hidden rounded-lg shadow-lg transition-transform hover:scale-105">
              <Image
                src={video.thumbnail}
                alt={`Thumbnail do vídeo ${video.id}`}
                fill
                unoptimized={true}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <Lock className="h-10 w-10 text-white/80" />
              </div>
              <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                Episódio {video.id}
              </div>
            </div>
          </div>
        </BlockedContentDialog>
      );
    }
    
    return (
      <Dialog key={video.id} onOpenChange={(open) => !open && setSelectedVideoUrl(null)}>
        <DialogTrigger asChild>
           <button 
            className="group relative block w-full aspect-video overflow-hidden rounded-lg shadow-lg transition-transform hover:scale-105"
            onClick={() => setSelectedVideoUrl(video.url)}
            aria-label={`Assistir Episódio ${video.id}`}
          >
            <Image
              src={video.thumbnail}
              alt={`Thumbnail do vídeo ${video.id}`}
              fill
              unoptimized={true}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <PlayCircle className="h-16 w-16 text-white/80 transition-all group-hover:text-white group-hover:scale-110" />
            </div>
             <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
              Episódio {video.id}
            </div>
          </button>
        </DialogTrigger>
        {selectedVideoUrl === video.url && (
          <DialogContent className="max-w-4xl h-auto p-0">
             <DialogHeader className="sr-only">
              <DialogTitle>Player de Vídeo - {filminho.title} - Episódio {video.id}</DialogTitle>
            </DialogHeader>
            <div className="aspect-video">
              <video controls autoPlay src={selectedVideoUrl} className="w-full h-full" />
            </div>
          </DialogContent>
        )}
      </Dialog>
    );
  };


  return (
    <div className="min-h-screen bg-background">
      <header className="relative h-64 md:h-96 w-full">
        <Image
          src={filminho.cover}
          alt={`Capa de ${filminho.title}`}
          fill
          className="object-cover opacity-30"
          unoptimized={true}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute top-4 left-4">
          <Button variant="ghost" onClick={() => router.push('/')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar
          </Button>
        </div>
        <div className="absolute bottom-0 left-0 p-8">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-white">
            {filminho.title}
          </h1>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filminho.videos.map(renderVideoItem)}
        </div>
      </main>
    </div>
  );
}
