/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Location } from '../types';
import { MapPin, Search } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://uncle-joes-api-16192307652.us-central1.run.app';

export default function Locations() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/locations`);
        if (!response.ok) throw new Error('Failed to fetch locations');
        const data = await response.json();
        setLocations(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchLocations();
  }, []);

  const filteredLocations = locations.filter(loc => 
    loc.city.toLowerCase().includes(filter.toLowerCase()) || 
    loc.state.toLowerCase().includes(filter.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-coffee-200 border-t-coffee-600 rounded-full animate-spin"></div>
          <p className="text-coffee-600 font-medium">Finding our shops...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] px-4 text-center">
        <div className="max-w-md">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
             <MapPin size={32} />
          </div>
          <h2 className="text-2xl font-bold text-coffee-950 mb-2">Oops! Something went wrong</h2>
          <p className="text-coffee-600 mb-6">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-coffee-950 text-white px-6 py-2 rounded-full hover:bg-coffee-800 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const formatHours = (hours: Location['hours']) => {
    if (typeof hours === 'string') return hours;
    
    // Attempt to get today's hours specifically
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const today = days[new Date().getDay()] as keyof typeof hours;
    const todayHours = hours[today];
    
    return `Today: ${todayHours}`;
  };

  return (
    <div className="flex min-h-[calc(100vh-85px-40px)]">
      <aside className="w-80 bg-minimal-sidebar border-r border-minimal-line p-8 overflow-y-auto">
        <span className="section-label">Find a Location</span>
        
        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-minimal-accent" size={16} />
          <input
            type="text"
            placeholder="Search city/state..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-minimal-line rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-minimal-accent focus:border-transparent transition-all"
          />
        </div>

        <div className="space-y-4">
          {filteredLocations.map((loc) => (
            <div key={loc.id} className="minimal-card cursor-pointer hover:border-minimal-accent/30 transition-colors">
              <h3 className="text-base font-medium mb-1">{loc.city}, {loc.state}</h3>
              <p className="text-[11px] opacity-60 leading-relaxed mb-2">{loc.address}</p>
              <div className="hours-tag">{formatHours(loc.hours)}</div>
            </div>
          ))}
          
          {filteredLocations.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-minimal-ink/40 text-xs text-serif italic">No locations found.</p>
            </div>
          )}
        </div>
      </aside>

      <main className="flex-grow p-12 overflow-y-auto bg-minimal-bg">
        <div className="max-w-4xl">
          <h1 className="serif text-5xl mb-4">Our Houses</h1>
          <p className="text-sm text-minimal-ink/60 mb-12 max-w-xl">
            Each Uncle Joe's location is designed to be a sanctuary. Minimal distraction, maximum flavor.
          </p>
          
          <div className="aspect-[21/9] bg-minimal-sidebar rounded-3xl border border-minimal-line overflow-hidden relative group">
             {/* Map Placeholder Aesthetic */}
             <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#8B5E3C 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center group-hover:scale-110 transition-transform duration-500">
                  <MapPin size={40} className="text-minimal-accent mb-2 mx-auto" />
                  <p className="text-[10px] uppercase tracking-widest font-bold">Interact to explore</p>
                </div>
             </div>
          </div>

          <div className="grid grid-cols-3 gap-8 mt-12">
            <div className="space-y-2">
              <span className="section-label mb-2">Sustainable</span>
              <p className="text-xs opacity-60 italic">100% compostable packaging at all locations.</p>
            </div>
            <div className="space-y-2">
              <span className="section-label mb-2">Artisanal</span>
              <p className="text-xs opacity-60 italic">Locally roasted beans delivered every Tuesday.</p>
            </div>
            <div className="space-y-2">
              <span className="section-label mb-2">Community</span>
              <p className="text-xs opacity-60 italic">Monthly cupping sessions and barista workshops.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
