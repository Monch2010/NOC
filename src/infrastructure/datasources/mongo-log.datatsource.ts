import { LogModel } from "../../data/mongo/models/log.model";
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";
import { LogDatasource } from "../../domain/datasources/log.datasource";



export class MongoLogDataSource implements LogDatasource {
    async saveLog(log: LogEntity): Promise<void> {
       const newLog = await LogModel.create(log);
    //    await newLog.save();
       console.log('Mongo Log created:', newLog.id);

    }
    async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]> {
        const logs = await LogModel.find({ 
            level: severityLevel
        });
        // return logs.map( mongoLog => LogEntity.fromObject( mongoLog ));
        return logs.map( LogEntity.fromObject );
    }

}