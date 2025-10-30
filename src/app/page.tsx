'use client';

import { useState } from 'react';
import type { LatLng } from '@/types';
import MapStep from '@/components/map-step';
import ImageStep from '@/components/image-step';
import { GoogleMapsProvider } from '@/components/google-maps-provider';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';

type Step = 'map' | 'image' | 'success';

export default function Home() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const initialStep: Step = apiKey ? 'map' : 'image';

  const [step, setStep] = useState<Step>(initialStep);
  const [location, setLocation] = useState<LatLng | null>(null);
  const [image, setImage] = useState<string | null>(null);

  const handleMapComplete = (loc: LatLng) => {
    setLocation(loc);
    setStep('image');
  };

  const handleImageComplete = (imgUrl: string) => {
    setImage(imgUrl);
    setStep('success');
  };
  
  const handleGoBack = () => {
    if (step === 'image' && apiKey) {
      setStep('map');
    }
  };

  const handleReset = () => {
    setStep(initialStep);
    setLocation(null);
    setImage(null);
  };

  const progressValue = !apiKey
    ? (step === 'image' ? 50 : 100)
    : (step === 'map' ? 33 : step === 'image' ? 66 : 100);
  
  const getTitle = () => {
    switch (step) {
      case 'map':
        return 'Passo 1: Marque o Local da Arte';
      case 'image':
        return apiKey ? 'Passo 2: Adicione uma Foto' : 'Passo 1: Adicione uma Foto';
      case 'success':
        return 'Arte Catalogada com Sucesso!';
      default:
        return 'Crônica Urbana em Tela';
    }
  };

  const renderContent = () => {
    if (step === 'map') {
      return (
        <GoogleMapsProvider>
          <MapStep onComplete={handleMapComplete} />
        </GoogleMapsProvider>
      );
    }
    if (step === 'image') {
      return <ImageStep onComplete={handleImageComplete} location={location} />;
    }
    if (step === 'success') {
      return (
        <div className="text-center p-8 flex flex-col items-center gap-4">
          <CheckCircle2 className="h-16 w-16 text-green-500 animate-in fade-in zoom-in-50 duration-500" />
          <h3 className="text-2xl font-bold text-primary">Sucesso!</h3>
          <p className="text-muted-foreground">Sua descoberta de arte urbana foi registrada.</p>
          <Button onClick={handleReset} variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground mt-4">
            Catalogar Outra Arte
          </Button>
        </div>
      );
    }
    return null;
  };


  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 sm:p-8">
      <div className="w-full max-w-2xl">
        <header className="mb-6 text-center">
          <h1 className="text-4xl font-bold font-headline text-primary mb-2">Crônica Urbana em Tela</h1>
          <p className="text-muted-foreground max-w-md mx-auto">Catalogue os grafites, estátuas e artes de rua que você encontra pela cidade.</p>
        </header>

        <Card className="w-full overflow-hidden shadow-2xl animate-in fade-in-50 zoom-in-95 duration-500">
          <CardHeader>
            <CardTitle className="text-xl font-headline text-center text-primary">{getTitle()}</CardTitle>
            <Progress value={progressValue} className="w-full mt-2" aria-label={`Progresso: ${progressValue}%`} />
          </CardHeader>
          <CardContent className="p-0 sm:p-0 md:p-0">
            {renderContent()}
          </CardContent>
          {step === 'image' && apiKey && (
            <CardFooter className="bg-muted/50 p-4">
              <Button onClick={handleGoBack} variant="outline" className="w-full">Voltar para o Mapa</Button>
            </CardFooter>
          )}
        </Card>
      </div>
    </main>
  );
}
