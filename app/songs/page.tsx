'use client';

import { useAuth } from '@/lib/auth-context';
import { sampleData } from '@/lib/sample-data';
import Navigation from '@/components/Navigation';
import Link from 'next/link';
import { Music, Heart, Users, MapPin, Calendar, ArrowRight, Tag, ExternalLink, Play } from 'lucide-react';

export default function SongsPage() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return null;
  }

  const { songs, memories, people, places } = sampleData;

  const getSongMemories = (song: any) => {
    return memories.filter(memory => song.memories.includes(memory.id));
  };

  const getSongPeople = (song: any) => {
    return people.filter(person => song.people.includes(person.id));
  };

  const getSongPlaces = (song: any) => {
    return places.filter(place => song.places.includes(place.id));
  };

  const getGenreColor = (genre: string) => {
    switch (genre?.toLowerCase()) {
      case 'jazz':
        return 'bg-purple-100 text-purple-800';
      case 'folk rock':
        return 'bg-green-100 text-green-800';
      case 'soft rock':
        return 'bg-blue-100 text-blue-800';
      case 'rock':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-secondary-100 text-secondary-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-blue-50 to-indigo-50">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-secondary-900 mb-2">Songs</h1>
          <p className="text-secondary-600">The music that soundtracked a life, with stories and connections</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {songs.map((song) => {
            const songMemories = getSongMemories(song);
            const songPeople = getSongPeople(song);
            const songPlaces = getSongPlaces(song);
            
            return (
              <div key={song.id} className="card" id={song.id}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-pink-100 rounded-full">
                      <Music className="h-6 w-6 text-pink-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-secondary-900">{song.title}</h2>
                      <p className="text-primary-600 font-medium">{song.artist}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    {song.genre && (
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${getGenreColor(song.genre)}`}>
                        {song.genre}
                      </span>
                    )}
                    {song.year && (
                      <span className="px-3 py-1 bg-secondary-100 text-secondary-700 text-xs font-medium rounded-full">
                        {song.year}
                      </span>
                    )}
                  </div>
                </div>

                {song.album && (
                  <p className="text-sm text-secondary-600 mb-3">
                    Album: {song.album}
                  </p>
                )}

                <p className="text-secondary-700 mb-4">{song.description}</p>

                <div className="mb-4 p-4 bg-pink-50 rounded-lg border-l-4 border-pink-200">
                  <h3 className="text-sm font-medium text-secondary-600 mb-2">Why this song mattered:</h3>
                  <p className="text-secondary-700 text-sm">{song.significance}</p>
                </div>

                {/* Tags */}
                {song.tags.length > 0 && (
                  <div className="mb-6">
                    <div className="flex items-center space-x-2 mb-2">
                      <Tag className="h-4 w-4 text-secondary-500" />
                      <div className="flex flex-wrap gap-2">
                        {song.tags.map((tag, index) => (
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

                {/* External links */}
                <div className="flex space-x-2 mb-6">
                  {song.youtubeUrl && (
                    <a
                      href={song.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      YouTube
                      <ExternalLink className="h-3 w-3 ml-2" />
                    </a>
                  )}
                  {song.spotifyUrl && (
                    <a
                      href={song.spotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Spotify
                      <ExternalLink className="h-3 w-3 ml-2" />
                    </a>
                  )}
                </div>

                {/* Related content */}
                <div className="space-y-4">
                  {/* Memories */}
                  {songMemories.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-secondary-600 mb-2 flex items-center">
                        <Heart className="h-4 w-4 mr-1 text-purple-600" />
                        Memories ({songMemories.length})
                      </h3>
                      <div className="space-y-2">
                        {songMemories.map((memory) => (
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
                      </div>
                    </div>
                  )}

                  {/* People */}
                  {songPeople.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-secondary-600 mb-2 flex items-center">
                        <Users className="h-4 w-4 mr-1 text-blue-600" />
                        People ({songPeople.length})
                      </h3>
                      <div className="space-y-2">
                        {songPeople.map((person) => (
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

                  {/* Places */}
                  {songPlaces.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-secondary-600 mb-2 flex items-center">
                        <MapPin className="h-4 w-4 mr-1 text-green-600" />
                        Places ({songPlaces.length})
                      </h3>
                      <div className="space-y-2">
                        {songPlaces.map((place) => (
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
