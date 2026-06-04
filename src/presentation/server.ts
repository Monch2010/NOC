import { LogRepository } from '../domain/repository/log.repository';
import { CheckService } from "../domain/use-cases/checks/check-service";
import { LogRepositoryImpl } from '../infrastructure/repositories/log.repository.impl';
import { CronService } from "./cron/cron-service";
import { FileSystemDatasource } from '../infrastructure/datasources/file-system.datasource';
import { envs } from "../config/plugins/envs.plugin";
import { EmailService } from "./email/email.service";
import { SendEmailLogs } from "../domain/use-cases/email/send-email-logs";
import { MongoLogDataSource } from "../infrastructure/datasources/mongo-log.datatsource";
import { LogSeverityLevel } from "../domain/entities/log.entity";
import { PostgresLogDatasource } from "../infrastructure/datasources/postgres-log.datasource";
import { CheckServiceMultiple } from "../domain/use-cases/checks/check-service-multiple";

// const logRepository = new LogRepositoryImpl(
//     // new FileSystemDatasource(),
//     // new MongoLogDataSource(),
//     new PostgresLogDatasource(),
// );

const fslogRepository = new LogRepositoryImpl(
    new FileSystemDatasource(),
);
const mongologRepository = new LogRepositoryImpl(
    new MongoLogDataSource(),
);
const postgreslogRepository = new LogRepositoryImpl(
    new PostgresLogDatasource(),
);

// const logRepository = [fslogRepository, mongologRepository, postgreslogRepository];

//Con use case
const emailService = new EmailService();

export class Server {
    public static async start() {
        console.log('Server started...');

        //todo: Mandar email
        // console.log( envs.MAILER_SECRET_KEY, envs.MAILER_EMAIL);
        
        //Con inyeccion de dependencia LogRepository en EmailService
        // const emailService = new EmailService( fileSystemlogRepository );
        // emailService.sendEmailWithFileSystemLogs(['ramon.quilez@hotmail.com','ramon.quilez@icloud.com']);

        //Con use case solucio final
        // new SendEmailLogs( 
        //     emailService,
        //     fileSystemlogRepository)
        //     .execute(
        //         ['ramon.quilez@hotmail.com','ramon.quilez@icloud.com']
        //     );

        // emailService.sendEmail({
        //     to: 'ramon.quilez@hotmail.com',
        //     subject: 'Logs de sistema',
        //     htmlBody: `
        //         <h3>Logs de sistema - NOC</h3>
        //         <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
        //         <p>Ver logs adjuntos</p>
        //         `

        // });

        // const logs= await logRepository.getLogs(LogSeverityLevel.low);
        // console.log(logs);

        // CronService.createJob(
        //     '*/5 * * * * *',
        //     () => {                 
        //         // new CheckService().execute('http://localhost:3000'); 
        //         const url = 'https://google.com';  
        //         // const url = 'https://ssdfgsdf.com';  
        //         // const url = 'http://localhost:3000';  
        //         new CheckServiceMultiple(
        //             [fslogRepository, mongologRepository, postgreslogRepository],
        //             () => console.log( `${ url } is up!` ),//prodia ser undefined
        //             (error) => console.log( error)//podria ser undefined
        //         ).execute( url );  
        //     }
        // );
      

     }
}


