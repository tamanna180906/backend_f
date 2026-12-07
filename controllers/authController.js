const emptyFieldValidation = require("../utils/emptyFieldValidation")
const User = require('../models/userSchema')
const bcrypt = require('bcrypt');

let emailR = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
let passwordR = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/


let registrationController = async (req, res) => {
    let { email, password, username } = req.body
    // empty field validation
    if (!email || !password || !username) {
        return res.status(400).json({
            success: false,
            message: 'fill the all field'
        })
    }



    // email validation
    if (!emailR.test(email)) {
        res.status(400).json({
            success: false,
            message: 'please enter a valid email'
        })
    }

    // existingUser
    let existingUser = await User.findOne({ email: email })
    if (existingUser) {
        return res.status(400).json({
            success: false,
            message: 'user already exists'
        })
    }


    // password validation
    if (!passwordR.test(password)) {
        res.status(400).json({
            success: false,
            message: 'please enter password has eight characters including one uppercase letter, one lowercase letter, and one number or special character'
        })
    }


    // username validation
    if (username.length < 3 || username.length > 20) {
        res.status(400).json({
            success: false,
            message: 'user name must be in between 3 to 20 character'
        })
    }

    const hash = bcrypt.hashSync(password, 10);

    let user = new User({
        email: email,
        password: password,
        username: username
    }).save()

    return res.status(201).json({
        success: true,
        message: 'registration successful'
    })

}

let loginController = async (req, res) => {
    let { email, password } = req.body
    let existingUser = await User.findOne({ email: email })
    if (!existingUser) {
        return res.status(400).json({
            success: false,
            message: 'user not exists'
        })
    }
    let pass = bcrypt.compareSync(password, existingUser.password);

    console.log("pass",pass);
    
}





module.exports = { registrationController, loginController }