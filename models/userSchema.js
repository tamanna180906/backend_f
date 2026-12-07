const mongoose = require('mongoose')
const { options } = require('../routes/authRoute')
const { Schema } = mongoose

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique:true
    },
    username:{
        type:String
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:['student','teacher','management'],
        default:'student'
    },
    permission:{
        type:[String]
    }
})

module.exports = mongoose.model('User', userSchema)