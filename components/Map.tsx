import React, { useEffect, useRef } from 'react';
import type { Location } from '../types';

// Since Leaflet is loaded from a CDN, we declare 'L' to satisfy TypeScript
declare var L: any;

interface MapProps {
  selectedLocation: Location | null;
  onMapClick: (location: Location) => void;
}

const Map: React.FC<MapProps> = ({ selectedLocation, onMapClick }) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<any>(null);
  const marker = useRef<any>(null);

  useEffect(() => {
    if (mapContainer.current && !map.current) {
      // Initialize map centered on Eastern Manitoba
      map.current = L.map(mapContainer.current).setView([50.5, -96.0], 8); 
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map.current);

      map.current.on('click', (e: any) => {
        onMapClick({ lat: e.latlng.lat, lng: e.latlng.lng });
      });
    }
  }, [onMapClick]);

  useEffect(() => {
    if (map.current && selectedLocation) {
      if (!marker.current) {
        marker.current = L.marker(selectedLocation).addTo(map.current);
      } else {
        marker.current.setLatLng(selectedLocation);
      }
      map.current.setView(selectedLocation, 12);
    }
  }, [selectedLocation]);

  return <div ref={mapContainer} className="h-[500px] w-full rounded-lg shadow-lg border border-gray-200 z-0" aria-label="Interactive map for location selection" />;
};

export default Map;