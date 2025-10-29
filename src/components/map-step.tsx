'use client';

import { useState, useEffect } from 'react';
import { Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import type { LatLng } from '@/types';
import { Button } from './ui/button';
import { LoaderCircle, AlertCircle, MapPin } from 'lucide-react';

type MapStepProps = {
  onComplete: (location: LatLng) => void;
};

export default function MapStep({ onComplete }: MapStepProps) {
  const [userLocation, setUserLocation] = useState<LatLng | null>(null);
  const [marker, setMarker] = useState<LatLng | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ lat: latitude, lng: longitude });
          setLoading(false);
        },
        (error) => {
          setError(
            'Não foi possível obter sua localização. Por favor, habilite a permissão de localização no seu navegador.'
          );
          // Fallback location
          setUserLocation({ lat: -23.55052, lng: -46.633308 }); // São Paulo
          setLoading(false);
        }
      );
    } else {
      setError('Geolocalização não é suportada pelo seu navegador.');
      // Fallback location
      setUserLocation({ lat: -23.55052, lng: -46.633308 }); // São Paulo
      setLoading(false);
    }
  }, []);

  const handleMapClick = (event: google.maps.MapMouseEvent) => {
    if (event.latLng) {
      setMarker({ lat: event.latLng.lat(), lng: event.latLng.lng() });
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[400px] gap-4 p-6">
        <LoaderCircle className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground">Obtendo sua localização...</p>
      </div>
    );
  }

  if (error && !userLocation) {
    return (
      <div className="flex flex-col items-center justify-center h-[400px] gap-4 p-6 text-center">
        <AlertCircle className="h-10 w-10 text-destructive" />
        <p className="text-destructive-foreground font-semibold">Erro de Localização</p>
        <p className="text-muted-foreground">{error}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 p-0 sm:p-0 md:p-0">
      <p className="text-center text-muted-foreground px-6">
        Encontrou uma arte? Toque no mapa para marcar o local exato!
      </p>
       {error && <p className="text-sm text-center text-amber-700 dark:text-amber-500">{error}</p>}
      <div className="w-full h-[300px] sm:h-[400px] rounded-lg overflow-hidden border">
        {userLocation && (
          <Map
            defaultCenter={userLocation}
            defaultZoom={15}
            gestureHandling={'greedy'}
            disableDefaultUI={true}
            mapId="urban-art-map"
            onClick={handleMapClick}
            className="w-full h-full"
          >
            {marker && (
              <AdvancedMarker position={marker}>
                <MapPin className="h-8 w-8 text-accent drop-shadow-lg" fill="currentColor" />
              </AdvancedMarker>
            )}
          </Map>
        )}
      </div>
      <div className="px-6 pb-6 w-full">
        <Button
          onClick={() => onComplete(marker!)}
          disabled={!marker}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground mt-4"
          size="lg"
        >
          Próximo Passo: A Foto
        </Button>
      </div>
    </div>
  );
}
