'use client';

import { useAuth } from '@/lib/auth-context';
import { sampleData } from '@/lib/sample-data';
import Navigation from '@/components/Navigation';
import Link from 'next/link';
import { Users, Heart, MapPin, Calendar, ArrowRight, Music } from 'lucide-react';

export default function PeoplePage() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return null;
  }

  const { people, memories, places, songs } = sampleData;

  const getPersonMemories = (personId: string) => {
    return memories.filter(memory => memory.people.includes(personId));
  };

  const getPersonPlaces = (personId: string) => {
    return places.filter(place => place.people.includes(personId));
  };

  const getPersonSongs = (personId: string) => {
    return songs.filter(song => song.people.includes(personId));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getAge = (birthDate: string, deathDate?: string) => {
    const birth = new Date(birthDate);
    const end = deathDate ? new Date(deathDate) : new Date();
    const age = end.getFullYear() - birth.getFullYear();
    const monthDiff = end.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && end.getDate() < birth.getDate())) {
      return age - 1;
    }
    return age;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-blue-50 to-indigo-50">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-secondary-900 mb-2">People</h1>
          <p className="text-secondary-600">The family, friends, and loved ones who shaped this life</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {people.map((person) => {
            const personMemories = getPersonMemories(person.id);
            const personPlaces = getPersonPlaces(person.id);
            const personSongs = getPersonSongs(person.id);
            const age = person.birthDate ? getAge(person.birthDate, person.deathDate) : null;
            
            return (
              <div key={person.id} className="card" id={person.id}>
                <div className="flex items-start space-x-4 mb-6">
                  <div className="flex-shrink-0">
                    {person.photo ? (
                      <img 
                        src={person.photo} 
                        alt={person.name}
                        className="h-20 w-20 rounded-full object-cover border-4 border-secondary-100"
                      />
                    ) : (
                      <div className="h-20 w-20 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center border-4 border-secondary-100">
                        <span className="text-2xl font-bold text-blue-600">
                          {person.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-secondary-900 mb-1">{person.name}</h2>
                    <p className="text-primary-600 font-medium mb-2">{person.relationship}</p>
                    
                    <div className="flex items-center space-x-4 text-sm text-secondary-600">
                      {person.birthDate && (
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {formatDate(person.birthDate)}
                        </div>
                      )}
                      {age && (
                        <span className="px-2 py-1 bg-secondary-100 rounded-full">
                          {age} years
                        </span>
                      )}
                      {person.deathDate && (
                        <div className="flex items-center text-red-600">
                          <span className="mr-1">🕊️</span>
                          {formatDate(person.deathDate)}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <p className="text-secondary-700 mb-6">{person.description}</p>

                {/* Related content */}
                <div className="space-y-4">
                  {/* Memories */}
                  {personMemories.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-secondary-600 mb-2 flex items-center">
                        <Heart className="h-4 w-4 mr-1 text-purple-600" />
                        Memories ({personMemories.length})
                      </h3>
                      <div className="space-y-2">
                        {personMemories.slice(0, 3).map((memory) => (
                          <Link
                            key={memory.id}
                            href={`/memories#${memory.id}`}
                            className="block p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors duration-200"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium text-secondary-900">{memory.title}</p>
                                <p className="text-sm text-secondary-600">{memory.date}</p>
                              </div>
                              <ArrowRight className="h-4 w-4 text-purple-600" />
                            </div>
                          </Link>
                        ))}
                        {personMemories.length > 3 && (
                          <Link
                            href={`/memories?person=${person.id}`}
                            className="block text-center text-sm text-purple-600 hover:text-purple-700 font-medium py-2"
                          >
                            View all {personMemories.length} memories
                          </Link>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Places */}
                  {personPlaces.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-secondary-600 mb-2 flex items-center">
                        <MapPin className="h-4 w-4 mr-1 text-green-600" />
                        Places ({personPlaces.length})
                      </h3>
                      <div className="space-y-2">
                        {personPlaces.slice(0, 3).map((place) => (
                          <Link
                            key={place.id}
                            href={`/places#${place.id}`}
                            className="block p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium text-secondary-900">{place.name}</p>
                                <p className="text-sm text-secondary-600">{place.city}, {place.state || place.country}</p>
                              </div>
                              <ArrowRight className="h-4 w-4 text-green-600" />
                            </div>
                          </Link>
                        ))}
                        {personPlaces.length > 3 && (
                          <Link
                            href={`/places?person=${person.id}`}
                            className="block text-center text-sm text-green-600 hover:text-green-700 font-medium py-2"
                          >
                            View all {personPlaces.length} places
                          </Link>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Songs */}
                  {personSongs.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-secondary-600 mb-2 flex items-center">
                        <Music className="h-4 w-4 mr-1 text-pink-600" />
                        Songs ({personSongs.length})
                      </h3>
                      <div className="space-y-2">
                        {personSongs.slice(0, 3).map((song) => (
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
                        {personSongs.length > 3 && (
                          <Link
                            href={`/songs?person=${person.id}`}
                            className="block text-center text-sm text-pink-600 hover:text-pink-700 font-medium py-2"
                          >
                            View all {personSongs.length} songs
                          </Link>
                        )}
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
