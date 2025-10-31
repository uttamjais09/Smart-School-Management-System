import mongoose from "mongoose"

const classModel = new mongoose.Schema({
    className : {
        type : String ,
        enum : ['1','2','3','4','5','6','7','8','9','10','11','12'],
        required : true
    },
    section : {
        type : String ,
        enum : ['A','B','C'],
        required : true 
    },
    studentId : [{
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'Student'
    }],
    SubjectId : [{
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'Subject'
    }],
    teacherId :{
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'Teacher'
    }

})
const Class = mongoose.model('Class', classModel)
export default Class