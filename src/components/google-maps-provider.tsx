'use client';

import { APIProvider } from '@vis.gl/react-google-maps';
import { AlertCircle } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from './ui/alert';

export function GoogleMapsProvider({ children }: { children: React.ReactNode }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="p-4">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Chave da API do Google Maps não encontrada</AlertTitle>
          <AlertDescription>
           A etapa do mapa foi pulada. Para ativá-la, adicione sua chave `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` ao seu ambiente.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return <APIProvider apiKey={apiKey}>{children}</APIProvider>;
}
