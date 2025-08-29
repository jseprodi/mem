# Life Memorial - Digital Memorial Website

A beautiful, password-protected digital memorial website that celebrates a person's life through interconnected stories, memories, people, places, photos, and songs. Built with Next.js 14, React 18, and Tailwind CSS.

## ✨ Features

- **Password Protection**: Secure access to preserve privacy and dignity
- **Interconnected Content**: Rich linking between people, places, memories, photos, and songs
- **Modern Design**: Clean, responsive interface with cool color palette
- **Admin Portal**: Complete content management system for adding, editing, and deleting items
- **Multiple Content Types**:
  - **Home**: Overview with statistics and recent content previews
  - **Timeline**: Chronological life events with related content links
  - **People**: Family, friends, and loved ones with their stories
  - **Places**: Homes, workplaces, and destinations that shaped the journey
  - **Memories**: Stories, moments, and experiences that make up a life
  - **Photos**: Visual memories with captions and connections
  - **Songs**: Music that soundtracked a life, with stories and significance
- **Responsive Design**: Works beautifully on desktop, tablet, and mobile
- **Fast Loading**: Built with Next.js for optimal performance

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm

### Installation
1. Clone the repository
2. Run the setup script:
   ```powershell
   .\scripts\Setup-Dev.ps1
   ```
3. Start the development server:
   ```powershell
   .\scripts\Run-Dev.ps1
   ```
