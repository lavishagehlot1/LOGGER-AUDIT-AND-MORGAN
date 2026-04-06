import mongoose from 'mongoose';
import logger from '../logger/logger.js';

export const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        logger.info("MONGODB connected sucessfully ")
    }catch(err){
        logger.error('Mongodb error')
    }
}