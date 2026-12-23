import { Test, TestingModule } from "@nestjs/testing";
import { AppController } from "./app.controller.js";
import { AppService } from "./app.service.js";
import { PokemonsModule } from "./pokemons/pokemons.module.js";
import { AppModule } from "./app.module.js";


describe('AppModule', () => {

    let appController: AppController;
    let appService: AppService;
    let pokemonsModule: PokemonsModule;

    beforeEach(async () => {
        const moduleRef: TestingModule = await Test.createTestingModule({
            imports: [AppModule]
        }).compile();

        appController = moduleRef.get<AppController>(AppController);
        appService = moduleRef.get<AppService>(AppService);
        pokemonsModule = moduleRef.get<PokemonsModule>(PokemonsModule);
    });


    it('should be defined with proper elements', () => {
        expect(appController).toBeDefined();
        expect(appService).toBeDefined();
        expect(pokemonsModule).toBeDefined();
    });
});