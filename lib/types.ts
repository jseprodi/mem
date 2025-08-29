export interface Person {
  id: string;
  name: string;
  relationship: string;
  birthDate?: string;
  deathDate?: string;
  photo?: string;
  description: string;
  memories: string[]; // IDs of memories
  places: string[]; // IDs of places they lived/visited
  createdAt: string;
  updatedAt: string;
}

export interface Place {
  id: string;
  name: string;
  type: 'home' | 'work' | 'school' | 'travel' | 'other';
  address?: string;
  city: string;
  state?: string;
  country: string;
  startDate?: string;
  endDate?: string;
  description: string;
  photo?: string;
  memories: string[]; // IDs of memories
  people: string[]; // IDs of people who lived/visited there
  createdAt: string;
  updatedAt: string;
}

export interface Memory {
  id: string;
  title: string;
  description: string;
  date: string;
  location?: string; // Place ID
  people: string[]; // Person IDs
  photos: string[];
  tags: string[];
  category: 'family' | 'work' | 'travel' | 'milestone' | 'everyday' | 'other';
  createdAt: string;
  updatedAt: string;
}

export interface Photo {
  id: string;
  url: string;
  caption: string;
  date?: string;
  location?: string; // Place ID
  people: string[]; // Person IDs
  memory?: string; // Memory ID
  filename: string;
  fileSize: number;
  mimeType: string;
  createdAt: string;
  updatedAt: string;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  album?: string;
  year?: number;
  genre?: string;
  description: string;
  significance: string; // Why this song was meaningful
  memories: string[]; // IDs of memories where this song was important
  people: string[]; // Person IDs who shared this song
  places: string[]; // Place IDs where this song was meaningful
  tags: string[];
  youtubeUrl?: string; // Optional YouTube link
  spotifyUrl?: string; // Optional Spotify link
  createdAt: string;
  updatedAt: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'birth' | 'death' | 'marriage' | 'graduation' | 'move' | 'job' | 'other';
  relatedMemory?: string; // Memory ID
  relatedPerson?: string; // Person ID
  relatedPlace?: string; // Place ID
  createdAt: string;
  updatedAt: string;
}

export interface MemorialData {
  person: {
    name: string;
    birthDate: string;
    deathDate?: string;
    photo?: string;
    description: string;
  };
  people: Person[];
  places: Place[];
  memories: Memory[];
  photos: Photo[];
  songs: Song[];
  timeline: TimelineEvent[];
}

// Admin types
export interface AdminUser {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  isActive: boolean;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminContextType {
  isAdmin: boolean;
  user?: AdminUser;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  changePassword: (currentPassword: string, newPassword: string) => Promise<boolean>;
  addItem: (contentType: keyof MemorialData, item: any) => void;
  updateItem: (contentType: keyof MemorialData, id: string, updatedItem: any) => void;
  deleteItem: (contentType: keyof MemorialData, id: string) => void;
  getData: () => MemorialData;
}

export interface FormData {
  people: Person[];
  places: Place[];
  memories: Memory[];
  photos: Photo[];
  songs: Song[];
  timeline: TimelineEvent[];
}

export interface AdminAction {
  type: 'ADD' | 'UPDATE' | 'DELETE';
  contentType: 'people' | 'places' | 'memories' | 'photos' | 'songs' | 'timeline';
  item: any;
  id?: string;
}

// Production types
export interface DatabaseConfig {
  url: string;
  type: 'postgresql' | 'mysql' | 'sqlite' | 'mongodb';
  ssl?: boolean;
}

export interface FileUploadConfig {
  maxSize: number; // in bytes
  allowedTypes: string[];
  storage: 'local' | 's3' | 'cloudinary';
  bucket?: string;
  region?: string;
}

export interface SecurityConfig {
  jwtSecret: string;
  bcryptRounds: number;
  sessionTimeout: number; // in minutes
  maxLoginAttempts: number;
  lockoutDuration: number; // in minutes
}
