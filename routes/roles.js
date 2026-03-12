var express = require('express');
var router = express.Router();
const { getAllRoles, getRoleById, createRole, updateRole, deleteRole } = require('../controllers/roleController');
const { getUsersByRole } = require('../controllers/userController');

// CRUD operations for roles
router.get('/', getAllRoles);
router.get('/:id', getRoleById);
router.post('/', createRole);
router.put('/:id', updateRole);
router.delete('/:id', deleteRole);

// Get all users by role
router.get('/:id/users', getUsersByRole);

module.exports = router;
