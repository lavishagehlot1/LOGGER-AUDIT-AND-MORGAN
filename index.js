import dotenv from 'dotenv'
import app from './src/app.js';
import logger from './src/logger/logger.js';
import { connectDB } from './src/config/db.js';
dotenv.config();
const PORT=3000;

connectDB();
app.listen(PORT,()=>{
    logger.info(`Server is running on port ${PORT}`)
})