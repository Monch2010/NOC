import { mock } from "node:test";
import { LogDatasource } from "../../domain/datasources/log.datasource"
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";
import { LogRepositoryImpl } from "./log.repository.impl";

describe('LogRepositoryImpl', () => {

    const mockLogDatasource = {
        saveLog : jest.fn(),
        getLogs : jest.fn(),
    };

    const logRepository = new LogRepositoryImpl ( mockLogDatasource ); 

    const log = new LogEntity({
        level: LogSeverityLevel.low,
        message: 'test-message',
        origin: 'log.repository.impl.test.ts'
    });

    // Una altra manera de definir l'entitat
    // const lg = { level: LogSeverityLevel.high , message: 'hola' } as LogEntity;

    beforeEach(() => {
        // Netegem l'historial de crides abans de cada test perquè no es col·lideixin
        jest.clearAllMocks();
    });

    test('saveLog should call the datasource with arguments', async() => {

       // Executem el mètode del repositori
        await logRepository.saveLog( log );

        // COMPROVACIÓ: S'ha cridat el mètode saveLog del datasource?
        expect( mockLogDatasource.saveLog ).toHaveBeenCalledTimes(1);
        // S'ha cridat exactament amb el log que li hem passat?
        expect( mockLogDatasource.saveLog ).toHaveBeenCalledWith( log );
    });
       
    test('getLogs should call the datasource with arguments', async() => {

        const lowSeverity = LogSeverityLevel.low;

        await logRepository.getLogs( lowSeverity);
        expect( mockLogDatasource.getLogs).toHaveBeenCalledWith(lowSeverity);


    })



});


