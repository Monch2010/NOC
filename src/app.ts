import { envs } from "./config/plugins/envs.plugin";
import { MongoDatabase } from "./data/mongo/init";
import { LogModel } from "./data/mongo/models/log.model";
import { PrismaClient } from "./generated/prisma/client";
import { Server } from "./presentation/server";


(async() => {
    main();
})();

async function main() {

    await MongoDatabase.connect({
        mongoUrl: envs.MONGO_URL,
        dbName: envs.MONGO_DB_NAME,

    })
    /////////////////////////////////
    //PostgreSQL Test
    ////////////////////////////////
    // const prisma = new PrismaClient();
    // const newLog = await prisma.logModel.create({
    //     data: {
    //         level: 'HIGH',
    //         message: 'Test message',
    //         origin: 'App.ts',
    //     }
    // });
    // console.log( newLog );

    // const logs = await prisma.logModel.findMany({
    //     where: {
    //         level: 'MEDIUM'
    //     }
    // });
    // console.log( logs );




    // Crear una coleccion = tables, documento = registro
    // const newLog = await LogModel.create({
    //     message: 'Test message',
    //     origin: 'App.ts',
    //     level: 'low'
    // });
    // await newLog.save();
    // console.log( newLog );


    //Leer de mongoDB
    
    // const logs = await LogModel.find();
    // console.log(logs);
    // console.log(logs[2]?.message);


    Server.start();
    // console.log( envs );   
}

