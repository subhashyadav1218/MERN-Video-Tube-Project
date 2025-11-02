import mongoose,{model} from "mongoose";

const commentModelSchema = new mongoose.Schema({
    content:{
        type:String,
        required:true,
        trim:true
    },
    video:{
        type:mongoose.Types.ObjectId,
        ref:"Video",
        required:true
    },
    owner:{
        type:mongoose.Types.ObjectId,
        ref:"User",
        required:true
    }
},{timestamps:true});



export const Comment = mongoose.model("Comment",commentModelSchema) 