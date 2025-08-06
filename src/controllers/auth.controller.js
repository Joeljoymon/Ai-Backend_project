const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")


async function registerController(req,res){
    const{username,password} = req.body

    const existingUser = await userModel.findOne({
        username
    })
    if(existingUser){
        return res.status(409).json({
            message:"user already exist"
        })
    }

    const user = await userModel.create({
        username,
        password:await bcrypt.hash(password,10)
    })

    const token = jwt.sign({id:user._id},process.env.JWT_SECRET)

    res.cookie('token',token)

    res.status(200).json({
        message:"user created succesfully",
        user
    })

}

async function loginController(req,res){
   const {username,password} = req.body

   const user = await userModel.findOne({
    username
   })
   if(!user){
    return res.status(401).json({
        message:"Invalid username or Password"
    })
   }

   const isValidPass = await bcrypt.compare(password,user.password)

   if(! isValidPass){
    return res.status(401).json({
        message:"Invalid username or Password"
    })
   }

   const token=jwt.sign({id:user._id},process.env.JWT_SECRET)

   res.cookie("token",token)

   res.status(200).json({
    message:"User LoggedIn Successfully",
    user
   })
}


module.exports={
    registerController,
    loginController
}