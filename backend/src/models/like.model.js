import mongoose from "mongoose";

const likeModelSchema = new mongoose.Schema(
{
    // comments:{
    //     type:mongoose.Types.ObjectId,
    //     ref:"Comment",
    // },
    video:{
        type:mongoose.Types.ObjectId,
        ref:"Video",
        required:true,
        index:true

    },
    likes:[{
        type:mongoose.Types.ObjectId,
        ref:"User",
        index:true
    }],
    // tweetLike:{
    //     type:mongoose.Types.ObjectId,
    //     ref:"Tweet"
    // }
},{timestamps:true})


export const Like = mongoose.model("Like" , likeModelSchema)