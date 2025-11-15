import { useState, useEffect } from 'react';
import { usePokemonList } from '../hooks/usePokemonList';
import PokemonCard from '../components/PokemonCard';
import PokemonCardSkeleton from '../components/PokemonCardSkeleton';
import ErrorMessage from '../components/ErrorMessage';
import type { PokemonCardData } from '../types/pokemon';

const ITEMS_PER_BATCH = 20;

const LoadMoreView = () => {
  const [allPokemon, setAllPokemon] = useState<PokemonCardData[]>([]);
  const [offset, setOffset] = useState(0);

  const { data, isLoading, error, refetch } = usePokemonList(ITEMS_PER_BATCH, offset);

  useEffect(() => {
    if (data?.pokemon) {
      setAllPokemon((prev) => {
        // Avoid duplicates by filtering out Pokemon that already exist
        const existingIds = new Set(prev.map((p) => p.id));
        const newPokemon = data.pokemon.filter((p) => !existingIds.has(p.id));
        return [...prev, ...newPokemon];
      });
    }
  }, [data]);

  const handleLoadMore = () => {
    setOffset((prev) => prev + ITEMS_PER_BATCH);
  };

  const hasMore = data ? offset + ITEMS_PER_BATCH < data.total : false;

  if (error && allPokemon.length === 0) {
    return <ErrorMessage message="Failed to load Pokémon" onRetry={() => refetch()} />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
          Pokédex
        </h1>
        <p className="text-gray-600">Discover and explore Pokémon with infinite scroll</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
        {allPokemon.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}

        {isLoading &&
          Array.from({ length: ITEMS_PER_BATCH }).map((_, index) => (
            <PokemonCardSkeleton key={`skeleton-${index}`} />
          ))}
      </div>

      <div className="flex flex-col items-center gap-4">
        {data && (
          <div className="text-sm text-gray-600">
            Showing {allPokemon.length} of {data.total} Pokémon
          </div>
        )}

        {hasMore && !isLoading && (
          <button
            onClick={handleLoadMore}
            className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:from-purple-600 hover:to-pink-600 hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1"
          >
            Loading more Pokémon...
          </button>
        )}

        {!hasMore && allPokemon.length > 0 && (
          <div className="text-gray-500 py-4">
            You've seen all Pokémon! 🎉
          </div>
        )}
      </div>
    </div>
  );
};

export default LoadMoreView;
