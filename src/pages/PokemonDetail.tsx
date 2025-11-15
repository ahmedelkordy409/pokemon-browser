import { useParams, Link } from 'react-router-dom';
import { usePokemon } from '../hooks/usePokemon';
import ErrorMessage from '../components/ErrorMessage';

const PokemonDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { data: pokemon, isLoading, error, refetch } = usePokemon(id!);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500"></div>
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message="Failed to load Pokémon details" onRetry={() => refetch()} />;
  }

  if (!pokemon) {
    return <ErrorMessage message="Pokémon not found" />;
  }

  const capitalizedName = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
  const sprite = pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default;

  const typeColors: Record<string, string> = {
    normal: 'bg-gray-400',
    fire: 'bg-red-500',
    water: 'bg-blue-500',
    electric: 'bg-yellow-400',
    grass: 'bg-green-500',
    ice: 'bg-blue-200',
    fighting: 'bg-red-700',
    poison: 'bg-purple-500',
    ground: 'bg-yellow-600',
    flying: 'bg-indigo-400',
    psychic: 'bg-pink-500',
    bug: 'bg-green-400',
    rock: 'bg-yellow-700',
    ghost: 'bg-purple-700',
    dragon: 'bg-indigo-700',
    dark: 'bg-gray-800',
    steel: 'bg-gray-500',
    fairy: 'bg-pink-300',
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        <Link
          to="/"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          ← Back to List
        </Link>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-8 text-center">
            <h1 className="text-4xl font-bold text-white mb-2">{capitalizedName}</h1>
            <p className="text-white text-lg">#{String(pokemon.id).padStart(3, '0')}</p>
          </div>

          <div className="p-8">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-1/2 flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-xl p-8">
                <img
                  src={sprite}
                  alt={pokemon.name}
                  className="w-64 h-64 object-contain"
                />
              </div>

              <div className="md:w-1/2 space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Base Stats</h2>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-gray-600 w-16">Height:</span>
                      <span className="font-semibold">{pokemon.height / 10} m</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-gray-600 w-16">Weight:</span>
                      <span className="font-semibold">{pokemon.weight / 10} kg</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Types</h3>
                  <div className="flex gap-2 flex-wrap">
                    {pokemon.types.map((type) => (
                      <span
                        key={type.slot}
                        className={`${
                          typeColors[type.type.name] || 'bg-gray-400'
                        } text-white px-4 py-2 rounded-lg font-semibold capitalize shadow-md`}
                      >
                        {type.type.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonDetail;
