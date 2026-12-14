const authModel = require("../models/auth.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { sendCustomerVerificationEmail } = require("../utils/email.helper");
require("dotenv").config();

exports.registerService = async (req,res) => {
  try {
    const { firstName, lastName, email, password, role } = req.body;

    const hashpass = await bcrypt.hash(password, Number(process.env.salt));
 const isEmail= await authModel.findOne({email})
if(isEmail){
       res.status(404).json( { status: false, message: "email is already exist" });

}

    const data = await authModel.create({
      firstName,
      lastName,
      email,
      password: hashpass,
      role,
    });



    const payload = {
      userId: data._id,
      email: data.email,
      role:data.role
    };

    const emailVerifyToken = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    const frontendUrl = new URL(process.env.FRONTEND_URL);
    frontendUrl.searchParams.set("token", emailVerifyToken);
    data.emailVerifyToken = emailVerifyToken;
    await data.save();
    await sendCustomerVerificationEmail({ user: data, url: frontendUrl.toString() });

    res.status(201).json({ status: true, message: "Account created Successfully", data });
  } catch (error) {
     res.status(500).json( {
      status: false,
      message: "Account is not created Successfully",
      error: error.message,
    });
  }
};
exports.loginService = async (req,res) => {
  try {
    const { email, password } = req.body;

    const comPass = await authModel.find({
      email,
    });
    const isMatch = await bcrypt.compare(password, comPass);

    if (!isMatch) {
       res.status(404).json( { status: false, message: "email or Password is invalid" });
    }
    const payload = {
      userId: data._id,
      email: data.email,
      role:data.role
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET,{expiresIn:'3d'});

    res.cookie("token", token, {
      maxAge: 2 * 24 * 60 * 60 * 1000,
    });

     res.status(200).json( { status: true, message: "Login  Successfully" });
  } catch (error) {
     res.status(500).json( { status: true, message: "Login failed", error: error.message });
  }
};


exports.verifyEmailService=async(req,res)=>{
try {
  const {token}= req.query
const {email}=req.query
const isEmailVerified= await authModel.aggregate([
  {
    $match:{email, emailVerifyToken:token},

  },
  {$count:'emailVerifyToken'}
])

if (isEmailVerified != 1 || isEmailVerified>1 || isEmailVerified<1){
  res.status(404).json({ status: false, message: "Email is not verified" })
}
await authModel.updateOne({email},{emailVerifyToken:null})
  res.status(200).json({ status: true, message: "Email is  verified" })

} catch (error) {
     res.status(500).json( { status: false, message: "Something is wrong", error: error.message });
  
}
res.send(isEmailVerified)
}