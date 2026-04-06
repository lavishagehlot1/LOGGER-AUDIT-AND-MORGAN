import mongoose from "mongoose";
 const auditSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user'
    },
    action:String,
    entity:String,
    entityId:String,
    oldValue:Object,
    newValue:Object,
    ipAddress:String,
    userAgent:String,
 },{timestamps:true});

 export const auditLog=mongoose.model('audit',auditSchema);
