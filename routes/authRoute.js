const express = require('express');
const router = express.Router();
const nodemailer = require("nodemailer");
const otpGenerator = require('otp-generator')
const mongoose = require('mongoose')
const User = require('../models/userSchema')



// nodemailer
const transporter = nodemailer.createTransport({
    service: "gmail",
    port: 587,
    secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
    auth: {
        user: 'tamannahasannavila@gmail.com',
        pass: 'idujdnsaslqorewm',
    },
});

// 


router.post('/sendotp', async (req, res) => {
    const { email } = req.body

    if (!email) {
        return res.status(400).json({
            success: false,
            message: 'email is requred'
        })
    }


    let otp = otpGenerator.generate(6);
    let existingUser = await User.findOne({ email: email })

    if (!existingUser) {

        let user = new User({
            email: email,
            otp: otp
        }).save()
    } else {
        // send email
        await User.findOneAndUpdate({ email: email }, { otp: otp })
    }

    res.send('done')



    const info = await transporter.sendMail({
        from: '"tamanna Team" tamannahasannavila@gamil.com', // sender address
        to: email, // list of recipients
        subject: "This is your otp", // subject line
        text: "Hello world?", // plain text body
        html: `<!doctype html><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>OTP Verification</title><body style="margin:0; padding:0; background-color:#f4f4f4; font-family:Arial,sans-serif;"><table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f4; padding:30px 10px;"><tr><td align="center"><table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px; background-color:#ffffff; border-radius:10px; overflow:hidden;"><tr><td align="center" style="background-color:#4f46e5; padding:30px; color:#ffffff;"><h1 style="margin:0; font-size:28px;">OTP Verification</h1><tr><td align="center" style="padding:40px 30px;"><h2 style="color:#333333; margin:0 0 15px;">Hello!</h2><p style="color:#666666; font-size:15px; line-height:24px;">Thank you for choosing us. Please use the following OTP to verify your email address.</p><table cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="background-color:#f0efff; padding:18px 35px; border-radius:8px;"><h1 style="margin:0; color:#4f46e5; font-size:32px; letter-spacing:8px;">${otp}</h1></table><p style="color:#888888; font-size:14px; margin-top:25px;">This OTP is valid for 5 minutes.<p style="color:#999999; font-size:13px; line-height:21px;">If you did not request this verification, please ignore this email.<tr><td align="center" style="background-color:#f8f8f8; padding:20px;"><p style="margin:0; color:#999999; font-size:12px;">© 2026 Your Company. All rights reserved.</table></table>`,
    });

    console.log("Message sent: %s", info.messageId);
})

router.post('/login/:email', async (req, res) => {
    const { email } = req.params
    const { otp } = req.body
    let existingUser = await User.findOne({ email: email })

    if (existingUser.isLogin) {
        return res.send("age logout koro")
    }

    if (!existingUser.otp) {
        return res.send("besi calaki")
    }

    if (existingUser.otp == otp) {
        await User.findOneAndUpdate({ email: email }, { otp: "", isLogin: true })
        res.send('login')
    } else {
        res.send('otp not matched')
    }
})

router.post('/logout', async (req, res) => {
    const { email } = req.body
    let existingUser = await User.findOne({ email: email })
    if (existingUser.isLogin) {
        await User.findOneAndUpdate({ email: email }, { otp: "", isLogin: false })
    }
})


// router.post('/login', async (req, res) => {
//     const { email, pass } = req.body

//     let existingUser = await User.findOne({ email: email })

//     if (existingUser) {
//         if (pass) {
//             if (pass == existingUser.pass) {
//                 res.send('login')
//             } else {
//                 res.send('vul')
//             }
//         } else {
//             res.send('pasaword den')
//         }
//     } else {
//         if (pass) {
//             let user = new User({
//                 email: email,
//                 pass: pass
//             }).save()
//         }else{
//             res.send('password creat koren')
//         }
//     }
// })




module.exports = router