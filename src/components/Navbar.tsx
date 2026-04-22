/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NavLink } from 'react-router-dom';
import { Coffee } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <nav className="border-b border-minimal-line px-8 py-6 flex justify-between items-center bg-minimal-bg/80 backdrop-blur-md sticky top-0 z-50">
      <NavLink to="/" className="text-2xl font-bold tracking-tighter flex items-center gap-1 group">
         Uncle Joe's <span className="serif font-normal">Coffee</span>
      </NavLink>

      <div className="flex gap-8 text-[11px] uppercase tracking-[0.1em] font-bold">
        <NavLink 
          to="/menu" 
          className={({ isActive }) => `text-minimal-ink transition-opacity hover:opacity-100 ${isActive ? 'opacity-100 border-b-2 border-minimal-accent pb-1' : 'opacity-60'}`}
        >
          Menu
        </NavLink>
        <NavLink 
          to="/locations" 
          className={({ isActive }) => `text-minimal-ink transition-opacity hover:opacity-100 ${isActive ? 'opacity-100 border-b-2 border-minimal-accent pb-1' : 'opacity-60'}`}
        >
          Locations
        </NavLink>
        <a href="#" className="opacity-60 hover:opacity-100 transition-opacity">Subscriptions</a>
        <a href="#" className="opacity-60 hover:opacity-100 transition-opacity">Our Story</a>
      </div>
      
      <button className="bg-minimal-accent text-white px-5 py-2 rounded-full text-[11px] font-bold cursor-pointer hover:opacity-90 transition-opacity uppercase tracking-wider">
        ORDER NOW
      </button>
    </nav>
  );
}
