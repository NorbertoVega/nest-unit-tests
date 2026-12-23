import { validate } from "class-validator";
import { CreatePokemonDto } from "./create-pokemon.dto.js";
import { plainToInstance } from "class-transformer";


describe('CreatePokemonDto', () => {

    it('should validate with valid name and type', async () => {
        const dto = new CreatePokemonDto();
        dto.name = 'Pikachu';
        dto.type = 'electric';
        const errors = await validate(dto);

        expect(errors.length).toBe(0);
    });

    it('should be invalid if name is not present', async () => {
        const input = { type: 'electric' };
        const dto = plainToInstance(CreatePokemonDto, input);

        const errors = await validate(dto);

        const nameError = errors.find(error => error.property === 'name');

        expect(nameError).toBeDefined();
    });

    it('should be invalid if type is not present', async () => {
        const input = { name: 'Pikachu' };
        const dto = plainToInstance(CreatePokemonDto, input);

        const errors = await validate(dto);

        const typeError = errors.find(error => error.property === 'type');

        expect(typeError).toBeDefined();
    });

    it('should not validate with empty name', async () => {
        const input = { name: '', type: 'electric' };
        const dto = plainToInstance(CreatePokemonDto, input);

        const errors = await validate(dto);

        const nameError = errors.find(error => error.property === 'name');
        const notEmptyError = nameError?.constraints ? nameError.constraints['isNotEmpty'] : undefined;

        expect(notEmptyError).toBeDefined();
    });

    it('should not validate with empty type', async () => {
        const input = { name: 'Pikachu', type: '' };
        const dto = plainToInstance(CreatePokemonDto, input);

        const errors = await validate(dto);

        const typeError = errors.find(error => error.property === 'type');
        const notEmptyError = typeError?.constraints ? typeError.constraints['isNotEmpty'] : undefined;

        expect(notEmptyError).toBeDefined();
    });

    it('should not validate with numeric name', async () => {
        const input = { name: 10, type: '' };
        const dto = plainToInstance(CreatePokemonDto, input);

        const errors = await validate(dto);

        const nameError = errors.find(error => error.property === 'name');

        const notEmptyError = nameError?.constraints ? nameError.constraints['isString'] : undefined;

        expect(notEmptyError).toBeDefined();
    });

    it('should not validate with numeric type', async () => {
        const input = { name: 'Pikachu', type: 3 };
        const dto = plainToInstance(CreatePokemonDto, input);

        const errors = await validate(dto);

        const typeError = errors.find(error => error.property === 'type');

        const notEmptyError = typeError?.constraints ? typeError.constraints['isString'] : undefined;

        expect(notEmptyError).toBeDefined();
    });

    it('hp must be a positive number', () => {
        const input = { name: 'Pikachu', type: 'electric', hp: 10 };
        const dto = plainToInstance(CreatePokemonDto, input);

        expect(dto.hp).toBeGreaterThan(0);
    });

    it('should not validate when hp is a negative number', async () => {
        const input = { name: 'Pikachu', type: 'electric', hp: -10 };
        const dto = plainToInstance(CreatePokemonDto, input);

        const errors = await validate(dto);

        const hpError = errors.find(error => error.property === 'hp');

        const constraints = hpError?.constraints;

        expect(hpError).toBeDefined();
        expect(constraints).toEqual({ min: 'hp must not be less than 0' });
    });

    it('should be invalid with non-string sprites', async () => {
        const input = { name: 'Pikachu', type: 'electric', sprites: [3, 355] };
        const dto = plainToInstance(CreatePokemonDto, input);

        const errors = await validate(dto);

        const spritesError = errors.find(error => error.property === 'sprites');

        const constraints = spritesError?.constraints;

        expect(spritesError).toBeDefined();
        expect(constraints).toEqual({ isString: 'each value in sprites must be a string' });
    });

    it('should be alid with string sprites', async () => {
        const input = { name: 'Pikachu', type: 'electric', sprites: ['sprite1.png', 'sprite2.png'] };
        const dto = plainToInstance(CreatePokemonDto, input);

        const errors = await validate(dto);

        const spritesError = errors.find(error => error.property === 'sprites');

        const constraints = spritesError?.constraints;

        expect(spritesError).toBeUndefined();
        expect(constraints).toBeUndefined();
    });
});