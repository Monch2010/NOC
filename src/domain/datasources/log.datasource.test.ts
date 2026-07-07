import { LogEntity, LogSeverityLevel } from "../entities/log.entity";
import { LogDatasource } from "./log.datasource"

describe('log.datasource.ts', ()=>{

    const newLog = new LogEntity({
        origin: 'log.datasourse.test.ts',
        message: 'test-message',
        level: LogSeverityLevel.low
    });

    class MockLogDataSource implements LogDatasource{
        async saveLog(log: LogEntity): Promise<void> {
            return;
        }
        async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]> {
            return [newLog];
        }

    }

    test('should test test the abstract class', async()=> {
        const mockLogDatasource = new MockLogDataSource();


        expect ( mockLogDatasource ).toBeInstanceOf( MockLogDataSource );
        // expect ( mockLogDatasource ).toHaveProperty('saveLog');
        expect ( typeof mockLogDatasource.saveLog ).toBe('function');
        // expect ( mockLogDatasource ).toHaveProperty('getLogs');
        expect ( typeof mockLogDatasource.getLogs ).toBe('function');

        await mockLogDatasource.saveLog( newLog );
        const logs = await mockLogDatasource.getLogs( LogSeverityLevel.high );
        expect( logs ).toHaveLength(1);
        expect( logs[0]).toBeInstanceOf( LogEntity );

    })

})