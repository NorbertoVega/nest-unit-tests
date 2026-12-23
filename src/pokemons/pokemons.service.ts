import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePokemonDto } from './dto/create-pokemon.dto.js';
import { UpdatePokemonDto } from './dto/update-pokemon.dto.js';
import { PaginationDto } from '../shared/dtos/pagination.dto.js';
import { PokeapiResponse } from './interfaces/pokeapi.response.js';
import { Pokemon } from './entities/pokemon.entity.js';
import { PokemonapiPokemonResponse } from './interfaces/pokeapi-pokemon.response.js';

@Injectable()
export class PokemonsService {

  paginatedPokemonsCache = new Map<string, Pokemon[]>();

  create(createPokemonDto: CreatePokemonDto) {
    return `This action adds a ${createPokemonDto.name}`;
  }

  async findAll(paginationDto: PaginationDto): Promise<Pokemon[]> {
    console.log('PokemonsService-findAll');
    
    const { limit = 10, page = 1 } = paginationDto;
    const offset = (page - 1) * limit;

    const cacheKey = `${limit}-${page}`;

    if (this.paginatedPokemonsCache.get(cacheKey)) {
      return this.paginatedPokemonsCache.get(cacheKey)!;
    }

    const url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`;
    const response = await fetch(url);
    const data = (await response.json()) as PokeapiResponse;
    const pokemonPromises = data.results.map(result => {
      const url = result.url;
      const id = url.split('/').at(-2) || '1';
      return this.getPokemonInformation(+id);
    });

    const pokemons = await Promise.all(pokemonPromises);
    this.paginatedPokemonsCache.set(cacheKey, pokemons);
    return pokemons;
  }

  async findOne(id: number) {
    return await this.getPokemonInformation(id);
  }

  update(id: number, updatePokemonDto: UpdatePokemonDto) {
    return `This action updates a #${id} pokemon`;
  }

  remove(id: number) {
    return `This action removes a #${id} pokemon`;
  }


  private async getPokemonInformation(id: number): Promise<Pokemon> {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const jsonResponse = await response.json();

    if (jsonResponse.status === 404) {
      throw new NotFoundException(`Pokemon with id ${id} not found`);
    }
    const data = jsonResponse as PokemonapiPokemonResponse;

    if (!data) {
      throw new NotFoundException('Pokemon not found');
    }

    return {
      id: data.id,
      name: data.name,
      type: data.types[0].type.name,
      hp: data.stats[0].base_stat,
      sprites: [
        data.sprites.front_default || '',
        data.sprites.back_default || '',
      ]
    }
  }
}
