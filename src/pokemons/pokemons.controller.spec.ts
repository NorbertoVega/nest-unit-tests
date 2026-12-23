import { Test, TestingModule } from '@nestjs/testing';
import { PokemonsController } from './pokemons.controller.js';
import { PokemonsService } from './pokemons.service.js';
import { PaginationDto } from '../shared/dtos/pagination.dto.js';

const mockPokemons = [{
  "id": 1,
  "name": "bulbasaur",
  "type": "grass",
  "hp": 45,
  "sprites": [
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/1.png"
  ]
},
{
  "id": 2,
  "name": "ivysaur",
  "type": "grass",
  "hp": 60,
  "sprites": [
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png",
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/2.png"
  ]
}];

describe('PokemonsController', () => {
  let controller: PokemonsController;
  let service: PokemonsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PokemonsController],
      providers: [PokemonsService],
    }).compile();

    controller = module.get<PokemonsController>(PokemonsController);
    service = module.get<PokemonsService>(PokemonsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should have called the service with valid parameters', async () => {
    const dto: PaginationDto = { limit: 10, page: 1 };

    vi.spyOn(service, 'findAll')
      .mockImplementation(() => Promise.resolve(mockPokemons));

    const pokemons = await controller.findAll(dto);

    expect(service.findAll).toHaveBeenLastCalledWith(dto);
    expect(pokemons).toEqual(mockPokemons);
  });

});
