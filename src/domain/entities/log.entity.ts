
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
    static fromJson = (json: string): LogEntity => {
        const { message, level, createdAt, origin } = JSON.parse(json);
        const log= new LogEntity({ 
            message: message, 
            level: level, 
            createdAt: createdAt, 
            origin: origin } );
        // log.createdAt = new Date(createdAt)
        return log;
    }


}

