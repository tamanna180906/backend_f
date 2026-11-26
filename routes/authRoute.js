const express = require('express');
const router = express.Router();
const nodemailer = require("nodemailer");
const otpGenerator = require('otp-generator')
const mongoose = require('mongoose')
const User = require('../models/userSchema')
const permission = require('../permissions')
const jwt = require('jsonwebtoken');


router.post('/registration', async (req, res) => {
    let { username, password, role = 'student', email } = req.body

    let per;
    permission.map(item => {
        if (item.role == role) {
            per = item.permission
        }

    })
    console.log(per);

    let user = await new User({
        username: username,
        email: email,
        role: role,
        permission: per
    }).save()
    res.json({
        data: user
    })
})


router.post('/login', async (req, res) => {
    let { email } = req.body
    let exisingUser = await User.findOne({ email: email })

    let token = jwt.sign({
        _id: exisingUser._id,
        email: exisingUser.email,
        role: exisingUser.role,
        permission: exisingUser.permission
    }, process.env.JWT_SECRET_ACCESS, {
        expiresIn: '1h'
    });
    res.json({
        accessToken: token
    })

})

function abc(req, res,next) {
    let token = req.headers.authorization;
    console.log(token.split(' ')[1]);
    


    jwt.verify(token.split(' ')[1], process.env.JWT_SECRET_ACCESS, function (err, decoded) {
        if(decoded.role=="student"){
            res.send("You do not have access permission")
        } else{
            next()
        }
    });

}

router.get('/privatedata', abc, (req, res) => {
    res.send('private data')
})

module.exports = router