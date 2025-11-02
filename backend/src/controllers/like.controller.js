import { ApiError } from "../utiles/ApiError.js";
import { ApiResponse } from "../utiles/ApiResponse.js";
import { asyncHandler } from "../utiles/asyncHandler.js";
import { Video } from "../models/video.model.js";
import { Like } from "../models/like.model.js";



const toggleVideoLike = asyncHandler(async (req, res) => {
  const { videoId } = req.params;
  const userId = req.user._id;

  if (!videoId || !userId) {
    throw new ApiError(400, "videoId or userId is missing");
  }

  const existingLike = await Like.findOne({likes:userId ,video:videoId})

  if (existingLike) {
   await Like.deleteOne({_id:existingLike._id})
  } else {
   await Like.create({likes:userId , video:videoId})
  }

  const likeCount  = await Like.countDocuments({video:videoId})


  res.status(200)
  .json(new ApiResponse( 200 ,
    {isLiked: !existingLike , likeCount },
    "like fetch sucessfully"
  ))

});



const toggleCommentLike = asyncHandler(async (req , res) => {
   const { commentId } = req.params;
   const userId = req.user._id;

  if (!userId) {
        throw new ApiError(400,"userId is missing")
  }

  if (!commentId) {
    throw new ApiError(400,"commentId is missing")
  }

  const likeDoc = await Like.findOne({Comment:commentId})

 if (!likeDoc) {
    const newLikeDoc = await Like.create({Comment:commentId , likes:[userId]})
    if (!newLikeDoc) {
        throw new ApiError(400,"something wrong while like the comment")
    }
    return res.status(200)
    .json(new ApiResponse(200 , newLikeDoc , "comment like"))
 }

 const alreadyLiked = likeDoc.likes.some((id) => id.toString() === userId.toString() )
 if (alreadyLiked) {
    likeDoc.likes.pull(userId)
    await likeDoc.save()

    if (likeDoc.likes.length === 0) {
        await likeDoc.findByIdAndDelete(likeDoc._id)
    }
    return res.status(200)
    .json(new ApiResponse(200 , likeDoc, "comment unliked"))
 }
 else{
    likeDoc.likes.push(userId)
    await likeDoc.save()
    res.status(200)
    .json(new ApiResponse(200 , likeDoc ,"comment like"))
 }
})

const toggleTweetLike = asyncHandler(async (req , res) => {
    const{tweetId , } = req.params;
    const userId = req.user?._id

    if (!tweetId) {
        throw new ApiError(400,"tweetId is missing")
    }
    if (!userId) {
        throw new ApiError(400,"userId is missing")
    }

    const likeDoc = await Like.findOne({Tweet:tweetId})

    if (!likeDoc) {
        const newLikeDoc = await Like.create({Tweet:tweetId , likes:[userId]})

        if (!newLikeDoc) {
            throw new ApiError(400,"something went wrong while like the tweet")
        }
        return res.status(200)
        .json(new ApiResponse(200 ,newLikeDoc , "tweet like successfully"))
    }

    const alreadyLiked = likeDoc.likes.some((id) => id.toString() === userId.toString() )
 if (alreadyLiked) {
    likeDoc.likes.pull(userId)
    await likeDoc.save()

    if (likeDoc.likes.length === 0) {
        await likeDoc.findByIdAndDelete(likeDoc._id)
    }
}
else{
    likeDoc.likes.push(userId)
    await likeDoc.save()

    return res.status(200)
    .json(new ApiResponse(200 , likeDoc,"tweet like successfully"))
}
})

const getAllLikeVideo = asyncHandler(async (req ,res) => {
    const userId = req.user._id;

    if (!userId) {
        throw new ApiError(400,"userId nor found")
    }

    const allLikedVideo = await Like.find({likes:userId}).populate("video")

    if (!allLikedVideo.length) {
        throw new ApiError(400,"No like video found")
    }

    res.status(200)
    .json(new ApiResponse(200, allLikedVideo , "all liked video fetch successfully"))

})



export{
    toggleVideoLike,
    toggleCommentLike,
    toggleTweetLike,
    getAllLikeVideo,
}

