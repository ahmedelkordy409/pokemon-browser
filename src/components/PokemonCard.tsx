import { Link } from 'react-router-dom';
import type { PokemonCardData } from '../types/pokemon';

interface PokemonCardProps {
  pokemon: PokemonCardData;
}

const PokemonCard = ({ pokemon }: PokemonCardProps) => {
  const capitalizedName = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

  return (
    <Link
      to={`/pokemon/${pokemon.id}`}
      className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
    >
      <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6 flex items-center justify-center h-48">
        <img
          src={pokemon.sprite}
          alt={pokemon.name}
          className="w-32 h-32 object-contain group-hover:scale-110 transition-transform duration-300"
          loading="lazy"
        />
      </div>
      <div className="p-4 text-center">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{capitalizedName}</h3>
        <p className="text-sm text-gray-500">#{String(pokemon.id).padStart(3, '0')}</p>
      </div>
    </Link>
  );
};

export default PokemonCard;
