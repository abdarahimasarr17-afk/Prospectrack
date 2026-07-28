'use client';
import { useState } from 'react';
import { Search, Bell, Mail, Share2, Menu, X } from 'lucide-react';
import { useLayout } from '@/app/context/LayoutContext';

export function Header({ title }) {
  const { setIsSidebarOpen } = useLayout();
  const [showSearch, setShowSearch] = useState(false);
  
  return (
    <div className="h-16 flex items-center justify-between px-4 lg:px-8 py-4 bg-slate-50/80 backdrop-blur-md sticky top-0 z-30">
      
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 -ml-2 text-gray-500 hover:bg-gray-100 rounded-lg lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className={`flex items-center gap-2 text-xl font-semibold text-gray-800 ${showSearch ? 'hidden sm:flex' : 'flex'}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hidden sm:block text-gray-500"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
          {title}
        </div>
      </div>
      
      <div className="flex items-center gap-2 lg:gap-4">
        {/* Desktop Search */}
        <div className="hidden md:block relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Rechercher..." 
            className="pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64 shadow-sm text-gray-700"
          />
        </div>

        {/* Mobile Search Overlay */}
        {showSearch && (
          <div className="absolute inset-x-0 top-0 h-16 bg-white z-40 px-4 flex items-center gap-2 md:hidden">
            <Search className="w-5 h-5 text-gray-400" />
            <input 
              autoFocus
              type="text" 
              placeholder="Rechercher..." 
              className="flex-1 bg-transparent py-2 text-sm focus:outline-none text-gray-900"
            />
            <button onClick={() => setShowSearch(false)} className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Mobile Search Toggle */}
          <button 
            onClick={() => setShowSearch(true)}
            className="md:hidden p-2 text-gray-400 hover:text-gray-600 bg-white border border-gray-200 rounded-lg shadow-sm"
          >
            <Search className="w-4 h-4" />
          </button>

          <button className="hidden sm:block p-2 text-gray-400 hover:text-gray-600 bg-white border border-gray-200 rounded-lg shadow-sm relative">
            <Bell className="w-4 h-4" />
          </button>
          <button className="hidden sm:block p-2 text-gray-400 hover:text-gray-600 bg-white border border-gray-200 rounded-lg shadow-sm relative">
            <Mail className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              3
            </span>
          </button>
          <button 
            onClick={async () => {
              const { createClient } = await import('@/lib/supabase/client');
              const supabase = createClient();
              await supabase.auth.signOut();
              window.location.href = '/login';
            }}
            className="p-2 ml-1 text-red-500 hover:text-red-700 bg-white border border-red-200 hover:bg-red-50 rounded-lg shadow-sm"
            title="Se déconnecter"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
