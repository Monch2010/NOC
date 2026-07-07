
export enum LogSeverityLevel {
    low = 'low',
    medium = 'medium',
    high = 'high'
}

export interface LogEntityOptions {

    level: LogSeverityLevel; // Enum
    message: string;
    origin: string;
    createdAt?: Date;

}


export class LogEntity {

    public level: LogSeverityLevel; // Enum
    public message: string;
    public createdAt: Date;
    public origin: string;

    constructor( options: LogEntityOptions ) {

        const { level, message, origin, createdAt = new Date() } = options;
        this.level = level;
        this.message = message;
        this.createdAt = createdAt;
        this.origin = origin;
    }

    //"{ "level": "high", "message": "Hola mundo", "createdAt": "12364TZ254521" }"
    static fromJson = (json: string = '{}'): LogEntity => {
        const textRebut = json;
        console.log(json);
        json = ( json === '' ) ? '{}': json;
        const { message, level, createdAt, origin } = JSON.parse(json);
        const log= new LogEntity({ 
            message: message, 
            level: level, 
            createdAt: new Date(createdAt), 
            origin: origin } );
        // log.createdAt = new Date(createdAt)
        return log;
    }

    static fromObject = ( object: { [key:string]:any} ): LogEntity => {
        const { message, level, createdAt, origin } = object;
        //aqui es poden fer validacions
        const log = new LogEntity ({
            message, level, createdAt, origin
        });
        return log;
    }};

