import mongoose from "mongoose"
import { envs } from "../../config/plugins/envs.plugin"
import { MongoDatabase } from "../../data/mongo/init"
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity"
import { LogModel } from "../../data/mongo/models/log.model"
import { PostgresLogDatasource } from "./postgres-log.datasource"
import { PrismaClient, SeverityLevel } from '../../generated/prisma/client';
import { LogDatasource } from '../../domain/datasources/log.datasource';


describe('Pruebas en PostgresLogDatasource', () => {
    
    const prismatest = new PrismaClient();
    const logDataSource = new PostgresLogDatasource();
    
    const log = new LogEntity({
        level: LogSeverityLevel.medium,
        message: 'test message',
        origin: 'postgres-log.datasource.test.ts'
    })

    afterEach(async()=>{
        await prismatest.logModel.deleteMany();
    })

    afterAll(async() => {
        
        await prismatest.$disconnect();
    })

    test('should create a log', async() =>{

        const logSpy = jest.spyOn(console, 'log');


        await logDataSource.saveLog( log );

        expect( logSpy ).toHaveBeenCalled();
        expect( logSpy ).toHaveBeenCalledWith("Postgres saved");
    })

    test('should get logs', async()=>{
        
        await logDataSource.saveLog( log );
        await logDataSource.saveLog( log );
        
        
        const logs = await logDataSource.getLogs( LogSeverityLevel.medium );
        
        expect( logs.length ).toBe(2);
        expect( logs[0]!.level).toBe(SeverityLevel.MEDIUM);





    });





})

