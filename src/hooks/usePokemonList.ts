import { useQuery } from '@tanstack/react-query';
import { pokemonApi } from '../services/pokemonApi';
import type { PokemonCardData } from '../types/pokemon';

export const usePokemonList = (limit: number, offset: number) => {
  return useQuery({
    queryKey: ['pokemonList', limit, offset],
    queryFn: async () => {
      const data = await pokemonApi.getPokemonList(limit, offset);

      // Fetch detailed data for each Pokemon to get sprites
      const pokemonWithDetails = await Promise.all(
        data.results.map(async (pokemon) => {
          const id = pokemonApi.extractIdFromUrl(pokemon.url);
          try {
            const details = await pokemonApi.getPokemonById(id);
            return {
              id,
              name: pokemon.name,
              sprite: details.sprites.front_default,
              url: pokemon.url,
            } as PokemonCardData;
          } catch (error) {
            // Fallback if individual Pokemon fetch fails
            return {
              id,
              name: pokemon.name,
              sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
              url: pokemon.url,
            } as PokemonCardData;
          }
        })
      );

      return {
        pokemon: pokemonWithDetails,
        total: data.count,
        next: data.next,
        previous: data.previous,
      };
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
