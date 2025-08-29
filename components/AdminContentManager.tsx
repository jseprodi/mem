'use client';

import { useState } from 'react';
import { useAdmin } from '@/lib/admin-context';
import { Plus, Edit, Trash2, Eye, X } from 'lucide-react';
import AdminForm from './AdminForm';

type ContentType = 'people' | 'places' | 'memories' | 'photos' | 'songs' | 'timeline';

interface AdminContentManagerProps {
  contentType: ContentType;
}

export default function AdminContentManager({ contentType }: AdminContentManagerProps) {
  const { getData, deleteItem } = useAdmin();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [viewingItem, setViewingItem] = useState<any>(null);

  const data = getData();
  const items = data[contentType] as any[];

  const handleAdd = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  };

  const handleEdit = (item: any) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this item? This action cannot be undone.')) {
      deleteItem(contentType, id);
    }
  };

  const handleView = (item: any) => {
    setViewingItem(item);
  };

  const getContentTypeLabel = (type: ContentType) => {
    const labels = {
      people: 'Person',
      places: 'Place',
      memories: 'Memory',
      photos: 'Photo',
      songs: 'Song',
      timeline: 'Timeline Event'
    };
    return labels[type];
  };

  const getItemDisplayName = (item: any) => {
    switch (contentType) {
      case 'people':
        return item.name;
      case 'places':
        return item.name;
      case 'memories':
        return item.title;
      case 'photos':
        return item.caption;
      case 'songs':
        return `${item.title} - ${item.artist}`;
      case 'timeline':
        return item.title;
      default:
        return item.id;
    }
  };

  const getItemDescription = (item: any) => {
    switch (contentType) {
      case 'people':
        return item.relationship;
      case 'places':
        return `${item.city}, ${item.state || item.country}`;
      case 'memories':
        return item.description.substring(0, 100) + (item.description.length > 100 ? '...' : '');
      case 'photos':
        return item.date || 'No date';
      case 'songs':
        return item.album || item.genre || 'No album/genre';
      case 'timeline':
        return item.date;
      default:
        return '';
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-secondary-900">
            Manage {getContentTypeLabel(contentType)}s
          </h2>
          <p className="text-secondary-600">
            {items.length} {contentType} found
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="inline-flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add {getContentTypeLabel(contentType)}
        </button>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                  {getItemDisplayName(item)}
                </h3>
                <p className="text-sm text-secondary-600">
                  {getItemDescription(item)}
                </p>
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => handleView(item)}
                className="inline-flex items-center px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-medium rounded-md transition-colors duration-200"
              >
                <Eye className="h-4 w-4 mr-1" />
                View
              </button>
              <button
                onClick={() => handleEdit(item)}
                className="inline-flex items-center px-3 py-2 bg-green-50 hover:bg-green-100 text-green-700 text-sm font-medium rounded-md transition-colors duration-200"
              >
                <Edit className="h-4 w-4 mr-1" />
                Edit
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="inline-flex items-center px-3 py-2 bg-red-50 hover:bg-red-100 text-red-700 text-sm font-medium rounded-md transition-colors duration-200"
              >
                <Trash2 className="h-4 w-4 mr-1" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b border-secondary-200">
              <h3 className="text-lg font-semibold text-secondary-900">
                {editingItem ? 'Edit' : 'Add'} {getContentTypeLabel(contentType)}
              </h3>
              <button
                onClick={() => setIsFormOpen(false)}
                className="text-secondary-400 hover:text-secondary-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <AdminForm
              contentType={contentType}
              item={editingItem}
              onClose={() => setIsFormOpen(false)}
            />
          </div>
        </div>
      )}

      {/* View Item Modal */}
      {viewingItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b border-secondary-200">
              <h3 className="text-lg font-semibold text-secondary-900">
                View {getContentTypeLabel(contentType)}
              </h3>
              <button
                onClick={() => setViewingItem(null)}
                className="text-secondary-400 hover:text-secondary-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-6">
              <pre className="bg-secondary-50 p-4 rounded-lg overflow-auto text-sm">
                {JSON.stringify(viewingItem, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
