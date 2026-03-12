let roleModel = require('../schemas/roles');

// Get all roles
const getAllRoles = async (req, res) => {
    try {
        const roles = await roleModel.find();
        res.status(200).json({ success: true, data: roles });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get role by ID
const getRoleById = async (req, res) => {
    try {
        const role = await roleModel.findById(req.params.id);
        if (!role) {
            return res.status(404).json({ success: false, message: "Role không tìm thấy" });
        }
        res.status(200).json({ success: true, data: role });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Create new role
const createRole = async (req, res) => {
    try {
        const { name, description } = req.body;
        
        const newRole = new roleModel({
            name,
            description
        });
        
        const savedRole = await newRole.save();
        res.status(201).json({ success: true, data: savedRole });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update role
const updateRole = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        
        const role = await roleModel.findByIdAndUpdate(id, updateData, { new: true });
        if (!role) {
            return res.status(404).json({ success: false, message: "Role không tìm thấy" });
        }
        res.status(200).json({ success: true, data: role });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete role (soft delete)
const deleteRole = async (req, res) => {
    try {
        const { id } = req.params;
        const role = await roleModel.findByIdAndDelete(id);
        if (!role) {
            return res.status(404).json({ success: false, message: "Role không tìm thấy" });
        }
        res.status(200).json({ success: true, message: "Role đã bị xoá", data: role });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    getAllRoles,
    getRoleById,
    createRole,
    updateRole,
    deleteRole
};
