import mongoose from "mongoose";

const connectDB = async () =>{
    try {
        const uri = process.env.MONGODB_URI
        console.log("mongodb : ",uri);
        await mongoose.connect(uri , {
            useUnifiedTopology : true ,
            useNewUrlParser : true         
        });
        console.log("mongodb connected");      
    } catch (error) {
        console.log("mongodb not connected", error.message);
        
        
    }
}
export default connectDB