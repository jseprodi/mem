'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { useAdmin } from '@/lib/admin-context';
import { LogOut, Home, Users, MapPin, Clock, Heart, Camera, Music, Settings } from 'lucide-react';

export default function Navigation() {
  const pathname = usePathname();
  const { logout } = useAuth();
  const { isAdmin } = useAdmin();

  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/timeline', label: 'Timeline', icon: Clock },
    { href: '/people', label: 'People', icon: Users },
    { href: '/places', label: 'Places', icon: MapPin },
    { href: '/memories', label: 'Memories', icon: Heart },
    { href: '/photos', label: 'Photos', icon: Camera },
    { href: '/songs', label: 'Songs', icon: Music },
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-secondary-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="text-xl font-bold text-primary-600">
                Memorial
              </Link>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-secondary-500 hover:text-secondary-700 hover:border-secondary-300'
                    }`}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {isAdmin ? (
              <Link
                href="/admin"
                className="inline-flex items-center px-3 py-2 border border-purple-300 text-sm font-medium rounded-md text-purple-700 bg-purple-50 hover:bg-purple-100 transition-colors duration-200"
              >
                <Settings className="h-4 w-4 mr-2" />
                Admin Portal
              </Link>
            ) : (
              <Link
                href="/admin"
                className="inline-flex items-center px-3 py-2 border border-purple-300 text-sm font-medium rounded-md text-purple-600 bg-purple-50 hover:bg-purple-100 transition-colors duration-200"
              >
                <Settings className="h-4 w-4 mr-2" />
                Admin Login
              </Link>
            )}
            <button
              onClick={logout}
              className="inline-flex items-center px-3 py-2 border border-secondary-300 text-sm font-medium rounded-md text-secondary-700 bg-white hover:bg-secondary-50 transition-colors duration-200"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Exit
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile navigation */}
      <div className="sm:hidden">
        <div className="pt-2 pb-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-primary-50 border-primary-500 text-primary-700'
                    : 'border-transparent text-secondary-600 hover:bg-secondary-50 hover:border-secondary-300 hover:text-secondary-800'
                }`}
              >
                <div className="flex items-center">
                  <Icon className="h-5 w-5 mr-3" />
                  {item.label}
                </div>
              </Link>
            );
          })}
          {isAdmin ? (
            <Link
              href="/admin"
              className="block pl-3 pr-4 py-2 border-l-4 border-purple-300 text-base font-medium text-purple-700 bg-purple-50"
            >
              <div className="flex items-center">
                <Settings className="h-5 w-5 mr-3" />
                Admin Portal
              </div>
            </Link>
          ) : (
            <Link
              href="/admin"
              className="block pl-3 pr-4 py-2 border-l-4 border-purple-300 text-base font-medium text-purple-600 bg-purple-50"
            >
              <div className="flex items-center">
                <Settings className="h-5 w-5 mr-3" />
                Admin Login
              </div>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
