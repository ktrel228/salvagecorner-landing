# Salvage Corner Website

Professional website for Salvage Corner - Premier Online Salvage Car Auctions

## Business Information

**Corporate Office:**
```
Salvage Corner
500 W 5th St
Ste 800 PMB1114
Winston-Salem, NC 27101
United States
```

## Features

- Professional landing page showcasing salvage car auction services
- Featured inventory with mock data
- Business address prominently displayed in footer and contact section
- Responsive design for all devices
- Modern UI with animations and professional styling

## Technology Stack

- Next.js 15.5.3
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion for animations
- Lucide React for icons

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Deployment on Railway

### Quick Deploy
1. Push code to GitHub repository
2. Connect Railway to your GitHub repository
3. Railway will automatically detect the Next.js project
4. Deploy!

### Manual Deploy via Railway CLI
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Initialize new project
railway init

# Deploy
railway up
```

## Environment Variables

No environment variables are required for the basic website functionality.

## Project Structure

```
salvagecorner-web/
├── app/
│   ├── layout.tsx    # Root layout with metadata
│   ├── page.tsx      # Main homepage component
│   └── globals.css   # Global styles
├── public/           # Static assets
├── package.json      # Dependencies and scripts
└── railway.json      # Railway deployment config
```

## License

© 2025 Salvage Corner. All rights reserved.
