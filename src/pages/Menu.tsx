/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { MenuItem } from '../types';
import { Coffee, Info } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://uncle-joes-api-16192307652.us-central1.run.app';

export default function Menu() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/menu`);
        if (!response.ok) throw new Error('Failed to fetch menu');
        const data = await response.json();
        setMenu(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  // Group items by category
  const categories = menu.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-coffee-200 border-t-coffee-600 rounded-full animate-spin"></div>
          <p className="text-coffee-600 font-medium">Brewing the menu...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] px-4 text-center">
        <div className="max-w-md">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
             <Coffee size={32} />
          </div>
          <h2 className="text-2xl font-bold text-coffee-950 mb-2">Technical Difficulties</h2>
          <p className="text-coffee-600 mb-6">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-coffee-950 text-white px-6 py-2 rounded-full hover:bg-coffee-800 transition-colors"
          >
            Refresh Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-85px-40px)]">
      <aside className="w-80 bg-minimal-sidebar border-r border-minimal-line p-8 overflow-y-auto">
        <span className="section-label">Menu Categories</span>
        <div className="flex flex-col gap-4">
          {Object.keys(categories).map((category) => (
            <a key={category} href={`#${category}`} className="text-sm font-medium hover:text-minimal-accent transition-colors">
              {category}
            </a>
          ))}
        </div>
      </aside>

      <main className="flex-grow p-12 overflow-y-auto bg-minimal-bg">
        <h1 className="serif text-5xl mb-8">The Brew List</h1>
        
        <div className="space-y-16">
          {(Object.entries(categories) as [string, MenuItem[]][]).map(([category, items]) => (
            <section key={category} id={category} className="scroll-mt-24">
              <span className="section-label">{category}</span>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-16 gap-y-6">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between items-start border-b border-minimal-line/30 pb-4 mb-2">
                    <div>
                      <h4 className="text-base font-medium">{item.name}</h4>
                      <div className="text-[11px] opacity-50 mt-0.5 uppercase tracking-wide">
                        {item.size} • {item.calories} Calories
                      </div>
                    </div>
                    <div className="price-text">${item.price.toFixed(2)}</div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
