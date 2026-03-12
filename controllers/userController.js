let userModel = require('../schemas/users');

// Get all users (not deleted)
const getAllUsers = async (req, res) => {
    try {
        const users = await userModel.find({ isDeleted: false }).populate('role');
        res.status(200).json({ success: true, data: users });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get user by ID
const getUserById = async (req, res) => {
    try {
        const user = await userModel.findById(req.params.id).populate('role');
        if (!user || user.isDeleted) {
            return res.status(404).json({ success: false, message: "User không tìm thấy" });
        }
        res.status(200).json({ success: true, data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Create new user
const createUser = async (req, res) => {
    try {
        const { username, password, email, fullName, role } = req.body;
        
        const newUser = new userModel({
            username,
            password,
            email,
            fullName,
            role
        });
        
        const savedUser = await newUser.save();
        res.status(201).json({ success: true, data: savedUser });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update user
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        
        const user = await userModel.findByIdAndUpdate(id, updateData, { new: true }).populate('role');
        if (!user || user.isDeleted) {
            return res.status(404).json({ success: false, message: "User không tìm thấy" });
        }
        res.status(200).json({ success: true, data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Soft delete user
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await userModel.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
        if (!user) {
            return res.status(404).json({ success: false, message: "User không tìm thấy" });
        }
        res.status(200).json({ success: true, message: "User đã được xoá mềm", data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Enable user
const enableUser = async (req, res) => {
    try {
        const { email, username } = req.body;
        
        const user = await userModel.findOneAndUpdate(
            { email, username, isDeleted: false },
            { status: true },
            { new: true }
        ).populate('role');
        
        if (!user) {
            return res.status(404).json({ success: false, message: "Email hoặc username không chính xác hoặc user đã bị xoá" });
        }
        res.status(200).json({ success: true, message: "User đã được kích hoạt", data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Disable user
const disableUser = async (req, res) => {
    try {
        const { email, username } = req.body;
        
        const user = await userModel.findOneAndUpdate(
            { email, username, isDeleted: false },
            { status: false },
            { new: true }
        ).populate('role');
        
        if (!user) {
            return res.status(404).json({ success: false, message: "Email hoặc username không chính xác hoặc user đã bị xoá" });
        }
        res.status(200).json({ success: true, message: "User đã bị vô hiệu hóa", data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get all users by role
const getUsersByRole = async (req, res) => {
    try {
        const { roleId } = req.params;
        const users = await userModel.find({ role: roleId, isDeleted: false }).populate('role');
        res.status(200).json({ success: true, data: users });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    enableUser,
    disableUser,
    getUsersByRole
};
