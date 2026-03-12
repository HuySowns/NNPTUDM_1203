var express = require('express');
var router = express.Router();
const { getAllUsers, getUserById, createUser, updateUser, deleteUser, enableUser, disableUser, getUsersByRole } = require('../controllers/userController');

// CRUD operations
router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.post('/', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

// Enable/Disable user
router.post('/enable', enableUser);
router.post('/disable', disableUser);

module.exports = router;
