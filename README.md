# 🎮 Pokémon Browser

A responsive Pokémon browser built with React + TypeScript, featuring two distinct list views and detailed Pokémon information pages.

## ✨ Features

- **Two List View Modes:**
  - 📄 Pagination View - Navigate through Pokémon with page controls
  - ∞ Infinite Scroll View - Load more Pokémon with a "Load More" button

- **Pokemon Detail Pages:**
  - View detailed information including sprites, height, weight, and types
  - Beautiful gradient backgrounds and responsive design

- **Modern Tech Stack:**
  - ⚛️ React 18 with TypeScript
  - 🎨 Tailwind CSS for styling
  - 🔄 React Query for data fetching and caching
  - 🛣️ React Router for navigation
  - 🛡️ Error Boundaries for graceful error handling

- **User Experience:**
  - Loading skeletons during data fetch
  - Error states with retry functionality
  - Fully responsive across desktop, tablet, and mobile
  - Smooth animations and transitions

## 🚀 Tech Stack

- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **PokéAPI** - Pokémon data source
- **Vite** - Build tool

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🏗️ Project Structure

```
src/
├── components/          # Reusable components
│   ├── ErrorBoundary.tsx
│   ├── ErrorMessage.tsx
│   ├── Navigation.tsx
│   ├── PokemonCard.tsx
│   └── PokemonCardSkeleton.tsx
├── hooks/              # Custom React hooks
│   ├── usePokemon.ts
│   └── usePokemonList.ts
├── pages/              # Page components
│   ├── LoadMoreView.tsx
│   ├── PaginationView.tsx
│   └── PokemonDetail.tsx
├── services/           # API services
│   └── pokemonApi.ts
├── types/              # TypeScript types
│   └── pokemon.ts
├── App.tsx             # Main app component
└── main.tsx            # App entry point
```

## 🎯 Features Implemented

- ✅ Pagination view with page number controls
- ✅ Load more view with infinite scroll capability
- ✅ Dedicated detail pages for each Pokémon
- ✅ Loading states with skeleton screens
- ✅ Error handling with retry functionality
- ✅ Error Boundaries for runtime error handling
- ✅ React Query for data fetching and caching
- ✅ Fully responsive design
- ✅ TypeScript for type safety
- ✅ Clean, modular, and testable code structure

## 🌐 API

This project uses the [PokéAPI](https://pokeapi.co/) to fetch Pokémon data.

## 📱 Responsive Design

The application is fully responsive and works seamlessly across:
- 💻 Desktop (1024px+)
- 📱 Tablet (768px - 1023px)
- 📱 Mobile (< 768px)

## 🎨 Design Highlights

- Gradient backgrounds for visual appeal
- Card-based layout for Pokémon display
- Hover effects and smooth transitions
- Type-based color coding for Pokémon types
- Clean and modern UI following the reference designs

## 🤝 Contributing

This project was created as a frontend interview assessment.

## 📄 License

MIT

---

🤖 Built with [Claude Code](https://claude.com/claude-code)
