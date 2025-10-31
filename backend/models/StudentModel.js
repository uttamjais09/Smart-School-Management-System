import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    classId : {
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'Class',
        required : true
    },
    rollNumber : {
        type : Number ,
        required : true
    },
    grade : {
        type : Number ,
        required : true 
    } ,
    attendance : {
        present : {
            type : Number ,
            required : true
        },
        absent : {
            type : Number ,
            required : true 
        },
    },
    userId : {
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'User',
        required: true
    },
    parentId : {
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'Parent'
    }

},{
    timestamps : true 
})
studentSchema.index({ class: 1, rollNumber: 1 }, { unique: true });
const Student = mongoose.model('Student',studentSchema)
export default Student