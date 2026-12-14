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
    account_type: {
        type: String,
        enum: ['customer', 'delivery_man', 'retailer'],
    },
    password: {
        type: String,
        required: true,
        selected: false,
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
    }
});

const authModel = mongoose.model('auth', authSchema);

module.exports = authModel;