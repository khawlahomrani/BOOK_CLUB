const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { authMiddleware, isAdmin } = require("../middleware/authMiddleware");
//i add it now-----------
const { authMiddleware, isAdmin } = require("../middleware/authMiddleware");

const { createUserByAdmin } = require("../controllers/userController");
                           // Admin add user
router.post("/add", authMiddleware, isAdmin, createUserByAdmin);
// Admin: get all users
router.get("/", authMiddleware, isAdmin, userController.getUsers);

// Admin: delete a user
router.delete("/:id", authMiddleware, isAdmin, userController.deleteUser);

module.exports = router;
