import { Test, TestingModule } from '@nestjs/testing';
import { PokemonsService } from './pokemons.service.js';
import { NotFoundException } from '@nestjs/common';


describe('PokemonsService', () => {
  let service: PokemonsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PokemonsService],
    }).compile();

    service = module.get<PokemonsService>(PokemonsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });


  it('should create a Pokemon', () => {
    const data = {
      name: 'Pikachu',
      type: 'Electric'
    };

    const result = service.create(data);

    expect(result).toBe(`This action adds a ${data.name}`)
  });

  it('should check properties of the pokemon', async () => {
    const id = 4;
    const pokemon = await service.findOne(id);
    expect(pokemon).toHaveProperty('id');
    expect(pokemon).toHaveProperty('name');
    expect(pokemon).toEqual(expect.objectContaining({
      id: id,
      hp: expect.any(Number)
    }))
  });

  it('should return a Pokemon if exists', async () => {
    const id = 1;
    const result = await service.findOne(id);

    expect(result.id).toBe(id);
  });

  it(`should return a 404 error if Pokemon doesn't exists`, async () => {
    const id = 4000;

    await expect(service.findOne(id)).rejects.toThrow(NotFoundException);
    await expect(service.findOne(id)).rejects.toThrow(`Pokemon with id ${id} not found`);
  });

  it('Should find all pokemon and cache them', async () => {
    const pokemons = await service.findAll({ limit: 10, page: 1 });

    expect(pokemons).toBeInstanceOf(Array);
    expect(pokemons.length).toBe(10);
    expect(service.paginatedPokemonsCache.has('10-1')).toBeTruthy();
    expect(service.paginatedPokemonsCache.get('10-1')).toEqual(pokemons);
  });


});
