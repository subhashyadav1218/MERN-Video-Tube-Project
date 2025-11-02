import mongoose from "mongoose"

const tweetModelSchema = new mongoose.Schema(
    {
        owner:{
          type:mongoose.Types.ObjectId,
          ref:"User"  
        },
        content:{
            type:String,
            required:true,
            trim:true,
        }
    },{timestamps:true})

export const Tweet = mongoose.model("Tweet",tweetModelSchema)