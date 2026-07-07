import mongoose from "mongoose"
import { envs } from "../../config/plugins/envs.plugin"
import { MongoDatabase } from "../../data/mongo/init"
import { MongoLogDataSource } from "./mongo-log.datatsource"
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity"
import { LogModel } from "../../data/mongo/models/log.model"

describe('Pruebas en MongoLogDatasource', () => {
    
    const logDataSource = new MongoLogDataSource();
    
    const log = new LogEntity({
        level: LogSeverityLevel.medium,
        message: 'test message',
        origin: 'mongo-log.datasource.test.ts'
    })

    beforeAll(async() => {

        await MongoDatabase.connect({
            dbName: envs.MONGO_DB_NAME,
            mongoUrl: envs.MONGO_URL,

        })


    })

    afterEach(async()=>{
        await LogModel.deleteMany();
    })

    afterAll(async() => {
        
        mongoose.connection.close();
    })

    test('should create a log', async() =>{

        const logSpy = jest.spyOn(console, 'log');


        await logDataSource.saveLog( log );

        expect( logSpy ).toHaveBeenCalled();
        expect( logSpy ).toHaveBeenCalledWith("Mongo Log created:", expect.any(String));
    })

    test('should get logs', async()=>{
        
        await logDataSource.saveLog( log );
        await logDataSource.saveLog( log );
        
        
        const logs = await logDataSource.getLogs( LogSeverityLevel.medium );
        
        expect( logs.length ).toBe(2);
        expect( logs[0]!.level).toBe(LogSeverityLevel.medium);





    });





})

