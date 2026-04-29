const express = require('express');
const router = express.Router();

const { protect } = require('../middlewares/auth');

const {
    updateUser,
    deleteUser,
    getUser
} = require("../controllers/userController");

router.put('/:id', protect, updateUser);

router.delete('/:id', protect, deleteUser);

router.get("/:id", getUser);

module.exports = router;