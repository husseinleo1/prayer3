# Prayer Time App

A Next.js application for tracking Islamic prayer times, featuring a prayer tracker, calendar view, supplications, tasbih counter, and user profiles with customizable themes. The app supports both English and Arabic languages and includes features like achievement tracking and Islamic decorative elements.

## Features

- Prayer tracking with progress indicators
- Calendar view for historical prayer tracking
- Supplications (dua) reference
- Tasbih counter for dhikr
- User profiles with theme customization
- Multilingual support (English/Arabic)
- Achievement tracking
- Islamic decorative elements

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: TailwindCSS, CSS Variables for theming
- **State Management**: React Hooks with localStorage persistence
- **UI Components**: Radix UI primitives
- **Deployment**: Netlify

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/prayer-time-app.git
cd prayer-time-app
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application

## Building for Production

```bash
npm run build
```

## Deployment

This project is configured for deployment on Netlify:

1. Push your code to a GitHub repository
2. Connect your repository to Netlify
3. Configure the build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
4. Deploy!

## Project Structure

- **app/**: Next.js app directory with pages and API routes
- **components/**: React components including UI elements and page components
- **hooks/**: Custom React hooks
- **lib/**: Utility functions, types, and API client
- **public/**: Static assets like images
- **styles/**: Global CSS styles

## License

This project is licensed under the MIT License - see the LICENSE file for details.