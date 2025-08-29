'use client';

import { useState } from 'react';
import { useAdmin } from '@/lib/admin-context';
import { LogOut, Plus, Settings, Database, Users, MapPin, Heart, Camera, Music, Clock } from 'lucide-react';
import AdminContentManager from './AdminContentManager';

type ContentType = 'people' | 'places' | 'memories' | 'photos' | 'songs' | 'timeline';

export default function AdminPortal() {
  const { logout } = useAdmin();
  const [activeContentType, setActiveContentType] = useState<ContentType>('people');

  const contentTypes = [
    { key: 'people', label: 'People', icon: Users, color: 'text-blue-600' },
    { key: 'places', label: 'Places', icon: MapPin, color: 'text-green-600' },
    { key: 'memories', label: 'Memories', icon: Heart, color: 'text-purple-600' },
    { key: 'photos', label: 'Photos', icon: Camera, color: 'text-orange-600' },
    { key: 'songs', label: 'Songs', icon: Music, color: 'text-pink-600' },
    { key: 'timeline', label: 'Timeline', icon: Clock, color: 'text-indigo-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-secondary-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Database className="h-8 w-8 text-purple-600" />
                <h1 className="text-xl font-bold text-secondary-900">Admin Portal</h1>
              </div>
              <div className="h-6 w-px bg-secondary-300"></div>
              <span className="text-sm text-secondary-600">Content Management</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={logout}
                className="inline-flex items-center px-3 py-2 border border-secondary-300 text-sm font-medium rounded-md text-secondary-700 bg-white hover:bg-secondary-50 transition-colors duration-200"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Content Type Navigation */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {contentTypes.map((contentType) => {
              const Icon = contentType.icon;
              const isActive = activeContentType === contentType.key;
              
              return (
                <button
                  key={contentType.key}
                  onClick={() => setActiveContentType(contentType.key as ContentType)}
                  className={`inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-purple-100 text-purple-700 border-2 border-purple-300'
                      : 'bg-white text-secondary-600 hover:bg-secondary-50 border-2 border-transparent'
                  }`}
                >
                  <Icon className={`h-4 w-4 mr-2 ${contentType.color}`} />
                  {contentType.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Manager */}
        <AdminContentManager contentType={activeContentType} />
      </div>
    </div>
  );
}
