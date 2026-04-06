import express from 'express';
import morgan from 'morgan'
 import userRoute from '../src/routes/userRoutes.js'
const app=express();
app.use(express.json());
//app.use(morgan('dev'));
//PUT /api/user/updateUser/69d3601ca793d00137b3e78b 200 31.634 ms - 242
/**
 * Method + URL
Status code (colored )
Response time
Response size
 */

//tiny
//app.use(morgan('tiny')) //242--> content-length
//PUT /api/user/updateUser/69d3601ca793d00137b3e78b 200 242 - 24.119 ms
/**
 * Method
URL
Status code
Content-Length (242)
Response time
 */

//combined
//app.use(morgan('combined'))
//::1 - - [06/Apr/2026:11:15:54 +0000] "PUT /api/user/updateUser/69d3601ca793d00137b3e78b HTTP/1.1" 200 242 "-" "PostmanRuntime/7.37.3"
/**
 * IP address (::1)
Date & time
HTTP method + URL + protocol
Status code
Response size
Referrer ("-")
User-Agent (PostmanRuntime)
 Same format used by Apache servers
 Best for production logs
 */

//short
//app.use(morgan('short'));
//::1 - PUT /api/user/updateUser/69d3601ca793d00137b3e78b HTTP/1.1 200 242 - 26.040 ms
/**
 * IP address
Method + URL
Status code
Response size
Response time

 Balanced: not too big, not too small
 */

 //common
 app.use(morgan('common'))
 //::1 - - [06/Apr/2026:11:23:52 +0000] "PUT /api/user/updateUser/69d3601ca793d00137b3e78b HTTP/1.1" 200 242
/**
 * Same as combined
 No user-agent
 No referrer

 Slightly less detailed than combined
 */

//custom
//app.use(morgan(':method :url :status :response-time ms'));
//PUT /api/user/updateUser/69d3601ca793d00137b3e78b 200 25.650 ms


app.use('/api/user',userRoute);


export default app;
