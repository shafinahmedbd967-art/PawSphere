'use client';

import { useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { MapPin, AlertTriangle, Heart, Stethoscope, Coffee, Ambulance, Filter, LocateFixed } from 'lucide-react';
import PageLayout from '@/components/layout/PageLayout';
import { useAppStore } from '@/store/appStore';
import { Badge } from '@/components/ui';
import { mockMapMarkers, mockRescueCases } from '@/lib/mockData';
import { clsx } from 'clsx';

const MapComponent = dynamic(() => import('@/components/map/MapComponent'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center bg-white/5">
      <span className="text-white/50 text-sm animate-pulse">Loading map…</span>
    </div>
  ),
});

const filters = [
  { key: 'all', label: 'All', icon: MapPin },
  { key: 'rescue', label: 'Rescues', icon: AlertTriangle },
  { key: 'shelter', label: 'Shelters', icon: Heart },
  { key: 'vet', label: 'Vets', icon: Stethoscope },
  { key: 'feeding', label: 'Feeding', icon: Coffee },
  { key: 'ambulance', label: 'Ambulance', icon: Ambulance },
];

export default function MapPage() {
  const { t } = useAppStore();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedMarker, setSelectedMarker] = useState<string | null>(null);
  const [focus, setFocus] = useState<[number, number] | null>(null);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [locating, setLocating] = useState(false);

  // Select a marker (from the map or the sidebar) and fly to it
  const selectMarker = (id: string) => {
    setSelectedMarker(id);
    const m = mockMapMarkers.find((x) => x.id === id);
    if (m) setFocus([m.lat, m.lng]);
  };

  const selectCase = (c: (typeof mockRescueCases)[number]) => {
    const marker = mockMapMarkers.find(
      (m) => m.type === 'rescue' && Math.abs(m.lat - c.location.lat) < 1e-4 && Math.abs(m.lng - c.location.lng) < 1e-4
    );
    setSelectedMarker(marker?.id ?? null);
    setFocus([c.location.lat, c.location.lng]);
  };

  const locateMe = () => {
    if (!navigator.geolocation) {
      toast.error('Location is not supported on this device');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const p: [number, number] = [pos.coords.latitude, pos.coords.longitude];
        setUserLocation(p);
        setFocus(p);
        setLocating(false);
      },
      () => {
        toast.error('Could not get your location. Please allow location access.');
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleSOS = () => {
    toast.error('🚨 SOS sent! Nearby volunteers and vets notified.', { duration: 5000 });
  };

  const filteredMarkers = activeFilter === 'all'
    ? mockMapMarkers
    : mockMapMarkers.filter(m => m.type === activeFilter);

  return (
    <PageLayout>
      <div className="h-[calc(100vh-64px)] flex flex-col">
        {/* Filter Bar */}
        <div className="glass border-b border-white/10 px-4 py-3">
          <div className="max-w-7xl mx-auto flex items-center gap-3 overflow-x-auto scrollbar-hide">
            <span className="text-white/50 text-sm shrink-0 flex items-center gap-1">
              <Filter size={14} /> Filter:
            </span>
            {filters.map((f) => {
              const Icon = f.icon;
              return (
                <button
                  key={f.key}
                  onClick={() => { setActiveFilter(f.key); setSelectedMarker(null); }}
                  className={clsx(
                    'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold transition-all shrink-0',
                    activeFilter === f.key
                      ? 'bg-primary-500/10 text-primary-600 dark:text-primary-300 border border-primary-400/40'
                      : 'glass text-white/60 hover:text-white border border-white/10'
                  )}
                >
                  <Icon size={13} />
                  {f.label}
                  <span className="bg-white/10 px-1.5 rounded-full text-xs">
                    {f.key === 'all' ? mockMapMarkers.length : mockMapMarkers.filter(m => m.type === f.key).length}
                  </span>
                </button>
              );
            })}

            {/* Legend */}
            <div className="ml-auto flex items-center gap-3 shrink-0">
              {[
                { color: 'bg-red-500', label: 'Emergency' },
                { color: 'bg-amber-500', label: 'Moderate' },
                { color: 'bg-emerald-500', label: 'Safe' },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className={`w-2.5 h-2.5 rounded-full ${l.color}`} />
                  <span className="text-white/50 text-xs">{l.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Map + Sidebar */}
        <div className="flex-1 flex overflow-hidden">
          {/* Map */}
          <div className="flex-1 relative">
            <MapComponent
              markers={filteredMarkers}
              selectedId={selectedMarker}
              focus={focus}
              userLocation={userLocation}
              onMarkerSelect={selectMarker}
            />

            {/* Locate me */}
            <button
              onClick={locateMe}
              disabled={locating}
              title="Show my location"
              className="absolute top-4 right-4 z-[1000] w-11 h-11 rounded-full bg-[var(--bg-card)] shadow-lift border border-white/10 flex items-center justify-center text-primary-600 dark:text-primary-300 hover:scale-105 transition-transform disabled:opacity-60"
            >
              <LocateFixed size={19} className={locating ? 'animate-spin' : ''} />
            </button>

            {/* SOS Button */}
            <div className="absolute bottom-6 right-6 z-[1000] flex flex-col items-end gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSOS}
                className="on-color flex items-center gap-2 px-6 py-3 bg-[#D9534F] text-white font-bold rounded-full shadow-lg sos-pulse"
              >
                <AlertTriangle size={18} />
                {t('rescue.sos')}
              </motion.button>
              <Link href="/rescue" className="text-xs font-bold px-3 py-1.5 rounded-full bg-[var(--bg-card)] shadow-soft text-white/70 hover:text-white">
                Report with details →
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-80 glass border-l border-white/10 overflow-y-auto p-4 space-y-3 hidden lg:block">
            <h3 className="font-display font-bold text-white mb-4">
              {t('nav.map')} — Active Cases
            </h3>
            {mockRescueCases.map((c) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className={clsx(
                  'p-3 rounded-2xl border transition-all cursor-pointer',
                  mockMapMarkers.find((m) => m.id === selectedMarker && Math.abs(m.lat - c.location.lat) < 1e-4)
                    ? 'border-primary-400/60 bg-primary-500/10'
                    : 'border-white/10 bg-white/5 hover:border-white/20'
                )}
                onClick={() => selectCase(c)}
              >
                <div className="flex items-start gap-2 mb-2">
                  <div className={clsx(
                    'w-2 h-2 rounded-full mt-1.5 shrink-0',
                    c.severity === 'emergency' && 'bg-red-500',
                    c.severity === 'moderate' && 'bg-amber-500',
                    c.severity === 'safe' && 'bg-emerald-500',
                  )} />
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium text-sm truncate">{c.title}</p>
                    <p className="text-white/40 text-xs">{c.location.address}</p>
                  </div>
                  <Badge variant={c.status as 'pending' | 'accepted' | 'inProgress' | 'completed'}>
                    {c.status}
                  </Badge>
                </div>
                {c.image && (
                  <img src={c.image} alt={c.title} className="w-full h-24 object-cover rounded-xl" />
                )}
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-white/40 text-xs">AI Score: {Math.round(c.aiSeverityScore * 100)}%</span>
                  <span className="text-white/40 text-xs">{c.reportedBy}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
