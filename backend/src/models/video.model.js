import mongoose, { Schema } from "mongoose";
import mongooseAggregatepaginate from "mongoose-aggregate-paginate-v2"

const videoSchema = new mongoose.Schema({
    videofile:{
        type:String,
        required:true,
    },
     thumbnail:{
        type:String,
        required:true,
    },
     title:{
        type:String,
        required:true,

    },
     description:{
        type:String,
        required:true,

    },
    // views:{
    //     type:Number,
    //     default:0
    // },
    likeCount:{
        type:Number,
        default:0,
        index:true
    },
    duration:{
        type:Number,
        default:0,
    },
    isPublished:{
        type:Boolean,
        default:true
    },
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
},{timestamps:true})


videoSchema.plugin(mongooseAggregatepaginate)
export const Video = mongoose.model("Video",videoSchema)