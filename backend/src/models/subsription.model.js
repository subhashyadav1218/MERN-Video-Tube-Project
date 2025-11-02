import mongoose, { model, Schema } from "mongoose";

const subsriptionmodelschema = new mongoose.Schema(
{
    subscriber:{
        type:Schema.Types.ObjectId,
        ref:"User",
        default:[]
    },
    channel:{
        type:Schema.Types.ObjectId,
        ref:"User",
         default:[]
    },

} ,{timestamps:true})

export const Subscription  = mongoose.model("Subscription", subsriptionmodelschema)