import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ErrorBoundary from './components/ErrorBoundary';
import Navigation from './components/Navigation';
import PaginationView from './pages/PaginationView';
import LoadMoreView from './pages/LoadMoreView';
import PokemonDetail from './pages/PokemonDetail';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <Router>
          <div className="min-h-screen">
            <Navigation />
            <Routes>
              <Route path="/" element={<PaginationView />} />
              <Route path="/infinite-scroll" element={<LoadMoreView />} />
              <Route path="/pokemon/:id" element={<PokemonDetail />} />
            </Routes>
          </div>
        </Router>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
