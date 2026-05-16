import { LogRepository } from "../domain/repository/log.repository";
import { CheckService } from "../domain/use-cases/checks/check-service";
import { LogRepositoryImpl } from "../infrastructure/repositories/log.repository.impl";
import { CronService } from "./cron/cron-service";
import { FileSystemDatasource } from '../infrastructure/datasources/file-system.datasource';

const fileSystemlogRepository = new LogRepositoryImpl(
    new FileSystemDatasource()
);

export class Server {
    public static start() {
        console.log('Server started...');
        CronService.createJob(
            '*/5 * * * * *',
            () => {                 
                // new CheckService().execute('http://localhost:3000'); 
                const url = 'https://google.com';  
                // const url = 'http://localhost:3000';  
                new CheckService(
                    fileSystemlogRepository,
                    () => console.log( `${ url } is up!` ),//prodia ser undefined
                    (error) => console.log( error)//podria ser undefined
                ).execute( url );  
            }
    );
      

     }
}


