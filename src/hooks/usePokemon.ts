import { useQuery } from '@tanstack/react-query';
import { pokemonApi } from '../services/pokemonApi';

export const usePokemon = (id: string | number) => {
  return useQuery({
    queryKey: ['pokemon', id],
    queryFn: () => pokemonApi.getPokemonById(id),
    staleTime: 10 * 60 * 1000, // 10 minutes
    enabled: !!id,
  });
};
