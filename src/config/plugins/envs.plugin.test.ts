// import test, { describe } from "node:test";
import { envs } from "./envs.plugin";

describe('envs.plugin.ts', ()=> {

    test('should return env options', ()=> {

        // console.log(envs);
        expect( envs ).toEqual({
            PORT: 3000,
            MAILER_SERVICE: 'gmail',
            MAILER_EMAIL: 'monch2010@gmail.com',
            MAILER_SECRET_KEY: 'jcavegznxmhxvktb',
            PROD: false,
            MONGO_URL: 'mongodb://ramon:123456@localhost:27018/',
            MONGO_DB_NAME: 'NOC-TEST',
            MONGO_USER: 'ramon',
            MONGO_PASS: '123456'
        });
    });

    test('should return error if not found env', async()=> {
        jest.resetModules();
        process.env.PORT = 'ABC';

        try {
            await import('./envs.plugin');
            expect(true).toBe(false);

        } catch (error) {
            // console.log(error);
            expect(`${error}`).toContain('"PORT" should be a valid integer');
        }
      
    })



    
})

