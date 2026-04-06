import express from 'express';
import { createUser, deleteUserById, fetchAllUser, fetchUserById, updateUserById } from '../controller/userController.js';
const userRoute=express.Router();

userRoute.post('/createUser',createUser);
userRoute.get('/fetchAllUser',fetchAllUser);
userRoute.get('/fetchById/:id',fetchUserById);
userRoute.delete('/deleteUserById/:id',deleteUserById);
userRoute.put('/updateUser/:id',updateUserById)

export default userRoute;