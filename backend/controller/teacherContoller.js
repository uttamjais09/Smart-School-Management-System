import mongoose from 'mongoose'
import Teacher from '../models/ParentModel.js'
import User from '../models/UserModel.js'


// all student of particular class
const getDetailsOfStudent  = async (req,res) => {
    try {
        const user = await User.find() 
         


        
    } catch (error) {
        
    }
}