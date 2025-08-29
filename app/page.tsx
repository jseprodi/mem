'use client';

import { useAuth } from '@/lib/auth-context';
import { sampleData } from '@/lib/sample-data';
import Navigation from '@/components/Navigation';
import Link from 'next/link';
import { Users, MapPin, Clock, Heart, Camera, Music, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return null; // This will be handled by the layout
  }

  const { person, people, places, memories, photos, songs, timeline } = sampleData;

  const stats = [
    { label: 'People', count: people.length, icon: Users, href: '/people', color: 'text-blue-600' },
    { label: 'Places', count: places.length, icon: MapPin, href: '/places', color: 'text-green-600' },
    { label: 'Memories', count: memories.length, icon: Heart, href: '/memories', color: 'text-purple-600' },
    { label: 'Photos', count: photos.length, icon: Camera, href: '/photos', color: 'text-orange-600' },
    { label: 'Songs', count: songs.length, icon: Music, href: '/songs', color: 'text-pink-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-blue-50 to-indigo-50">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="mx-auto h-32 w-32 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center mb-6">
            {person.photo ? (
              <img 
                src={person.photo} 
                alt={person.name}
                className="h-28 w-28 rounded-full object-cover"
              />
            ) : (
              <span className="text-4xl font-bold text-primary-600">
                {person.name.split(' ').map(n => n[0]).join('')}
              </span>
            )}
          </div>
          <h1 className="text-4xl font-bold text-secondary-900 mb-4">
            {person.name}
          </h1>
          <p className="text-xl text-secondary-600 mb-2">
            {person.birthDate} - {person.deathDate || 'Present'}
          </p>
          <p className="text-lg text-secondary-700 max-w-3xl mx-auto">
            {person.description}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Link
                key={stat.label}
                href={stat.href}
                className="card hover:shadow-md transition-shadow duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-secondary-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-secondary-900">{stat.count}</p>
                  </div>
                  <div className={`p-3 rounded-full bg-secondary-100 group-hover:bg-secondary-200 transition-colors duration-200`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-primary-600 text-sm font-medium group-hover:text-primary-700">
                  View all
                  <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Recent Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Memories */}
          <div className="card">
            <h2 className="text-xl font-semibold text-secondary-900 mb-4 flex items-center">
              <Heart className="h-5 w-5 mr-2 text-purple-600" />
              Recent Memories
            </h2>
            <div className="space-y-4">
              {memories.slice(0, 3).map((memory) => (
                <div key={memory.id} className="border-l-4 border-purple-200 pl-4">
                  <h3 className="font-medium text-secondary-900">{memory.title}</h3>
                  <p className="text-sm text-secondary-600">{memory.date}</p>
                  <p className="text-sm text-secondary-700 mt-1 line-clamp-2">
                    {memory.description}
                  </p>
                </div>
              ))}
            </div>
            <Link href="/memories" className="inline-flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium mt-4">
              View all memories
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>

          {/* Timeline Preview */}
          <div className="card">
            <h2 className="text-xl font-semibold text-secondary-900 mb-4 flex items-center">
              <Clock className="h-5 w-5 mr-2 text-blue-600" />
              Life Timeline
            </h2>
            <div className="space-y-4">
              {timeline.slice(0, 3).map((event) => (
                <div key={event.id} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                  <div>
                    <h3 className="font-medium text-secondary-900">{event.title}</h3>
                    <p className="text-sm text-secondary-600">{event.date}</p>
                    <p className="text-sm text-secondary-700 mt-1">
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/timeline" className="inline-flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium mt-4">
              View full timeline
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>

          {/* Favorite Songs */}
          <div className="card">
            <h2 className="text-xl font-semibold text-secondary-900 mb-4 flex items-center">
              <Music className="h-5 w-5 mr-2 text-pink-600" />
              Favorite Songs
            </h2>
            <div className="space-y-4">
              {songs.slice(0, 3).map((song) => (
                <div key={song.id} className="border-l-4 border-pink-200 pl-4">
                  <h3 className="font-medium text-secondary-900">{song.title}</h3>
                  <p className="text-sm text-secondary-600">{song.artist}</p>
                  <p className="text-sm text-secondary-700 mt-1 line-clamp-2">
                    {song.description}
                  </p>
                </div>
              ))}
            </div>
            <Link href="/songs" className="inline-flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium mt-4">
              View all songs
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
