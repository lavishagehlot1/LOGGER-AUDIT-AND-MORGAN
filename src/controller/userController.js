import { user } from "../model/userModel.js";
import { createAuditLog } from "../services/auditServices.js";
import logger from "../logger/logger.js"; 

export const createUser = async (req, res) => {
    try {
        console.log("Data coming from postman", req.body);
        logger.debug("Incoming request", { body: req.body });

        const newUser = await user.create(req.body);
        console.log("User Data:", newUser);

        await createAuditLog({
            userId: newUser._id,
            action: "Create New User",
            entity: "user",
            entityId: newUser._id,
            oldValue: null,
            newValue: newUser,
            req: req
        });

        logger.info('New user created',{newUser:newUser});

        return res.status(200).json({
            message: 'User created successfully',
            user: newUser
        });

    } catch (err) {
        logger.error("Create user failed", err.message);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const fetchAllUser = async (req, res) => {
    try {
        const users = await user.find();
        console.log("USER DATA:", users);

        logger.info('Users fetched successfully');

        return res.status(200).json({
            message: "Users fetched successfully",
            users
        });

    } catch (err) {
        logger.error("Fetching users failed", err.message);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const fetchUserById = async (req, res) => {
    try {
        const userData = await user.findById(req.params.id);
        console.log("User:", userData);

        logger.info('User fetched successfully');

        return res.status(200).json({
            message: 'User fetched successfully',
            user: userData
        });

    } catch (err) {
        logger.error("Fetching user by ID failed", err.message);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const deleteUserById = async (req, res) => {
    try {
        const deletedUser = await user.findByIdAndDelete(req.params.id);
        console.log("Deleted User:", deletedUser);

        logger.info('User deleted successfully');

        return res.status(200).json({
            message: 'User deleted successfully',
            user: deletedUser
        });

    } catch (err) {
        logger.error("Deleting user failed", err.message);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const updateUserById = async (req, res) => {
    try {
        // Get old user data
        const oldUser = await user.findById(req.params.id);
        if (!oldUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        logger.debug("Incoming request", {meta:{ body: req.body} });

        
        const updatedUser = await user.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found after update' });
        }

        console.log("Updated User:", updatedUser);

        
        await createAuditLog({
            userId: updatedUser._id,
            action: 'Update existing user',
            entity: 'user',
            entityId: updatedUser._id,
            oldValue: oldUser,
            newValue: updatedUser,
            req: req
        });

        logger.info("User updated successfully", { meta:{updateUser:updatedUser}});

        return res.status(200).json({
            message: 'User updated successfully',
            user: updatedUser
        });

    } catch (err) {
        logger.error("Updating user failed", err.message);
        return res.status(500).json({
            message: "Internal Server error"
        });
    }
};