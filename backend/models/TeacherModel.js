import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema({
    subjects : {
        type : String ,
        required : true 
    },
    classAssigned : {
        type : String ,
        enum : ['1','2','3','4','5','6','7','8','9','10']
    },
    userId : {
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'User',
        required : true
    }
},
{
    timestamps : true
})
const Teacher = mongoose.model('Teacher',teacherSchema)
export default Teacher