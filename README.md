# PushpKala - The Artistic Universe of Pushpa

A modern, responsive portfolio website for artist Pushpa, featuring artwork gallery, commission requests, and admin management.

## Features

- 🎨 **Artwork Gallery** - Filterable gallery with categories and pagination
- 🖼️ **Individual Artwork Pages** - Detailed view with zoom functionality
- 📝 **Commission Requests** - Custom artwork commission system
- 👩‍💼 **Admin Panel** - Secure admin interface for content management
- 📱 **Responsive Design** - Mobile-first responsive design
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 📊 **Analytics** - Built-in analytics tracking
- 🔍 **SEO Optimized** - Complete SEO setup with meta tags and sitemap

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **Analytics**: Vercel Analytics
- **Deployment**: Vercel

## Getting Started

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/yourusername/pushpkala-portfolio.git
   cd pushpkala-portfolio
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`
   Fill in your environment variables in `.env.local`

4. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

5. **Open [http://localhost:3000](http://localhost:3000)**

## Deployment

### Deploy to Vercel

1. **Connect to Vercel**
   - Push your code to GitHub
   - Connect your repository to Vercel
   - Set environment variables in Vercel dashboard

2. **Configure Domain**
   - Add `pushpkala.art` as custom domain in Vercel
   - Update DNS records to point to Vercel

3. **Environment Variables**
   Set these in your Vercel dashboard:
   - `NEXTAUTH_SECRET`
   - `DATABASE_URL` (if using database)
   - `RESEND_API_KEY` (for email)
   - Other variables from `.env.example`

## Admin Access

- **URL**: `/admin/login`
- **Default Credentials**:
  - Email: `pushpa@pushpkala.art`
  - Password: `admin123`

⚠️ **Important**: Change the default admin credentials before deploying to production!

## Project Structure

\`\`\`
├── app/
│   ├── (routes)/           # App routes
│   ├── api/               # API routes
│   ├── admin/             # Admin pages
│   └── globals.css        # Global styles
├── components/            # React components
├── lib/                   # Utility functions
├── public/               # Static assets
└── types/                # TypeScript types
\`\`\`

## API Endpoints

- `GET /api/artworks` - Get artworks with filtering and pagination
- `POST /api/artworks` - Create new artwork (admin only)
- `PUT /api/artworks/[id]` - Update artwork (admin only)
- `DELETE /api/artworks/[id]` - Delete artwork (admin only)
- `POST /api/contact` - Submit contact form
- `POST /api/commissions` - Submit commission request
- `GET /api/commissions` - Get commission requests (admin only)
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout
- `GET /api/analytics` - Get analytics data (admin only)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, email pushpa@pushpkala.art or create an issue in this repository.
# pushpkala
