import winston from "winston";

const logger=winston.createLogger({ //it initialise a logger instance
    level:process.env.NODE_ENV==='production'?'warn':'debug',//it defines the minimum severity(sometimes called level of log) 
                                                         //   of messages that will be logged
                                                         //if node_env=development then debug everthing otherwise just log warn 
                                                         //node_envuse production when our project is production phase 

      defaultMeta: { service: 'user-service' },
    //define log format
    format:winston.format.combine( //winston.format.combine lets you combine multiple message format
        winston.format.timestamp({format:'YYYY-MM-DD HH:mm:ss'}),
        winston.format.printf(info=>{
            //include body data if present
            const meta=info.meta?JSON.stringify(info.meta):"";
            return`[${info.service}] [${info.timestamp}] ${info.level.toUpperCase()}:${info.message} ${meta}`}) //printf define cutom message format
    ),
    transports:[ //it is destination for log
        new winston.transports.Console(), //from thid logs will going to show in your terminal while app is running
        new winston.transports.File({filename:'logs/app.log',level:'debug'}),//logs are saveto a file  so you can see history,
                                                            // audit changes or monitor error even after server starts
         new winston.transports.File({
        filename: 'logs/error.log',
        level: 'error'
    })
    ]
})
export default logger;