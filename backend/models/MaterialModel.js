import mongoose from "mongoose"

const materialSchema = new mongoose.Schema({
    title : {
        type : String ,
        required : true 
    },
    description : {
        type : String ,
        required : true 
    },
    fileLink : {
        type : String ,
        required : true 
    },
    teacherId : {
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'Teacher',
        required : true 
    },
    subjectId : {
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'Subject' ,
        required : true 
    },
    classId : {
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'Class',
        required : true 
    },
    fileType: {
  type: String,
  enum: ['pdf', 'docx', 'pptx', 'image', 'video', 'link'],
  required: true
},

    visibility: {
  type: String,
  enum: ['students', 'parents', 'all'],
  default: 'students'
}


}, {
    timestamps : true 
})
const Material = mongoose.model('Material',materialSchema)
export default Material