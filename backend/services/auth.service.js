const authModel = require("../models/auth.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const {
  sendCustomerVerificationEmail,
  sendPasswordResetOtpEmail,
} = require("../utils/email.helper");
require("dotenv").config();

exports.registerService = async (req, res) => {
  try {
    const { firstName, lastName, email, password, role } = req.body;

    const hashpass = await bcrypt.hash(password, Number(process.env.salt));
    const isEmail = await authModel.findOne({ email });
    if (isEmail) {
      return res
        .status(404)
        .json({ status: false, message: "email is already exist" });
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
      role: data.role,
    };

    const emailVerifyToken = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    const frontendUrl = new URL(`${process.env.FRONTEND_URL}/verify-email`);
    frontendUrl.searchParams.set("token", emailVerifyToken);
    frontendUrl.searchParams.set("email", email);
    data.emailVerifyToken = emailVerifyToken;
    await data.save();
    await sendCustomerVerificationEmail({
      user: data,
      url: frontendUrl.toString(),
    });

    return res
      .status(201)
      .json({ status: true, message: "Account created Successfully", data });
  } catch (error) {
    if (res.headersSent) {
      return;
    }
    return res.status(500).json({
      status: false,
      message: "Account is not created Successfully",
      error: error.message,
    });
  }
};
exports.loginService = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await authModel.findOne({ email }).select("+password");
    if (!user) {
      return res
        .status(404)
        .json({ status: false, message: "email or Password is invalid" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(404)
        .json({ status: false, message: "email or Password is invalid" });
    }

    if (!user.isEmailVerified) {
      return res
        .status(404)
        .json({ status: false, message: "Verify your email" });
    }

    const payload = {
      userId: user._id,
      email: user.email,
      role: user.role,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "3d",
    });

    res.cookie("token", token, {
      maxAge: 2 * 24 * 60 * 60 * 1000,
    });

    return res
      .status(200)
      .json({ status: true, message: "Login  Successfully" ,token});
  } catch (error) {
    if (res.headersSent) {
      return;
    }
    return res
      .status(500)
      .json({ status: true, message: "Login failed", error: error.message });
  }
};

exports.verifyEmailService = async (req, res) => {
  try {
    const { token, email } = req.query;

    if (!token || !email) {
      return res.status(400).json({
        status: false,
        message: "Verification token and email are required",
      });
    }

    let payload;
    try {
      payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
      return res.status(404).json({
        status: false,
        message: "Invalid or expired verification token",
      });
    }

    if (payload.email !== email) {
      return res.status(404).json({
        status: false,
        message: "Email is not verified",
      });
    }

    const user = await authModel.findOne({
      _id: payload.userId,
      email,
      emailVerifyToken: token,
    });

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "Email is not verified",
      });
    }

    await authModel.updateOne(
      { _id: user._id },
      { isEmailVerified: true, emailVerifyToken: null },
    );

    return res.status(200).json({
      status: true,
      message: "Email is verified",
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: "Something is wrong",
      error: error.message,
    });
  }
};

exports.forgotPasswordService = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        status: false,
        message: "Email is required",
      });
    }

    const user = await authModel.findOne({
      email,
    });

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "Email is not found",
      });
    }
    const otp = Math.floor(Math.random() * 90000) + 10000;
    await authModel.updateOne({ _id: user._id, email }, { otp });

    await sendPasswordResetOtpEmail({ user, otp });

    return res.status(200).json({
      status: true,
      message: "OTP sent to your email",
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: "Something is wrong",
      error: error.message,
    });
  }
};

exports.verifyOTPService=async(req,res)=>{
  try {
    const {email,otp}= req.query
    const user= await authModel.findOne({email:email})
    if(!user){
      return res.status(400).json({
        status:false,
        message:'User is not found'
      })
    }
    await authModel.findOneAndUpdate({email,otp},{otp:null})
    return res.status(200).json({
      status:true,
     message:'successfully verified your otp'
    })

  } catch (error) {
     return res.status(500).json({
      status: false,
      message: "Something is wrong",
      error: error.message,
    });
  }
}
exports.resetPasswordService=async (req,res)=>{
  try {
    const {password,email}=req.body
    if(!password){
      return res.status(400).json({
        status:false,
        message:'Enter your password'
      })
    }
    const hashPass= await bcrypt.hash(password, 10)
const user=await authModel.findOneAndUpdate({email},{password:hashPass})
if(!user){
return res.status(400).json({
        status:false,
        message:'User is not found'
      })
}
return res.status(200).json({
  status:true,
  message:"password reset successfully"
})
  } catch (error) {
     return res.status(500).json({
      status: false,
      message: "Something is wrong",
      error: error.message,
    });
  }
}

exports.sessionService=async(req,res)=>{

  const id= req.userId

  const user= await authModel.findOne(id)

 return res.status(303).json({
  status:true,
  user
 })
}