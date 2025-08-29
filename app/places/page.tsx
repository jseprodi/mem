'use client';

import { useAuth } from '@/lib/auth-context';
import { sampleData } from '@/lib/sample-data';
import Navigation from '@/components/Navigation';
import Link from 'next/link';
import { MapPin, Heart, Users, Calendar, ArrowRight, Home, Building, GraduationCap, Plane, Map, Music } from 'lucide-react';

export default function PlacesPage() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return null;
  }

  const { places, memories, people, songs } = sampleData;

  const getPlaceMemories = (placeId: string) => {
    return memories.filter(memory => memory.location === placeId);
  };

  const getPlacePeople = (placeId: string) => {
    return people.filter(person => person.places.includes(placeId));
  };

  const getPlaceSongs = (placeId: string) => {
    return songs.filter(song => song.places.includes(placeId));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long'
    });
  };

  const getPlaceIcon = (type: string) => {
    switch (type) {
      case 'home':
        return <Home className="h-5 w-5 text-blue-600" />;
      case 'work':
        return <Building className="h-5 w-5 text-green-600" />;
      case 'school':
        return <GraduationCap className="h-5 w-5 text-purple-600" />;
      case 'travel':
        return <Plane className="h-5 w-5 text-orange-600" />;
      default:
        return <Map className="h-5 w-5 text-secondary-600" />;
    }
  };

  const getPlaceTypeLabel = (type: string) => {
    switch (type) {
      case 'home':
        return 'Home';
      case 'work':
        return 'Work';
      case 'school':
        return 'School';
      case 'travel':
        return 'Travel';
      default:
        return 'Other';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-blue-50 to-indigo-50">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-secondary-900 mb-2">Places</h1>
          <p className="text-secondary-600">The homes, workplaces, and destinations that shaped this journey</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {places.map((place) => {
            const placeMemories = getPlaceMemories(place.id);
            const placePeople = getPlacePeople(place.id);
            const placeSongs = getPlaceSongs(place.id);
            
            return (
              <div key={place.id} className="card" id={place.id}>
                <div className="flex items-start space-x-4 mb-6">
                  <div className="flex-shrink-0">
                    {place.photo ? (
                      <img 
                        src={place.photo} 
                        alt={place.name}
                        className="h-20 w-20 rounded-lg object-cover border-4 border-secondary-100"
                      />
                    ) : (
                      <div className="h-20 w-20 rounded-lg bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center border-4 border-secondary-100">
                        {getPlaceIcon(place.type)}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      {getPlaceIcon(place.type)}
                      <span className="px-2 py-1 bg-secondary-100 text-secondary-700 text-xs font-medium rounded-full">
                        {getPlaceTypeLabel(place.type)}
                      </span>
                    </div>
                    
                    <h2 className="text-xl font-semibold text-secondary-900 mb-1">{place.name}</h2>
                    
                    <div className="space-y-1 text-sm text-secondary-600">
                      {place.address && (
                        <p className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {place.address}
                        </p>
                      )}
                      <p>{place.city}{place.state && `, ${place.state}`}, {place.country}</p>
                      
                      {place.startDate && (
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>
                            {formatDate(place.startDate)}
                            {place.endDate && ` - ${formatDate(place.endDate)}`}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <p className="text-secondary-700 mb-6">{place.description}</p>

                {/* Related content */}
                <div className="space-y-4">
                  {/* Memories */}
                  {placeMemories.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-secondary-600 mb-2 flex items-center">
                        <Heart className="h-4 w-4 mr-1 text-purple-600" />
                        Memories ({placeMemories.length})
                      </h3>
                      <div className="space-y-2">
                        {placeMemories.slice(0, 3).map((memory) => (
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
                        {placeMemories.length > 3 && (
                          <Link
                            href={`/memories?place=${place.id}`}
                            className="block text-center text-sm text-purple-600 hover:text-purple-700 font-medium py-2"
                          >
                            View all {placeMemories.length} memories
                          </Link>
                        )}
                      </div>
                    </div>
                  )}

                  {/* People */}
                  {placePeople.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-secondary-600 mb-2 flex items-center">
                        <Users className="h-4 w-4 mr-1 text-blue-600" />
                        People ({placePeople.length})
                      </h3>
                      <div className="space-y-2">
                        {placePeople.slice(0, 3).map((person) => (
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
                        {placePeople.length > 3 && (
                          <Link
                            href={`/people?place=${place.id}`}
                            className="block text-center text-sm text-blue-600 hover:text-blue-700 font-medium py-2"
                          >
                            View all {placePeople.length} people
                          </Link>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Songs */}
                  {placeSongs.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-secondary-600 mb-2 flex items-center">
                        <Music className="h-4 w-4 mr-1 text-pink-600" />
                        Songs ({placeSongs.length})
                      </h3>
                      <div className="space-y-2">
                        {placeSongs.slice(0, 3).map((song) => (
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
                        {placeSongs.length > 3 && (
                          <Link
                            href={`/songs?place=${place.id}`}
                            className="block text-center text-sm text-pink-600 hover:text-pink-700 font-medium py-2"
                          >
                            View all {placeSongs.length} songs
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
