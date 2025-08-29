'use client';

import { useAuth } from '@/lib/auth-context';
import { sampleData } from '@/lib/sample-data';
import Navigation from '@/components/Navigation';
import Link from 'next/link';
import { Calendar, MapPin, Users, Heart, ArrowRight } from 'lucide-react';

export default function TimelinePage() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return null;
  }

  const { timeline, memories, people, places } = sampleData;

  // Sort timeline by date
  const sortedTimeline = [...timeline].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const getRelatedContent = (event: any) => {
    const related = [];
    
    if (event.relatedMemory) {
      const memory = memories.find(m => m.id === event.relatedMemory);
      if (memory) {
        related.push({
          type: 'memory',
          title: memory.title,
          href: `/memories#${memory.id}`,
          icon: Heart,
          color: 'text-purple-600'
        });
      }
    }
    
    if (event.relatedPerson) {
      const person = people.find(p => p.id === event.relatedPerson);
      if (person) {
        related.push({
          type: 'person',
          title: person.name,
          href: `/people#${person.id}`,
          icon: Users,
          color: 'text-blue-600'
        });
      }
    }
    
    if (event.relatedPlace) {
      const place = places.find(p => p.id === event.relatedPlace);
      if (place) {
        related.push({
          type: 'place',
          title: place.name,
          href: `/places#${place.id}`,
          icon: MapPin,
          color: 'text-green-600'
        });
      }
    }
    
    return related;
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'birth':
        return '🎉';
      case 'death':
        return '🕊️';
      case 'marriage':
        return '💒';
      case 'graduation':
        return '🎓';
      case 'move':
        return '🏠';
      case 'job':
        return '💼';
      default:
        return '📅';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-blue-50 to-indigo-50">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-secondary-900 mb-2">Life Timeline</h1>
          <p className="text-secondary-600">A chronological journey through life's milestones and moments</p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-secondary-200"></div>
          
          <div className="space-y-8">
            {sortedTimeline.map((event, index) => {
              const relatedContent = getRelatedContent(event);
              const Icon = Calendar;
              
              return (
                <div key={event.id} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 bg-primary-500 rounded-full border-4 border-white shadow-sm"></div>
                  
                  {/* Content card */}
                  <div className="ml-16">
                    <div className="card">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{getEventIcon(event.type)}</span>
                          <div>
                            <h3 className="text-lg font-semibold text-secondary-900">{event.title}</h3>
                            <p className="text-sm text-secondary-600 flex items-center">
                              <Icon className="h-4 w-4 mr-1" />
                              {new Date(event.date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </p>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-secondary-100 text-secondary-700 text-xs font-medium rounded-full capitalize">
                          {event.type}
                        </span>
                      </div>
                      
                      <p className="text-secondary-700 mb-4">{event.description}</p>
                      
                      {/* Related content links */}
                      {relatedContent.length > 0 && (
                        <div className="border-t border-secondary-200 pt-4">
                          <p className="text-sm font-medium text-secondary-600 mb-2">Related:</p>
                          <div className="flex flex-wrap gap-2">
                            {relatedContent.map((content, idx) => {
                              const ContentIcon = content.icon;
                              return (
                                <Link
                                  key={idx}
                                  href={content.href}
                                  className="inline-flex items-center px-3 py-1 bg-secondary-100 hover:bg-secondary-200 text-secondary-700 text-sm rounded-full transition-colors duration-200"
                                >
                                  <ContentIcon className={`h-3 w-3 mr-1 ${content.color}`} />
                                  {content.title}
                                  <ArrowRight className="h-3 w-3 ml-1" />
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
