'use client';

import { APIProvider } from '@vis.gl/react-google-maps';
import { AlertCircle } from 'lucide-react';

export function GoogleMapsProvider({ children }: { children: React.ReactNode }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 text-foreground">
        <div className="w-full max-w-md rounded-lg border border-destructive bg-destructive/10 p-6 text-center">
          <AlertCircle className="mx-auto h-12 w-12 text-destructive" />
          <h2 className="mt-4 text-xl font-bold text-destructive">
            Google Maps API Key está faltando
          </h2>
          <p className="mt-2 text-sm text-destructive-foreground">
            Por favor, adicione sua chave `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` ao seu arquivo .env.local para continuar.
          </p>
        </div>
      </div>
    );
  }

  return <APIProvider apiKey={apiKey}>{children}</APIProvider>;
}
