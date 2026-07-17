const express = require("express");
const authController = require("../controllers/auth.controller");

const router = express.Router();

router.post("/register", authController.registerUser);//isme dono api ka logic controller me hai isliya bs yaha de diya api aur logic pura alag best method hai ye
router.post("/login", authController.loginUser);

router.post("/logout", authController.logoutUser);

module.exports = router;