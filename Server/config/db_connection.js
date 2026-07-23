import mongoose from "mongoose"

const connectDB = async () => {
    try{
        await mongoose.connect("mongodb://localhost:27017/10d-FS");                           
    }
    catch(err){
   console.log(err)
    }
}
export default connectDB;