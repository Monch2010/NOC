import path from "path";
import * as fs from 'fs';
import { FileSystemDatasource } from "./file-system.datasource";
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";
import { LogModelFindUniqueOrThrowArgs, LogModelWhereInput } from '../../generated/prisma/models/LogModel';

describe('FileSystemDatasource', () => {

    const logPath = path.join(__dirname, '../../../logs');
    // console.log({logPath});
    beforeEach(() => {
        fs.rmSync( logPath, { recursive: true, force: true });
    });
    
    test('should create log files if they do not exists', () => {

        new FileSystemDatasource();
        const files = fs.readdirSync( logPath );
        expect(files).toEqual(  [ 'logs-all.log', 'logs-high.log', 'logs-medium.log' ]);

        // console.log( files );
    })

    test('should save a log in all logs-all.log', () => {

        const logDatasource = new FileSystemDatasource();
       
        const log = new LogEntity({
            level: LogSeverityLevel.low,
            message: 'test',
            origin: 'file-system.datasource.test.ts'
        })
        // console.log( files );
           logDatasource.saveLog( log );
           const allLogs = fs.readFileSync(`${ logPath }/logs-all.log`, 'utf-8');
        //    console.log(allLogs);
            expect(allLogs).toContain( JSON.stringify(log));
    })


     test('should save a log in all logs-all.log and logs-medium.log', () => {

        const logDatasource = new FileSystemDatasource();
       
        const log = new LogEntity({
            level: LogSeverityLevel.medium,
            message: 'test',
            origin: 'file-system.datasource.test.ts'
        })
        // console.log( files );
           logDatasource.saveLog( log );
           const allLogs = fs.readFileSync(`${ logPath }/logs-all.log`, 'utf-8');
           const mediumLogs = fs.readFileSync(`${ logPath }/logs-medium.log`, 'utf-8');
        //    console.log(allLogs);
            expect(allLogs).toContain( JSON.stringify(log));
            expect(mediumLogs).toContain( JSON.stringify(log));
    })

    test('should save a log in all logs-all.log and logs-high.log', () => {

        const logDatasource = new FileSystemDatasource();
       
        const log = new LogEntity({
            level: LogSeverityLevel.high,
            message: 'test',
            origin: 'file-system.datasource.test.ts'
        })
        // console.log( files );
           logDatasource.saveLog( log );
           const allLogs = fs.readFileSync(`${ logPath }/logs-all.log`, 'utf-8');
           const highLogs = fs.readFileSync(`${ logPath }/logs-high.log`, 'utf-8');
        //    console.log(allLogs);
            expect(allLogs).toContain( JSON.stringify(log));
            expect(highLogs).toContain( JSON.stringify(log));
    })

    test('should return all logs', async() => {

        const logDatasource = new FileSystemDatasource();
       
        const logLow = new LogEntity({
            level: LogSeverityLevel.low,
            message: 'log-low',
            origin: 'low'
        })
         const logMedium = new LogEntity({
            level: LogSeverityLevel.medium,
            message: 'log-medium',
            origin: 'medium'
        })
         const logHigh = new LogEntity({
            level: LogSeverityLevel.high,
            message: 'log-high',
            origin: 'high'
        })

        await logDatasource.saveLog( logLow );
        await logDatasource.saveLog( logMedium );
        await logDatasource.saveLog( logHigh );

        const logsLow = await logDatasource.getLogs(LogSeverityLevel.low);
        const logsMedium = await logDatasource.getLogs(LogSeverityLevel.medium);
        const logsHigh = await logDatasource.getLogs(LogSeverityLevel.high);

        expect(logsLow).toEqual( expect.arrayContaining( [logLow, logMedium, logHigh]))
        expect(logsMedium).toEqual( expect.arrayContaining( [logMedium]))
        expect(logsHigh).toEqual( expect.arrayContaining( [logHigh]))

    });

    test('should not throw an error if path exists', () => {
        new FileSystemDatasource();
        new FileSystemDatasource();
    });

    test('should throw an error if severity level is not defined', async() => {

        const logDatasource = new FileSystemDatasource();
        const customSeverityLevel = 'SUPER_MEGA_HIGH' as LogSeverityLevel;
        try {
            await logDatasource.getLogs(customSeverityLevel)
            expect(true).toBeFalsy();

        } catch (error) {
            const errorString = `${ error }`;
            // console.log( errorString);

            expect(errorString).toContain(`${ customSeverityLevel } not implemented`);

        }

    })




});

