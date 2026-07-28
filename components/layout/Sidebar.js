'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLayout } from '@/app/context/LayoutContext';
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck,
  Settings,
  HelpCircle,
  ChevronsUpDown
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Prospects', href: '/prospects', icon: Users },
  { name: 'Relances', href: '/relances', icon: CalendarCheck },
];

export function Sidebar({ userEmail }) {
  const pathname = usePathname();
  const { isSidebarOpen, setIsSidebarOpen } = useLayout();

  return (
    <>
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-gray-900/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar Content */}
      <div className={`fixed lg:sticky top-0 z-50 h-screen w-64 bg-white border-r border-gray-100 flex flex-col transition-transform duration-300 ease-in-out ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        {/* Logo Area */}
        <div className="h-16 flex items-center px-6 mt-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xl">
              P
            </div>
            <div>
              <h1 className="font-semibold text-gray-900 text-sm">ProspecTrack</h1>
              <p className="text-xs text-gray-400">CRM Platform</p>
            </div>
          </div>
        </div>

        {/* User Profile Snippet */}
        <div className="px-4 mt-6">
          <button className="w-full flex items-center justify-between bg-gray-50 hover:bg-gray-100 rounded-lg p-2 transition-colors border border-gray-100">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs flex-shrink-0">
                {userEmail ? userEmail[0].toUpperCase() : 'U'}
              </div>
              <span className="text-sm font-medium text-gray-700 truncate">{userEmail || 'Utilisateur'}</span>
            </div>
            <ChevronsUpDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 px-4 mt-8 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-indigo-50 text-indigo-600' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-gray-400'}`} />
                {item.name}
                {isActive && (
                  <div className="ml-auto w-1 h-5 bg-indigo-600 rounded-full" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Bottom Links */}
        <div className="p-4 space-y-1 mb-4">
          <Link href="/parametres" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900">
            <Settings className="w-5 h-5 text-gray-400" />
            Paramètres
          </Link>
          <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900">
            <HelpCircle className="w-5 h-5 text-gray-400" />
            Centre d'aide
          </Link>
        </div>
      </div>
    </>
  );
}
