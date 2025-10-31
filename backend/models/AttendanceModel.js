import mongoose from "mongoose"

const attendaceSchema = new mongoose.Schema({
    studentId : {
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'Student'
    },
    classId : {
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'Class'
    },
    date : {
        type : Date ,
        required : true
    },
    status : {
        type : String ,
        enum : ['Present' , 'Absent'],
        required : true 


    }

})
const Attendance = mongoose.model('Attendance', attendaceSchema)
export default Attendance