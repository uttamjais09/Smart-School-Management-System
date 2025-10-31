import mongoose from "mongoose"

const GradeSchema = new mongoose.Schema({
    StudentId : {
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'Student',
        required : true 
    },
    date : {
        type : Date ,
        required : true ,
        default : Date.now
    },
  grades: [{
  subjectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject',
    required: true
  },
  mark: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  grade: {
    type: String,
    required: true
  }
}],
    term : {
        type : String ,
        enum : ['Term 1','Term 2','Term 3'],
        required : true 
    }

})
const Grade = mongoose.model('Grade',GradeSchema)
export default Grade 