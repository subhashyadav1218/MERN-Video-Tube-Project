import { ApiError } from "../utiles/ApiError.js";
import { ApiResponse } from "../utiles/ApiResponse.js";
import { asyncHandler } from "../utiles/asyncHandler.js";
import { Tweet } from "../models/tweets.model.js";
import { User } from "../models/user.model.js";
import mongoose from "mongoose";


const createTweet  = asyncHandler(async (req ,res) => {
    const {content} = req.body;

    if (!content) {
        throw new ApiError(400, "content is required")
    }

   const user = await User.findById(req.user?._id)

   if (!user) {
    throw new ApiError(401 , "user not found please login for tweet")
   }

   const tweet = await Tweet.create({
    content:content,
    owner:req.user._id
   })

   if (!tweet) {
    throw new ApiError(404,"something went wrong while creating the tweet please try again")
   }

   res.status(200)
   .json(new ApiResponse(201 , tweet , "tweet created successfully"))
})

const getUserTweet = asyncHandler(async (req , res) => {
    const{userId}  = req.params

    if (!userId) {
        throw new ApiError(401 , "userId is missing")
    }

   const tweet = await Tweet.aggregate([
        {
            $match:{owner: new mongoose.Types.ObjectId(userId)}
        },
        {
            $lookup:{
               from:"users",
               localField:"owner",
               foreignField:"_id",
               as:"ownerDetails", 
            }
        },
        {
            $unwind:"$ownerDetails"
        },
        {
            $project:{
               "ownerDetails.username" :1,
               "ownerDetails.avatar" :1,
               "content":1,
               "createdAt":1
            }
        }

    ])
    
    if (!tweet || tweet.length === 0) {
        throw new ApiError(404 , "tweet not found")
    }

    res.status(200)
    .json(new ApiResponse(201 ,tweet , "tweet fetch successfully"))
})

const updateTweet = asyncHandler(async (req , res) => {
    const{tweetId} = req.params

    if (!tweetId) {
        throw new ApiError(400 , "tweetId is missing")
    }
    const{content} = req.body

    if (!content) {
        throw new ApiError(400 , "content is required")
    }

    const findTweetId  = await Tweet.findById(tweetId)

    if (!findTweetId) {
        throw new ApiError(400 , "tweet not found")
    }

    if (findTweetId.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You are not allowed to modify this tweet");
     }

     findTweetId.content = content
    const upadtedtweet = await findTweetId.save();

res.status(200)
.json(new ApiResponse(200 , upadtedtweet , "tweet update successfully"))
})


const deleteTweet = asyncHandler(async (req , res) => {
    const{tweetId} = req.params;

    if (!tweetId) {
        throw new ApiError(400,"tweetId is missing ")
    }

    const tweet = await Tweet.findById(tweetId)

    if (tweet.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You're not allowed to delete this comment");
    }

   const deleteTweet = await Tweet.findByIdAndDelete(tweetId)

   if (!deleteTweet) {
     throw new ApiError(404,"tweet not found or already delete")
   }

   res.status(200).json(new ApiResponse(200 ,{}, "tweet delete succesfully"))
})


export {
    createTweet,
    getUserTweet,
    updateTweet,
    deleteTweet,
}