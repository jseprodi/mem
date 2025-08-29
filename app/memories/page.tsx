'use client';

import { useAuth } from '@/lib/auth-context';
import { sampleData } from '@/lib/sample-data';
import Navigation from '@/components/Navigation';
import Link from 'next/link';
import { Heart, Users, MapPin, Calendar, ArrowRight, Tag, Music } from 'lucide-react';

export default function MemoriesPage() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return null;
  }

  const { memories, people, places, photos, songs } = sampleData;

  const getMemoryPeople = (memory: any) => {
    return people.filter(person => memory.people.includes(person.id));
  };

  const getMemoryPlace = (memory: any) => {
    if (!memory.location) return null;
    return places.find(place => place.id === memory.location);
  };

  const getMemoryPhotos = (memory: any) => {
    return photos.filter(photo => memory.photos.includes(photo.id));
  };

  const getMemorySongs = (memory: any) => {
    return songs.filter(song => song.memories.includes(memory.id));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'family':
        return '👨‍👩‍👧‍👦';
      case 'work':
        return '💼';
      case 'travel':
        return '✈️';
      case 'milestone':
        return '🎯';
      case 'everyday':
        return '☀️';
      default:
        return '💭';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'family':
        return 'bg-blue-100 text-blue-800';
      case 'work':
        return 'bg-green-100 text-green-800';
      case 'travel':
        return 'bg-orange-100 text-orange-800';
      case 'milestone':
        return 'bg-purple-100 text-purple-800';
      case 'everyday':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-secondary-100 text-secondary-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-blue-50 to-indigo-50">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-secondary-900 mb-2">Memories</h1>
          <p className="text-secondary-600">The stories, moments, and experiences that make up a life</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {memories.map((memory) => {
            const memoryPeople = getMemoryPeople(memory);
            const memoryPlace = getMemoryPlace(memory);
            const memoryPhotos = getMemoryPhotos(memory);
            const memorySongs = getMemorySongs(memory);
            
            return (
              <div key={memory.id} className="card" id={memory.id}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{getCategoryIcon(memory.category)}</span>
                    <div>
                      <h2 className="text-xl font-semibold text-secondary-900">{memory.title}</h2>
                      <p className="text-sm text-secondary-600 flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {formatDate(memory.date)}
                      </p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full capitalize ${getCategoryColor(memory.category)}`}>
                    {memory.category}
                  </span>
                </div>

                <p className="text-secondary-700 mb-6">{memory.description}</p>

                {/* Tags */}
                {memory.tags.length > 0 && (
                  <div className="mb-6">
                    <div className="flex items-center space-x-2">
                      <Tag className="h-4 w-4 text-secondary-500" />
                      <div className="flex flex-wrap gap-2">
                        {memory.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-secondary-100 text-secondary-700 text-xs rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Related content */}
                <div className="space-y-4">
                  {/* People */}
                  {memoryPeople.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-secondary-600 mb-2 flex items-center">
                        <Users className="h-4 w-4 mr-1 text-blue-600" />
                        People ({memoryPeople.length})
                      </h3>
                      <div className="space-y-2">
                        {memoryPeople.map((person) => (
                          <Link
                            key={person.id}
                            href={`/people#${person.id}`}
                            className="block p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors duration-200"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium text-secondary-900">{person.name}</p>
                                <p className="text-sm text-secondary-600">{person.relationship}</p>
                              </div>
                              <ArrowRight className="h-4 w-4 text-blue-600" />
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Place */}
                  {memoryPlace && (
                    <div>
                      <h3 className="text-sm font-medium text-secondary-600 mb-2 flex items-center">
                        <MapPin className="h-4 w-4 mr-1 text-green-600" />
                        Location
                      </h3>
                      <Link
                        href={`/places#${memoryPlace.id}`}
                        className="block p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-secondary-900">{memoryPlace.name}</p>
                            <p className="text-sm text-secondary-600">{memoryPlace.city}, {memoryPlace.state || memoryPlace.country}</p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-green-600" />
                        </div>
                      </Link>
                    </div>
                  )}

                  {/* Songs */}
                  {memorySongs.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-secondary-600 mb-2 flex items-center">
                        <Music className="h-4 w-4 mr-1 text-pink-600" />
                        Songs ({memorySongs.length})
                      </h3>
                      <div className="space-y-2">
                        {memorySongs.map((song) => (
                          <Link
                            key={song.id}
                            href={`/songs#${song.id}`}
                            className="block p-3 bg-pink-50 hover:bg-pink-100 rounded-lg transition-colors duration-200"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium text-secondary-900">{song.title}</p>
                                <p className="text-sm text-secondary-600">{song.artist}</p>
                              </div>
                              <ArrowRight className="h-4 w-4 text-pink-600" />
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Photos */}
                  {memoryPhotos.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-secondary-600 mb-2 flex items-center">
                        <Calendar className="h-4 w-4 mr-1 text-orange-600" />
                        Photos ({memoryPhotos.length})
                      </h3>
                      <div className="grid grid-cols-2 gap-2">
                        {memoryPhotos.map((photo) => (
                          <div key={photo.id} className="relative group">
                            <img
                              src={photo.url}
                              alt={photo.caption}
                              className="w-full h-24 object-cover rounded-lg border-2 border-secondary-200 group-hover:border-primary-300 transition-colors duration-200"
                            />
                            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 rounded-lg flex items-center justify-center">
                              <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs font-medium">
                                {photo.caption}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
