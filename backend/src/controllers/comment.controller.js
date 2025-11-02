import { ApiError } from "../utiles/ApiError.js";
import { ApiResponse } from "../utiles/ApiResponse.js";
import { Comment } from "../models/comment.model.js";
import { asyncHandler } from "../utiles/asyncHandler.js";
import mongoose from "mongoose";




const addComments = asyncHandler(async (req , res) =>  {
    const{videoId} = req.params
    const{content} = req.body

    if (!videoId) {
        throw new ApiError(400,"videoId is missing")
    }
    if (!content) {
        throw new ApiError(400 , "content is required")
    }

    const comment = await Comment.create({
        content:content,
        video:videoId,
        owner:req.user._id
    })

    if (!comment) {
        throw new ApiError(400,"comment creation failed")
    }

    await comment.populate("owner", "username avatar");

    res.status(200)
    .json(new ApiResponse(200 ,comment,"comment create succesfully" ))
})

const getVideoComments = asyncHandler(async (req ,res) => {
    const{videoId} = req.params

    if (!videoId) {
        throw new ApiError(400,"videoId is missing")
    }

    //console.log("videoID is :",videoId);

    if (!mongoose.Types.ObjectId.isValid(videoId)) {
        throw new ApiError(400, "Invalid videoId format");
    }

    const getComments = await Comment.find({video:videoId})
    .populate("owner","username avatar")
    .sort({createdAt: -1})

    if (getComments.length === 0) {
        return res
        .status(200)
        .json(new ApiResponse(200,[],"No comments yet on this video"))
    }

    res.status(200)
    .json(new ApiResponse(200 , getComments , "comments fetched successfully"))
    
})


const updateComments = asyncHandler(async (req , res) => {
    const{commentId} = req.params;

    const {content} = req.body

    

    if (!commentId) {
        throw new ApiError(400,"commentId is missing")
    }

   const comment = await Comment.findById(commentId)

   if (!comment) {
    throw new ApiError(404,"comment not found")
   }
   comment.content = content
   const updatedComment = await comment.save()

   res.status(200)
   .json(new ApiResponse(200,updatedComment ,"comment update successfully"))

})

const deleteComment = asyncHandler( async (req , res) => {
    const{commentId} = req.params

    if (!commentId) {
        throw new ApiError(400,"commentId is missing")
    }
     const comment = await Comment.findById(commentId)

    if (comment.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You're not allowed to delete this comment");
    }
    
   const deleteComment = await Comment.findByIdAndDelete(commentId)

   if (!deleteComment) {
    throw new ApiError(404,"comment is not found or already delete")
   }
   res.status(200)
   .json(new ApiResponse(200 , {},"comment delete successfully"))
})

export{
    getVideoComments,
    addComments,
    updateComments,
    deleteComment,
}