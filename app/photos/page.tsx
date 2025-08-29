'use client';

import { useAuth } from '@/lib/auth-context';
import { sampleData } from '@/lib/sample-data';
import Navigation from '@/components/Navigation';
import Link from 'next/link';
import { Camera, Heart, Users, MapPin, Calendar, ArrowRight } from 'lucide-react';

export default function PhotosPage() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return null;
  }

  const { photos, memories, people, places } = sampleData;

  const getPhotoMemory = (photo: any) => {
    if (!photo.memory) return null;
    return memories.find(memory => memory.id === photo.memory);
  };

  const getPhotoPeople = (photo: any) => {
    return people.filter(person => photo.people.includes(person.id));
  };

  const getPhotoPlace = (photo: any) => {
    if (!photo.location) return null;
    return places.find(place => place.id === photo.location);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-blue-50 to-indigo-50">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-secondary-900 mb-2">Photos</h1>
          <p className="text-secondary-600">Visual memories and moments captured through the years</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {photos.map((photo) => {
            const photoMemory = getPhotoMemory(photo);
            const photoPeople = getPhotoPeople(photo);
            const photoPlace = getPhotoPlace(photo);
            
            return (
              <div key={photo.id} className="card" id={photo.id}>
                {/* Photo */}
                <div className="mb-4">
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    className="w-full h-48 object-cover rounded-lg border-2 border-secondary-200 hover:border-primary-300 transition-colors duration-200"
                  />
                </div>

                {/* Photo details */}
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-secondary-900 mb-2">{photo.caption}</h3>
                  
                  {photo.date && (
                    <p className="text-sm text-secondary-600 flex items-center mb-2">
                      <Calendar className="h-4 w-4 mr-1" />
                      {formatDate(photo.date)}
                    </p>
                  )}
                </div>

                {/* Related content */}
                <div className="space-y-4">
                  {/* Memory */}
                  {photoMemory && (
                    <div>
                      <h4 className="text-sm font-medium text-secondary-600 mb-2 flex items-center">
                        <Heart className="h-4 w-4 mr-1 text-purple-600" />
                        Memory
                      </h4>
                      <Link
                        href={`/memories#${photoMemory.id}`}
                        className="block p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors duration-200"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-secondary-900">{photoMemory.title}</p>
                            <p className="text-sm text-secondary-600">{photoMemory.date}</p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-purple-600" />
                        </div>
                      </Link>
                    </div>
                  )}

                  {/* People */}
                  {photoPeople.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium text-secondary-600 mb-2 flex items-center">
                        <Users className="h-4 w-4 mr-1 text-blue-600" />
                        People ({photoPeople.length})
                      </h4>
                      <div className="space-y-2">
                        {photoPeople.slice(0, 2).map((person) => (
                          <Link
                            key={person.id}
                            href={`/people#${person.id}`}
                            className="block p-2 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors duration-200"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium text-secondary-900 text-sm">{person.name}</p>
                                <p className="text-xs text-secondary-600">{person.relationship}</p>
                              </div>
                              <ArrowRight className="h-3 w-3 text-blue-600" />
                            </div>
                          </Link>
                        ))}
                        {photoPeople.length > 2 && (
                          <p className="text-xs text-secondary-500 text-center">
                            +{photoPeople.length - 2} more people
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Place */}
                  {photoPlace && (
                    <div>
                      <h4 className="text-sm font-medium text-secondary-600 mb-2 flex items-center">
                        <MapPin className="h-4 w-4 mr-1 text-green-600" />
                        Location
                      </h4>
                      <Link
                        href={`/places#${photoPlace.id}`}
                        className="block p-2 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-secondary-900 text-sm">{photoPlace.name}</p>
                            <p className="text-xs text-secondary-600">{photoPlace.city}, {photoPlace.state || photoPlace.country}</p>
                          </div>
                          <ArrowRight className="h-3 w-3 text-green-600" />
                        </div>
                      </Link>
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
