import mongoose from "mongoose"
import bcrypt from "bcrypt"
import User from "../models/UserModel.js"
import Student from "../models/StudentModel.js"
import Teacher from "../models/TeacherModel.js"
import Parent from "../models/ParentModel.js"

export const adminGetAll = async (req,res) => {
    try {
      //  if (req.user.role !== 'admin') 
       //  return res.status(403).json({ success: false, message: "Access denied" });
      const user = await User.find()

        const student = await Student.find().populate("userId").populate("parentId")
        const teacher = await Teacher.find().populate("userId")
        const parent = await Parent.find().populate("userId").populate("parentId")
        return res.status(200).json({
            success : true ,
            message : " all data fetched successfully" ,
            data : {
                user ,
                student ,
                teacher ,
                parent 
            }
        })      
    } catch (error) {
        console.log("error in fetching users ",error.message)
        return res.status(400).json({
            success : false ,
            message : " server error in fetching users"
        })
        
        
    }
    
}
export const adminPostAll = async (req,res) => {
    try {
        const userId = req.params.id
          const { rollNumber , grade , className , section } = req.body
        
        if(!rollNumber || !className || !grade || !section)
            return res.status(404).json({
            success : false ,
            message : " fill all data "})
        const existingUser = await User.findById(userId)
        if(!existingUser){
             console.log("no User ")
        return res.status(404).json({
            success : false ,
            message : "error no user"
        })
    }
        const classDoc = await Class.findOne({className , section})
        if (!classDoc) {
      classDoc = await Class.create({ className, section });
    }
    const dublicateStudent = await Student.findOne({
        classId : classDoc._id ,
        rollNumber ,
        section
    })
    if(!dublicateStudent){
        console.log("student already registered with roll number")
        return res.status(400).json({
            success : false ,
            message : "Student all ready registered"
        })
        const newStudent = await Student.Create({
            rollNumber ,
            grade ,
            classId : classDoc._id ,
            attendance : 
            
        })
        
        
    }
        




            
        

        

        
    } catch (error) {
        console.log("error during registration : ",error.message)
        return res.status(400).json({
            success : false ,
            message : " registration fails"
        })    
        
    }
}

export const updateAdminAll = async (req,res) => {
    try{
    const { name , email , role , password } = req.body
    const userId = req.params.id 
    const user = await User.findById(userId)
    if(!user)
        return res.status(404).json({
                success : false ,
                message : "user not found"
            })
    if(name)
        user.name = name 
    if(email)
        user.email = email
    if(role)
        user.role = role 
    if (password) {
         const hashedPassword = await bcrypt.hash(password, 10);
         user.password = hashedPassword;
}
    await user.save()
    return res.status(200).json({
            success : true ,
            message : "user updated successfully" ,
            data : {
            id : user._id ,
            email : user.email ,
            name : user.name ,
            role : user.role
            }
    })
    }
    
    catch(error){
        console.log("error during update ",error.message)
        return res.status(400).json({
                success : false ,
                message : "error during update"
        })
        

    }
    
}

export const deleteUser = async (req,res) => {
    try{
        const id = req.params.id ;
    const user = await User.findByIdAndDelete(id)
    if(!user)
        return res.status(404).json({
                success : false ,
                message : "user not found "
            })
    return res.status(200).json({
            success : true ,
            message : " user deleted successfully"
    })

}
    catch(error){
        console.log("error during delete : ",error.message)
        return res.status(500).json({
            success : false ,
            message : "error on delete"
        })
        
    }
}



export const assignSubjectsToTeacher = async (req,res) => {
    try {
        const {teacherId , subjectid} = req.body
        

        
    } catch (error) {
        
    }
}

const createNotice = async (req,res) => {
    try {
        
    } catch (error) {
        
    }
}

const createTimeTable = async (req,res) => {
    try {
        
    } catch (error) {
        
    }
}


