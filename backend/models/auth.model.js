const mongoose = require('mongoose');

const authSchema = mongoose.Schema({
    firstName: {
        type: String,
    },
    lastName: {
        type: String,
    },
    email: {
        type: String,
        unique: true,
        required: true,
    },
    role: {
        type: String,
        enum: ['customer', 'delivery_man', 'retailer'],
    },
    password: {
        type: String,
        required: true,
        select: false,
    },
    isBan:{
        type: Boolean,
        default: false
    },
    isEmailVerified:{
        type:Boolean,
        default:false
    },
    emailVerifyToken:{
        type:String
    },
    otp:{
        type:Number
    },
    

});

const authModel = mongoose.model('auth', authSchema);

module.exports = authModel;