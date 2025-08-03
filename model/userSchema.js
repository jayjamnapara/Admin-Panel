const mongoose = require('mongoose')

let userAuth = new mongoose.Schema({
    name:String,
    email:String,
    phone:Number,
    password:String
})

const Auth = mongoose.model('Auth', userAuth);
module.exports = Auth 