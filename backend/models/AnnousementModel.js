import mongoose from "mongoose"

const announcementSchema = new mongoose.Schema({
    title : {
        type : String ,
         required : true
    },
    message : {
        type : String ,
        required : true
    },
    teacherId : {
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'Teacher',
        required : true 
    },
    classId : {
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'Class'

    },
    createdAt : {
        type : Date,
        required: true ,
        default : Date.now
    }
})
const Announcement = mongoose.model('Announcement',announcementSchema)
export default Announcement