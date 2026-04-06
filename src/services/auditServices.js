import { auditLog } from "../model/auditLog.js";

 export const createAuditLog=async({userId,action,entity,entityId,oldValue,newValue,req})=>{
    try{
        await auditLog.create({
            userId,
            action,
            entity,
            entityId,
            oldValue,
            newValue,
            ipAddress:req.ip,
            userAgent:req.headers['user-agent']
        })
    }catch(err){
        console.log("Audit error:",err.name,err.message)
    }
 }