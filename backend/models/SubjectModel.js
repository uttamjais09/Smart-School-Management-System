import mongoose from "mongoose"

const subjectSchema = new mongoose.Schema({
    name : {
        type : String ,
        required : true
    },
    code : {
        type : String ,
        required : true ,
        uppercase : true
    },
    classLevel : {
        type : String ,
        enum : ['1','2','3','4','5','6','7','8','9','10','11','12'],
        required : true
    },
    teacherId : {
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'Teacher',
        required : true 
    },
    resources : [{
        fileName : String ,
        fileType : String ,
        fileUrl : String ,
        uploadedDate : {
            type : Date ,
            default : Date.now
        }
    }]

}, {
    timestamps : true 
})
const Subject = mongoose.model('Subject',subjectSchema)
export default Subject