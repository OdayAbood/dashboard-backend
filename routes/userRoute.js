const express = require("express");

const router = express.Router();

const {newUser , signIn , logOut} = require("../controller/userController");

router.post("/signup" , newUser );

router.post("/signin" , signIn);

router.get("/logout" , logOut );

module.exports = router ;