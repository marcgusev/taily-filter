
import React, { useEffect, useRef } from 'react';

// Declaration for the global Leaflet L object since we are using CDN
declare global {
  interface Window {
    L: any;
  }
}

interface LocationMapProps {
  lat: number;
  lng: number;
  radius: number; // in km
}

const LocationMap: React.FC<LocationMapProps> = ({ lat, lng, radius }) => {
  const mapRef = useRef<any>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<any>(null);
  const markerRef = useRef<any>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (typeof window.L === 'undefined') return;

    // Initialize map if not already done
    if (!mapRef.current) {
      mapRef.current = window.L.map(mapContainerRef.current, {
        center: [lat, lng],
        zoom: 10,
        zoomControl: false,
        attributionControl: false
      });

      // Add a nice light tile layer
      window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19
      }).addTo(mapRef.current);
      
      // Add simple zoom control
      window.L.control.zoom({
        position: 'topright'
      }).addTo(mapRef.current);
    } else {
        // Just move the map
        mapRef.current.setView([lat, lng], mapRef.current.getZoom());
    }

    // Handle Marker
    if (markerRef.current) {
        markerRef.current.setLatLng([lat, lng]);
    } else {
        const icon = window.L.divIcon({
            className: 'custom-div-icon',
            html: `<div style="background-color: #ff6b35; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
            iconSize: [12, 12],
            iconAnchor: [6, 6]
        });
        markerRef.current = window.L.marker([lat, lng], { icon }).addTo(mapRef.current);
    }

    // Handle Radius Circle
    if (circleRef.current) {
      circleRef.current.setLatLng([lat, lng]);
      circleRef.current.setRadius(radius * 1000); // convert km to meters
    } else {
      circleRef.current = window.L.circle([lat, lng], {
        color: '#ff6b35',
        fillColor: '#ff6b35',
        fillOpacity: 0.15,
        weight: 1,
        radius: radius * 1000
      }).addTo(mapRef.current);
    }
    
    // Fit bounds to circle if it exists
    if (circleRef.current) {
        const bounds = circleRef.current.getBounds();
        mapRef.current.fitBounds(bounds, { padding: [20, 20] });
    }

    // Invalidate size to ensure map renders correctly in modal
    setTimeout(() => {
        mapRef.current?.invalidateSize();
    }, 100);

    return () => {
      // Cleanup handled by React unmount, but Leaflet instances usually persist
      // If we destroyed map here, re-rendering might be jarring
    };
  }, [lat, lng, radius]);

  return <div ref={mapContainerRef} className="w-full h-full" />;
};

export default LocationMap;
