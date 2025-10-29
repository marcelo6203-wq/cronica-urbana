'use client';

import { useState, useRef, useMemo } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Camera, GalleryHorizontalEnd } from 'lucide-react';
import type { LatLng } from '@/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type ImageStepProps = {
  onComplete: (imageUrl: string) => void;
  location: LatLng;
};

export default function ImageStep({ onComplete }: ImageStepProps) {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const placeholder = useMemo(() => PlaceHolderImages.find(p => p.id === 'art-placeholder'), []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTriggerInput = (capture: boolean) => {
    if (inputRef.current) {
      if (capture) {
        inputRef.current.setAttribute('capture', 'environment');
      } else {
        inputRef.current.removeAttribute('capture');
      }
      inputRef.current.click();
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 p-4 sm:p-6">
      <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-muted border-2 border-dashed flex items-center justify-center">
        {imagePreview ? (
          <Image src={imagePreview} alt="Pré-visualização da arte" layout="fill" objectFit="cover" />
        ) : (
          placeholder && (
            <Image 
              src={placeholder.imageUrl} 
              alt={placeholder.description} 
              layout="fill" 
              objectFit="cover" 
              className="opacity-20"
              data-ai-hint={placeholder.imageHint}
            />
          )
        )}
        {!imagePreview && (
          <div className="absolute flex flex-col items-center text-muted-foreground">
            <Camera className="h-10 w-10 mb-2" />
            <span>A imagem da arte aparecerá aqui</span>
          </div>
        )}
      </div>

      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        <Button variant="outline" onClick={() => handleTriggerInput(true)}>
          <Camera className="mr-2 h-4 w-4" />
          Tirar Foto
        </Button>
        <Button variant="outline" onClick={() => handleTriggerInput(false)}>
          <GalleryHorizontalEnd className="mr-2 h-4 w-4" />
          Escolher da Galeria
        </Button>
      </div>

      <Button
        onClick={() => onComplete(imagePreview!)}
        disabled={!imagePreview}
        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
        size="lg"
      >
        Catalogar Arte!
      </Button>
    </div>
  );
}
