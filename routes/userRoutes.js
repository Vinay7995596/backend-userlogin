const express = require("express");

const router = express.Router();

const userController = require("../controllers/userController");

// POST /userlogin
router.post("/userlogin", userController.userLogin);

module.exports = router;