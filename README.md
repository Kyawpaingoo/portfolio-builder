# Portfolio Builder CMS

A modern, full-stack portfolio builder application that allows developers to create and share their portfolio projects using a block-style text editor with drag-and-drop functionality.

## Features

### Authentication
- **Email Authentication**: Sign in with your email address
- **Google OAuth**: Sign in with your Google account
- Secure session management with NextAuth.js

### Portfolio Management
- Create multiple portfolios
- Toggle between public and private visibility
- Share portfolios with a unique URL
- View live preview of public portfolios

### Project Management
- Create unlimited projects within each portfolio
- Add project details (title, description, GitHub URL, featured image)
- Organize projects with drag-and-drop ordering

### Block-Based Editor
- **Heading Block**: Add formatted headings
- **Text Block**: Add rich text content
- **Image Block**: Insert images via URL
- **Code Block**: Display code snippets with syntax highlighting
- **GitHub Link Block**: Link to GitHub repositories
- **Drag & Drop**: Reorder blocks with intuitive drag-and-drop
- Real-time content updates

### Sharing & Publishing
- Make portfolios public or private
- Share with unique, user-friendly URLs
- Responsive public portfolio view
- SEO-friendly portfolio pages

## Tech Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **DnD Kit**: Drag-and-drop functionality
- **React Icons**: Icon library

### Backend
- **Next.js API Routes**: Serverless API endpoints
- **Prisma**: Modern ORM for database management
- **SQLite**: Database (easily swappable with PostgreSQL/MySQL)

### Authentication
- **NextAuth.js**: Authentication solution
- **Google OAuth**: Social login integration

### File Upload
- **UploadThing**: File upload service (configured, requires API keys)

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio-builder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Copy `.env.example` to `.env` and configure:
   ```bash
   cp .env.example .env
   ```

   Update the following variables in `.env`:
   ```env
   # Database
   DATABASE_URL="file:./dev.db"

   # NextAuth
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-change-this-in-production"

   # Google OAuth (optional - get from Google Cloud Console)
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"

   # UploadThing (optional - get from uploadthing.com)
   UPLOADTHING_SECRET="your-uploadthing-secret"
   UPLOADTHING_APP_ID="your-uploadthing-app-id"
   ```

4. **Generate Prisma Client**
   ```bash
   npx prisma generate
   ```

5. **Run database migrations**
   ```bash
   npx prisma db push
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage Guide

### Creating Your First Portfolio

1. **Sign In**
   - Click "Sign In" on the homepage
   - Use email or Google authentication

2. **Create a Portfolio**
   - Click "Create Portfolio" on the dashboard
   - Enter a portfolio title
   - Your portfolio is created!

3. **Add Projects**
   - Click on your portfolio
   - Click "Add Project"
   - Enter project details

4. **Edit Project Content**
   - Click "Edit" on any project
   - Add content blocks using the block editor
   - Add headings, text, images, code, and GitHub links
   - Drag blocks to reorder them
   - Click "Save Project" when done

5. **Share Your Portfolio**
   - Toggle portfolio to "Public"
   - Click "Share" to copy the link
   - Share your portfolio URL with others!

## Project Structure

```
portfolio-builder/
├── app/
│   ├── api/                    # API routes
│   │   ├── auth/              # NextAuth endpoints
│   │   ├── portfolios/        # Portfolio CRUD
│   │   ├── projects/          # Project CRUD
│   │   ├── blocks/            # Block CRUD
│   │   └── uploadthing/       # File upload
│   ├── auth/                   # Authentication pages
│   ├── dashboard/              # Protected dashboard
│   │   ├── portfolio/[id]/    # Portfolio detail
│   │   └── project/[id]/      # Project editor
│   ├── portfolio/[slug]/       # Public portfolio view
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Landing page
├── components/
│   ├── BlockEditor.tsx        # Block-based editor
│   └── Providers.tsx          # Session provider
├── lib/
│   ├── auth.ts                # Auth configuration
│   ├── prisma.ts              # Prisma client
│   └── uploadthing.ts         # Upload configuration
├── prisma/
│   └── schema.prisma          # Database schema
├── types/
│   └── next-auth.d.ts         # TypeScript definitions
└── .env                       # Environment variables
```

## Database Schema

The application uses the following main models:

- **User**: User accounts and profile information
- **Portfolio**: User portfolios with visibility settings
- **Project**: Individual projects within portfolios
- **Block**: Content blocks within projects
- **Account/Session**: NextAuth.js authentication data

## API Routes

### Portfolios
- `GET /api/portfolios` - List user's portfolios
- `POST /api/portfolios` - Create new portfolio
- `GET /api/portfolios/[id]` - Get portfolio details
- `PATCH /api/portfolios/[id]` - Update portfolio
- `DELETE /api/portfolios/[id]` - Delete portfolio

### Projects
- `POST /api/projects` - Create new project
- `GET /api/projects/[id]` - Get project details
- `PATCH /api/projects/[id]` - Update project
- `DELETE /api/projects/[id]` - Delete project

### Blocks
- `POST /api/blocks` - Create new block
- `PATCH /api/blocks` - Batch update blocks
- `DELETE /api/blocks/[id]` - Delete block

## Customization

### Changing Database
To use PostgreSQL or MySQL instead of SQLite:

1. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"  // or "mysql"
     url      = env("DATABASE_URL")
   }
   ```

2. Update `DATABASE_URL` in `.env`:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/portfolio"
   ```

3. Run migrations:
   ```bash
   npx prisma db push
   ```

### Adding New Block Types
To add new block types, update:
1. `components/BlockEditor.tsx` - Add new block UI
2. `app/portfolio/[slug]/page.tsx` - Add rendering logic

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

### Other Platforms

The app can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- AWS
- Digital Ocean

Make sure to:
- Set all environment variables
- Use a production database (PostgreSQL recommended)
- Generate a secure `NEXTAUTH_SECRET`

## Security Notes

⚠️ **Important for Production**:

1. Generate a secure `NEXTAUTH_SECRET`:
   ```bash
   openssl rand -base64 32
   ```

2. Set up proper Google OAuth credentials:
   - Visit [Google Cloud Console](https://console.cloud.google.com)
   - Create OAuth 2.0 credentials
   - Add authorized redirect URIs

3. Use environment variables for all secrets
4. Enable HTTPS in production
5. Implement proper password hashing if using credentials provider

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues and questions:
- Open an issue on GitHub
- Check existing documentation
- Review the code comments

## Roadmap

Future enhancements:
- [ ] Rich text editor for text blocks
- [ ] Image upload from local files
- [ ] Custom themes and styling
- [ ] Portfolio templates
- [ ] Analytics and view tracking
- [ ] SEO optimization tools
- [ ] Export portfolio to PDF
- [ ] Custom domain support

---

Built with ❤️ using Next.js, Prisma, and NextAuth
