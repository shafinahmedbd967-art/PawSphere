'use client';

import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, ZoomControl, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useAppStore } from '@/store/appStore';

interface MapMarker {
  id: string;
  type: string;
  severity: string;
  lat: number;
  lng: number;
  title: string;
}

interface Props {
  markers: MapMarker[];
  selectedId?: string | null;
  focus?: [number, number] | null;
  userLocation?: [number, number] | null;
  onMarkerSelect?: (id: string) => void;
}

const DHAKA: [number, number] = [23.7808, 90.4125];

// OpenStreetMap's free tiles (CARTO basemaps now require an API key).
// Dark mode is done with a CSS filter on the tile layer — see globals.css.
const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

const severityColors: Record<string, string> = {
  emergency: '#D9534F',
  moderate: '#E39B3B',
  safe: '#3F7D4E',
};

const typeEmojis: Record<string, string> = {
  rescue: '🆘',
  shelter: '🏠',
  vet: '🏥',
  feeding: '🍖',
  ambulance: '🚑',
};

function createCustomIcon(type: string, severity: string, selected: boolean) {
  const color = severityColors[severity] || '#3F7D4E';
  const emoji = typeEmojis[type] || '📍';
  const scale = selected ? 1.2 : 1;
  const w = Math.round(40 * scale);
  const h = Math.round(50 * scale);
  const svg = `
    <svg width="${w}" height="${h}" viewBox="0 0 40 50" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 0C9 0 0 9 0 20c0 15 20 30 20 30S40 35 40 20C40 9 31 0 20 0z"
            fill="${color}" stroke="#fff" stroke-width="${selected ? 3 : 2}"/>
      <circle cx="20" cy="20" r="12.5" fill="#FFFDF8"/>
      <text x="20" y="25" text-anchor="middle" font-size="14">${emoji}</text>
    </svg>`;
  return L.divIcon({
    html: svg,
    className: 'custom-marker',
    iconSize: [w, h],
    iconAnchor: [w / 2, h],
    popupAnchor: [0, -h],
  });
}

const userIcon = L.divIcon({
  html: '<span style="display:block;width:18px;height:18px;border-radius:50%;background:#4A90A4;border:3px solid #fff;box-shadow:0 0 0 6px rgba(74,144,164,.25)"></span>',
  className: 'custom-marker',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

/** Smoothly flies the map to a point whenever `target` changes. */
function FlyTo({ target, zoom = 15 }: { target?: [number, number] | null; zoom?: number }) {
  const map = useMap();
  useEffect(() => {
    if (target) map.flyTo(target, zoom, { duration: 0.8 });
  }, [map, target, zoom]);
  return null;
}

/** Leaflet measures its container once; re-measure after layout/animation settles. */
function FixSize() {
  const map = useMap();
  useEffect(() => {
    const t = setTimeout(() => map.invalidateSize(), 600);
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(map.getContainer());
    return () => {
      clearTimeout(t);
      ro.disconnect();
    };
  }, [map]);
  return null;
}

export default function MapComponent({ markers, selectedId, focus, userLocation, onMarkerSelect }: Props) {
  const theme = useAppStore((s) => s.theme);
  const markerRefs = useRef<Record<string, L.Marker | null>>({});

  // Open the popup of the marker picked from the sidebar
  useEffect(() => {
    if (!selectedId) return;
    const t = setTimeout(() => markerRefs.current[selectedId]?.openPopup(), 850);
    return () => clearTimeout(t);
  }, [selectedId]);

  return (
    <MapContainer center={DHAKA} zoom={12} style={{ height: '100%', width: '100%' }} zoomControl={false}>
      <TileLayer
        key={theme}
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url={TILE_URL}
        maxZoom={19}
        className={theme === 'dark' ? 'tiles-dark' : 'tiles-light'}
      />
      <ZoomControl position="bottomleft" />
      <FixSize />
      <FlyTo target={focus} />

      {userLocation && <Marker position={userLocation} icon={userIcon} />}

      {markers.map((marker) => (
        <Marker
          key={marker.id}
          ref={(m) => { markerRefs.current[marker.id] = m; }}
          position={[marker.lat, marker.lng]}
          icon={createCustomIcon(marker.type, marker.severity, selectedId === marker.id)}
          eventHandlers={{ click: () => onMarkerSelect?.(marker.id) }}
        >
          <Popup>
            <div style={{ padding: 2, minWidth: 160 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 18 }}>{typeEmojis[marker.type]}</span>
                <strong style={{ fontSize: 13 }}>{marker.title}</strong>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: severityColors[marker.severity] }} />
                <span style={{ fontSize: 11, opacity: 0.7, textTransform: 'capitalize' }}>
                  {marker.severity} · {marker.type}
                </span>
              </div>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${marker.lat},${marker.lng}`}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'inline-block', marginTop: 8, fontSize: 12, fontWeight: 700, color: '#3F7D4E' }}
              >
                Get directions →
              </a>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
