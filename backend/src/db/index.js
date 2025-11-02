import mongoose from "mongoose"
import { DB_NAME } from "../constant.js"


const connectDB = async() => {
    try {
      const connectioninstance = await mongoose.connect(`${process.env.MONGO_URL}/${DB_NAME}`)
      console.log(`Mongo DB connected!! DB Host :${connectioninstance.connection.host}`);
      
    } catch (error) {
        console.log("DB connection Failed!!",error);
        process.exit(1)
        
    }
}

export default connectDB ;