4. Open [http://localhost:3000](http://localhost:3000)
5. Use password: `memorial2024`

## 🔐 Admin Portal

The admin portal provides complete content management capabilities:

### **Access**
- **URL**: `/admin` (only visible when logged in as admin)
- **Credentials**: `admin` / `memorial2024`
- **Navigation**: Admin button appears in the main navigation when authenticated

### **Features**
- **Content Management**: Add, edit, delete, and view all content types
- **Dynamic Forms**: Intelligent form generation based on content type
- **Data Validation**: Built-in validation for required fields
- **Real-time Updates**: Changes are immediately reflected in the interface
- **Secure Access**: Separate admin authentication system

### **Content Types Managed**
1. **People**: Family, friends, and relationships
2. **Places**: Homes, workplaces, and destinations
3. **Memories**: Stories and experiences
4. **Photos**: Visual memories with metadata
5. **Songs**: Music with personal significance
6. **Timeline**: Chronological life events

### **Admin Operations**
- **Create**: Add new items with intuitive forms
- **Read**: View detailed information about any item
- **Update**: Edit existing items with validation
- **Delete**: Remove items with confirmation prompts

## 🎵 Songs Feature

The songs page captures the music that was meaningful throughout a person's life:

- **Song Details**: Title, artist, album, year, genre
- **Personal Significance**: Why each song mattered and what it represented
- **External Links**: YouTube and Spotify integration for easy listening
- **Rich Connections**: Links to related memories, people, and places
- **Tags**: Categorization for easy discovery and filtering

### Sample Song Data
The system includes sample songs like:
- "What a Wonderful World" by Louis Armstrong - Sarah's bedtime song for children
- "Bridge Over Troubled Water" by Simon & Garfunkel - Wedding dance song
- "You've Got a Friend" by Carole King - Piano song for family gatherings
- "The Sound of Silence" by Simon & Garfunkel - Comfort during difficult times
- "Here Comes the Sun" by The Beatles - Morning breakfast song

## 🏗️ Architecture

### Frontend
- **Next.js 14**: React framework with App Router
- **React 18**: Modern React with hooks and context
- **Tailwind CSS**: Utility-first CSS framework
- **TypeScript**: Type-safe development
- **Lucide React**: Beautiful vector icons

### Data Structure
- **Person**: Core person with relationships and connections
- **People**: Family, friends, and loved ones
- **Places**: Homes, workplaces, and destinations
- **Memories**: Stories and experiences
- **Photos**: Visual memories with metadata
- **Songs**: Music with personal significance
- **Timeline**: Chronological life events

### Authentication
- **Public Access**: Simple password protection using React Context
- **Admin Access**: Separate admin authentication system
- **Session Management**: Automatic logout on browser close
- **Client-Side**: No server-side authentication (suitable for static hosting)

## 📱 Usage

### Navigation
- **Home**: Overview dashboard with statistics and recent content
- **Timeline**: Chronological view of life events
- **People**: Browse family and friends
- **Places**: Explore significant locations
- **Memories**: Read stories and experiences
- **Photos**: View visual memories
- **Songs**: Discover meaningful music
- **Admin**: Content management portal (when authenticated)

### Content Discovery
- Click on any linked content to explore connections
- Use the navigation to browse different content types
- Each page shows related content from other categories
- Rich linking creates a web of interconnected stories

### Admin Management
- Access the admin portal at `/admin`
- Use admin credentials to log in
- Manage all content types through intuitive interfaces
- Add new items, edit existing ones, or remove outdated content

## 🎨 Customization

### Content
- Edit `lib/sample-data.ts` to add your own content
- Use the admin portal for easy content management
- Replace sample photos in `public/photos/`
- Update the central person's information
- Add your own memories, people, places, and songs

### Styling
- Modify `tailwind.config.js` for color scheme changes
- Update `app/globals.css` for custom component styles
- Adjust the cool color palette to match preferences

### Authentication
- Change the public password in `lib/auth-context.tsx`
- Update admin credentials in `lib/admin-context.tsx`
- Implement more secure authentication if needed

## 🔒 Security

- **Public Access**: Simple but effective password protection
- **Admin Access**: Separate, secure admin authentication
- **Client-Side**: No server-side authentication (suitable for static hosting)
- **Privacy**: Content is only accessible with correct passwords
- **Session Management**: Automatic logout on browser close

## 📁 Project Structure

```
life-memorial/
├── app/                    # Next.js App Router pages
│   ├── page.tsx          # Home page
│   ├── timeline/         # Timeline page
│   ├── people/           # People page
│   ├── places/           # Places page
│   ├── memories/         # Memories page
│   ├── photos/           # Photos page
│   ├── songs/            # Songs page
│   ├── admin/            # Admin portal page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/            # React components
│   ├── Navigation.tsx    # Main navigation
│   ├── LoginForm.tsx     # Password entry form
│   ├── AuthWrapper.tsx   # Authentication wrapper
│   ├── AdminLoginForm.tsx # Admin login form
│   ├── AdminWrapper.tsx  # Admin authentication wrapper
│   ├── AdminPortal.tsx   # Main admin interface
│   ├── AdminContentManager.tsx # Content management
│   └── AdminForm.tsx     # Dynamic admin forms
├── lib/                   # Utilities and data
│   ├── types.ts          # TypeScript interfaces
│   ├── sample-data.ts    # Sample content data
│   ├── auth-context.tsx  # Public authentication context
│   └── admin-context.tsx # Admin authentication context
├── scripts/               # PowerShell automation
│   ├── Setup-Dev.ps1     # Development environment setup
│   └── Run-Dev.ps1       # Development server startup
├── public/                # Static assets
│   └── photos/           # Photo storage
└── package.json           # Dependencies and scripts
```

## 🚀 Deployment

### Static Hosting
1. Build the project: `npm run build`
2. Deploy the `out` directory to any static host
3. Configure environment variables if needed

### Vercel (Recommended)
1. Connect your GitHub repository
2. Vercel will automatically detect Next.js
3. Deploy with zero configuration

### Netlify
1. Build command: `npm run build`
2. Publish directory: `out`
3. Deploy with automatic builds

## 🛠️ Development

### Available Scripts
- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

### Adding New Content Types
1. Define interface in `lib/types.ts`
2. Add sample data in `lib/sample-data.ts`
3. Create page component in `app/`
4. Update navigation and home page
5. Add linking logic to other content types
6. Extend admin forms in `AdminForm.tsx`

### Styling Guidelines
- Use Tailwind CSS utility classes
- Follow the established color scheme
- Maintain consistent spacing and typography
- Ensure responsive design for all screen sizes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide](https://lucide.dev/)
- Fonts from [Google Fonts](https://fonts.google.com/)

---

**Note**: This is a demonstration project. For production use, consider implementing more robust security measures and hosting on a secure platform.


