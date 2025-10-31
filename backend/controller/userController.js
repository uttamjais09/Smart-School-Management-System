import mongoose from "mongoose"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import User from "../models/UserModel.js"

export const signUp = async (req,res) =>{
    try {
        console.log("data received : ",req.body)
        const{ name , email , role , password } = req.body
        if(!name || !email || !role || !password )
          return  res.status(400).json({
        success : false ,
        message : "please fill all details"
    })
    const user = await User.findOne({email})
    if(user){
       return res.status(401).json({
            success : false ,
            message : "email all ready registered"
        })
    }
    const hashedPassword = await bcrypt.hash(password , 10);
    const newUser = await User.create({
        name ,
        email ,
        role  ,
        password : hashedPassword  
    });
    return res.status(201).json({
        success : true ,
        message : "user registered successfully",
        data : {
            id : newUser._id ,
            name : newUser.name ,
            email : newUser.email ,
            role : newUser.role

        }
    })      
    } catch (error) {
         console.log("Signup error:", error.message);
        return res.status(400).json({
            success : false ,
            message : "server error",
            error: error.message

        })       
    }
}

export const login = async (req,res) => {
    try {
        console.log("data received : ",req.body);
        const {email , password } = req.body ;
        if(!email || !password ) 
          return  res.status(400).json({
        success : false ,
        message : " All field are required "
        })
        const user = await User.findOne({email})
        if(!user)
           return res.status(404).json({
            success : false ,
             message : "User not rgistered with this email"
         })
        const passwordMatch = await bcrypt.compare( password , user.password )
        if(!passwordMatch)
          return  res.status(401).json({
            success : false ,
            message : " Incorrect password "
        })
        const token = jwt.sign({userId : user._id} , process.env.SECRET_KEY ,{expiresIn :'1d'})
        return res.status(200).cookie("token",token , {httpOnly : true , sameSite : 'strict' , maxAge : 24*60*60*1000}).json({
            success  : true ,
            message : `Welcome back ${user.name}` ,
            token ,
            user : {
                name : user.name ,
                email : user.email ,
                role : user.role                
            }
        })       
    } catch (error) {
         console.log("login error:", error.message);
        return res.status(500).json({
            success : false ,
            message : "server error",
            error: error.message

        })
        
    }
}
export const updateUser = async (req , res) => {
    try{ 
    const userId  = req.params.id 
    const {email , name , password} = req.body
    const user = await User.findById(userId)
    if(!user)
        return res.status(404).json({
        success : false ,
        message : " User not found "
    })
    if(email)
        user.email = email 
    if(name)
        user.name = name 
    if(password){
        const hashedPassword = await bcrypt.hash(password,10)
        user.password = hashedPassword
    }
    await user.save()
    return res.status(200).json({
        success : true ,
        message : " updated successfully " ,
        data : {
            id : user._id ,
            email : user.email ,
            name : user.name ,
            role : user.role
        }
    })
}
    catch(error){
        console.log("update error", error.message);
        
        return res.status(500).json({
            success : false ,
            message : " not updated"
        })
    }

}

export const logout = async (req,res) => {
    try {
        console.log('Cookies:', req.cookies);
        return res.status(200).cookie("token","",{maxAge:0}).json({
            success : true ,
            message : "User logout successfully"
        })
        
    } catch (error) {
        console.log("error during logout",error.message);
        return res.status(400).json({
            success : false ,
            message : " error during logout"
        })
        
    }
}