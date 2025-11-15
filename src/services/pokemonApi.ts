import type { PokemonListResponse, Pokemon } from '../types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

export const pokemonApi = {
  /**
   * Fetch a paginated list of Pokémon
   * @param limit - Number of Pokémon to fetch
   * @param offset - Starting position
   */
  async getPokemonList(limit: number = 20, offset: number = 0): Promise<PokemonListResponse> {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);

    if (!response.ok) {
      throw new Error('Failed to fetch Pokémon list');
    }

    return response.json();
  },

  /**
   * Fetch detailed information about a specific Pokémon
   * @param id - Pokémon ID or name
   */
  async getPokemonById(id: string | number): Promise<Pokemon> {
    const response = await fetch(`${BASE_URL}/pokemon/${id}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch Pokémon: ${id}`);
    }

    return response.json();
  },

  /**
   * Extract Pokémon ID from URL
   * @param url - Pokémon URL from list response
   */
  extractIdFromUrl(url: string): number {
    const matches = url.match(/\/pokemon\/(\d+)\//);
    return matches ? parseInt(matches[1], 10) : 0;
  },
};
