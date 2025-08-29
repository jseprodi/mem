'use client';

import { useState, useEffect } from 'react';
import { useAdmin } from '@/lib/admin-context';
import { Save, X } from 'lucide-react';

type ContentType = 'people' | 'places' | 'memories' | 'photos' | 'songs' | 'timeline';

interface AdminFormProps {
  contentType: ContentType;
  item?: any;
  onClose: () => void;
}

export default function AdminForm({ contentType, item, onClose }: AdminFormProps) {
  const { addItem, updateItem, getData } = useAdmin();
  const [formData, setFormData] = useState<any>({});
  const [errors, setErrors] = useState<any>({});

  const data = getData();

  useEffect(() => {
    if (item) {
      setFormData({ ...item });
    } else {
      // Set default values for new items
      setFormData(getDefaultFormData());
    }
  }, [item, contentType]);

  const getDefaultFormData = () => {
    switch (contentType) {
      case 'people':
        return {
          name: '',
          relationship: '',
          birthDate: '',
          deathDate: '',
          photo: '',
          description: '',
          memories: [],
          places: []
        };
      case 'places':
        return {
          name: '',
          type: 'home',
          address: '',
          city: '',
          state: '',
          country: '',
          startDate: '',
          endDate: '',
          description: '',
          photo: '',
          memories: [],
          people: []
        };
      case 'memories':
        return {
          title: '',
          description: '',
          date: '',
          location: '',
          people: [],
          photos: [],
          tags: [],
          category: 'family'
        };
      case 'photos':
        return {
          url: '',
          caption: '',
          date: '',
          location: '',
          people: [],
          memory: ''
        };
      case 'songs':
        return {
          title: '',
          artist: '',
          album: '',
          year: '',
          genre: '',
          description: '',
          significance: '',
          memories: [],
          people: [],
          places: [],
          tags: [],
          youtubeUrl: '',
          spotifyUrl: ''
        };
      case 'timeline':
        return {
          date: '',
          title: '',
          description: '',
          type: 'other',
          relatedMemory: '',
          relatedPerson: '',
          relatedPlace: ''
        };
      default:
        return {};
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error for this field
    if (errors[field]) {
      setErrors((prev: any) => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors: any = {};
    
    switch (contentType) {
      case 'people':
        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.relationship) newErrors.relationship = 'Relationship is required';
        if (!formData.description) newErrors.description = 'Description is required';
        break;
      case 'places':
        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.city) newErrors.city = 'City is required';
        if (!formData.country) newErrors.country = 'Country is required';
        break;
      case 'memories':
        if (!formData.title) newErrors.title = 'Title is required';
        if (!formData.description) newErrors.description = 'Description is required';
        if (!formData.date) newErrors.date = 'Date is required';
        break;
      case 'photos':
        if (!formData.url) newErrors.url = 'Photo URL is required';
        if (!formData.caption) newErrors.caption = 'Caption is required';
        break;
      case 'songs':
        if (!formData.title) newErrors.title = 'Title is required';
        if (!formData.artist) newErrors.artist = 'Artist is required';
        if (!formData.description) newErrors.description = 'Description is required';
        if (!formData.significance) newErrors.significance = 'Significance is required';
        break;
      case 'timeline':
        if (!formData.title) newErrors.title = 'Title is required';
        if (!formData.description) newErrors.description = 'Description is required';
        if (!formData.date) newErrors.date = 'Date is required';
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (item) {
      updateItem(contentType, item.id, formData);
    } else {
      addItem(contentType, formData);
    }
    
    onClose();
  };

  const renderField = (field: string, label: string, type: string = 'text', options?: any) => {
    const value = formData[field] || '';
    const error = errors[field];
    
    return (
      <div className="mb-4">
        <label className="block text-sm font-medium text-secondary-700 mb-2">
          {label}
        </label>
        {type === 'textarea' ? (
          <textarea
            value={value}
            onChange={(e) => handleInputChange(field, e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
              error ? 'border-red-300' : 'border-secondary-300'
            }`}
            rows={4}
          />
        ) : type === 'select' ? (
          <select
            value={value}
            onChange={(e) => handleInputChange(field, e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
              error ? 'border-red-300' : 'border-secondary-300'
            }`}
          >
            {options?.map((option: any) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            type={type}
            value={value}
            onChange={(e) => handleInputChange(field, e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
              error ? 'border-red-300' : 'border-secondary-300'
            }`}
          />
        )}
        {error && (
          <p className="mt-1 text-sm text-red-600">{error}</p>
        )}
      </div>
    );
  };

  const renderFormFields = () => {
    switch (contentType) {
      case 'people':
        return (
          <>
            {renderField('name', 'Name')}
            {renderField('relationship', 'Relationship')}
            {renderField('birthDate', 'Birth Date', 'date')}
            {renderField('deathDate', 'Death Date', 'date')}
            {renderField('photo', 'Photo URL')}
            {renderField('description', 'Description', 'textarea')}
          </>
        );
      case 'places':
        return (
          <>
            {renderField('name', 'Name')}
            {renderField('type', 'Type', 'select', [
              { value: 'home', label: 'Home' },
              { value: 'work', label: 'Work' },
              { value: 'school', label: 'School' },
              { value: 'travel', label: 'Travel' },
              { value: 'other', label: 'Other' }
            ])}
            {renderField('address', 'Address')}
            {renderField('city', 'City')}
            {renderField('state', 'State')}
            {renderField('country', 'Country')}
            {renderField('startDate', 'Start Date', 'date')}
            {renderField('endDate', 'End Date', 'date')}
            {renderField('description', 'Description', 'textarea')}
            {renderField('photo', 'Photo URL')}
          </>
        );
      case 'memories':
        return (
          <>
            {renderField('title', 'Title')}
            {renderField('description', 'Description', 'textarea')}
            {renderField('date', 'Date', 'date')}
            {renderField('category', 'Category', 'select', [
              { value: 'family', label: 'Family' },
              { value: 'work', label: 'Work' },
              { value: 'travel', label: 'Travel' },
              { value: 'milestone', label: 'Milestone' },
              { value: 'everyday', label: 'Everyday' },
              { value: 'other', label: 'Other' }
            ])}
            {renderField('tags', 'Tags (comma-separated)')}
          </>
        );
      case 'photos':
        return (
          <>
            {renderField('url', 'Photo URL')}
            {renderField('caption', 'Caption')}
            {renderField('date', 'Date', 'date')}
          </>
        );
      case 'songs':
        return (
          <>
            {renderField('title', 'Title')}
            {renderField('artist', 'Artist')}
            {renderField('album', 'Album')}
            {renderField('year', 'Year', 'number')}
            {renderField('genre', 'Genre')}
            {renderField('description', 'Description', 'textarea')}
            {renderField('significance', 'Personal Significance', 'textarea')}
            {renderField('youtubeUrl', 'YouTube URL')}
            {renderField('spotifyUrl', 'Spotify URL')}
            {renderField('tags', 'Tags (comma-separated)')}
          </>
        );
      case 'timeline':
        return (
          <>
            {renderField('date', 'Date', 'date')}
            {renderField('title', 'Title')}
            {renderField('description', 'Description', 'textarea')}
            {renderField('type', 'Type', 'select', [
              { value: 'birth', label: 'Birth' },
              { value: 'death', label: 'Death' },
              { value: 'marriage', label: 'Marriage' },
              { value: 'graduation', label: 'Graduation' },
              { value: 'move', label: 'Move' },
              { value: 'job', label: 'Job' },
              { value: 'other', label: 'Other' }
            ])}
          </>
        );
      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {renderFormFields()}
      </div>
      
      <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-secondary-200">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 border border-secondary-300 text-secondary-700 bg-white hover:bg-secondary-50 rounded-md transition-colors duration-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="inline-flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-md transition-colors duration-200"
        >
          <Save className="h-4 w-4 mr-2" />
          {item ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  );
}
