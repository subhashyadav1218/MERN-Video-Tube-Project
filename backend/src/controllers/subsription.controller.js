import mongoose, { get } from "mongoose";
import { User } from "../models/user.model.js";
import { ApiError } from "../utiles/ApiError.js";
import { ApiResponse } from "../utiles/ApiResponse.js";
import { asyncHandler } from "../utiles/asyncHandler.js";
import { Subscription } from "../models/subsription.model.js";




const toggleSubcription = asyncHandler(async (req , res) => {
    const{channelId } = req.params
    const userId = req.user._id

    if (!channelId) {
        throw new ApiError(400,"channelId is missing ")
    }
    if (!userId) {
        throw new ApiError(400,"userId is missing")
    }

    const existing = await Subscription.findOne({subscriber:userId , channel:channelId})

    if (existing) {
        await Subscription.deleteOne({_id:existing._id})
        //console.log("channel unSubscribed successfully");
    }
    else{
         await Subscription.create({subscriber:userId , channel:channelId})
         //console.log("channel subscribe successfully ");
         
    }

    const subscriberCount = await Subscription.countDocuments({channel:channelId})

    res.status(200)
    .json(new ApiResponse(200 ,
    {isSubscribed:!existing , subscriberCount},
    "subscription updated sucessfully"))
})


const getUserChannelSubcriber = asyncHandler(async (req , res) => {
    const {channelId} = req.params;

    if (!channelId) {
        throw new ApiError(400,"channelId is not found")
    }

    const subscriberCount = await Subscription.countDocuments({channel:channelId})

    res.status(200)
    .json(new ApiResponse(200 ,
    {totalSubscriber:subscriberCount},
    "subscriber count fetch"))

})

const getSubscribedChannel = asyncHandler(async (req , res) => {
    const {userId} = req.params

    if (!userId) {
        throw new ApiError(400 ,"userId not found")
    }

   const user = await User.findById(userId)

   if (!user) {
    throw new ApiError(400,"No user found")
   }
   const SubscribedCount = await User.aggregate([
    {
        $match:{_id:new mongoose.Types.ObjectId(userId)}
    },
    {
        $project:{
            subscribedCount:{$size:"$subscribed"}
        }
    }
   ])
   if (SubscribedCount.length === 0 || SubscribedCount[0].subscribedCount === 0) {
    throw new ApiError(400 , "No subscribed channel found")
   }

   res.status(200)
   .json(new ApiResponse(200 ,
     SubscribedCount[0].subscribedCount,
    "subscribed channels fetched successfully"))

})


export {
    toggleSubcription,
    getUserChannelSubcriber,
    getSubscribedChannel
}