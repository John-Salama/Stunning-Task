# Stunning - Prompt Enhancer Frontend

A stunning, modern hero section for a landing page that helps users turn a rough website idea into a better, clearer prompt they can use to build a website.

## Features

- **AI-Powered Prompt Enhancement**: Transform rough ideas into detailed, actionable prompts
- **Dark/Light Mode**: Toggle between themes with smooth transitions
- **Single Page, No Scroll**: Clean, focused user experience
- **Stunning Design**: Beautiful gradients, animations, and glass morphism effects
- **Real-time Feedback**: Loading states, error handling, and copy-to-clipboard
- **Responsive Design**: Works on all screen sizes

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first styling
- **Lucide React** - Beautiful icons
- **Framer Motion** - Animations (optional, installed)

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles and animations
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main page component
├── components/
│   ├── Hero/
│   │   ├── Header.tsx       # Logo and theme toggle
│   │   ├── HeroSection.tsx  # Main hero container
│   │   ├── PromptInput.tsx  # Text input and submit
│   │   ├── ResultDisplay.tsx # Enhanced prompt result
│   │   └── index.ts
│   ├── ui/
│   │   ├── Button.tsx       # Reusable button
│   │   ├── TextArea.tsx     # Styled textarea
│   │   ├── ThemeToggle.tsx  # Dark/light toggle
│   │   ├── LoadingSpinner.tsx
│   │   └── index.ts
│   └── index.ts
├── hooks/
│   ├── useTheme.ts          # Theme management
│   ├── usePromptEnhancer.ts # API integration
│   └── index.ts
└── types/
    └── index.ts             # TypeScript types
```

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Create environment file (optional):**

   ```bash
   # .env.local
   NEXT_PUBLIC_API_URL=http://localhost:9000/api/v1
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   ```

4. **Open in browser:**

   Visit [http://localhost:3000](http://localhost:3000)

## Environment Variables

| Variable              | Description     | Default                        |
| --------------------- | --------------- | ------------------------------ |
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:9000/api/v1` |

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Design Decisions

1. **Single Page Focus**: No scroll, centered content keeps users focused on the core task
2. **Theme Toggle**: Dark mode by default with localStorage persistence
3. **Gradient Accents**: Violet-to-indigo gradients for a modern, premium feel
4. **Glass Morphism**: Subtle blur effects for depth and visual interest
5. **Animated Feedback**: Smooth transitions for loading, errors, and results
6. **Professional File Structure**: Separation of concerns with types, hooks, and components

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect to Vercel
3. Set environment variables
4. Deploy

The `vercel.json` file is already configured for optimal deployment.

---

Built with ✨ for Stunning
