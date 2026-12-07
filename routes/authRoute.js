const express = require('express');
const router = express.Router();
const nodemailer = require("nodemailer");
const otpGenerator = require('otp-generator')
const mongoose = require('mongoose')
const User = require('../models/userSchema')
const permission = require('../permissions')
const jwt = require('jsonwebtoken');
const {registrationController, loginController} = require('../controllers/authController');


router.post('/registration',registrationController)
router.post('/login',loginController)

module.exports = router