const jwt= require('jsonwebtoken')
const authModel = require('../models/auth.model')
exports.authMiddleware=async(req,res,next)=>{
try {
    const authorization = req.get('authorization')
    const token = authorization?.startsWith('Bearer ')
        ? authorization.slice(7)
        : req.cookies?.token
    if(!token){
        return res.status(401).json({
            status:false,
            message:'Provide authorization token'
        })
    }
    const decode = jwt.verify(token, process.env.JWT_SECRET)
    const user = await authModel.findById(decode.userId)
    if (!user) {
        return res.status(401).json({
            status: false,
            message: 'User session is no longer valid',
        })
    }
req.user=user
req.email=decode.email
req.userId=decode.userId
    return res.status(200).json({
        status: true,
        user,
    })
} catch (error) {
    return res.status(401).json({
        status:false,
        message:'Invalid or expired session',
    })
}
}