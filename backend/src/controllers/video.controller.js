import { asyncHandler } from "../utiles/asyncHandler.js";
import { ApiError } from "../utiles/ApiError.js";
import { ApiResponse } from "../utiles/ApiResponse.js";
import { Video } from "../models/video.model.js";
import { User } from "../models/user.model.js";
import { CloudinaryFileUploder } from "../utiles/cloudinary.js";
import mongoose from "mongoose";



const getAllVideos = asyncHandler(async (req , res) => {
    const {page = 1 , limit = 12 , query , sortBy ,sortType , userId} = req.query

    const filter = {};

    if (query) {
        filter.title = {$regex:query , $options:"i"}
    }

    if (userId) {
        filter.owner = userId
    }
    const pageNumber = parseInt(page);
    const limitNumber = parseInt(limit);
    const skip = (pageNumber - 1) * limitNumber;

    const allowedSortFields = ["title", "createdAt", "views"];
    const sortField = allowedSortFields.includes(sortBy) ? sortBy : "createdAt";

    const sortOptions = {
    [sortField]: sortType === "asc" ? 1 : -1
}

    const totalVideos = await Video.countDocuments(filter);

    const videos = await Video.find(filter)
    .populate("owner" , "username avatar")
    .sort(sortOptions)
    .skip(skip)
    .limit(limitNumber)

    res.status(200)
    .json(new ApiResponse(200,
       {
        videos,
        hasMore: pageNumber * limitNumber < totalVideos,
       },
        "Video fetch successfully"
    ))
})




const publishVideos = asyncHandler(async (req,res) => {
    const{title , description} = req.body


    if ([title , description].some((feilds) => (
        !feilds?.trim())
    ))
     {
        throw new ApiError(400, "title and description are required")
    }

    const user = await User.findById(req.user?._id)

    if (!user) {
        throw new ApiError(400,"User not loggedIn Please login for uplaoded the video ")
    }

    const thumbnailLocalFilePath = req.files?.thumbnail[0]?.path ;
    const videoLocalFilePath = req.files?.videofile[0]?.path ;

    if (!thumbnailLocalFilePath) {
        throw new ApiError(400,"Thumbnail is required")
    }

    if (!videoLocalFilePath) {
        throw new ApiError(400,"Video file path is required")
    }

    const thumbnail = await  CloudinaryFileUploder(thumbnailLocalFilePath);
    const videofile = await  CloudinaryFileUploder(videoLocalFilePath);

    if (!thumbnail) {
     throw new ApiError(400 , "Thumbnail is required")
    }

   if (!videofile) {
     throw new ApiError(400, "Video is required")
   }

   const video = await Video.create({
    owner: user._id,
    title: title,
    thumbnail:thumbnail.url,
    videofile:videofile.url,
    description:description,
   })

   res.status(200)
   .json(new ApiResponse(200 , video , "video uploded successfully"))

})


const getVideoById = asyncHandler(async (req , res) => {
    const{videoId} = req.params;
    const userId = req.user?._id;

    if (!videoId) {
        throw new ApiError(400,"Video id is missing")
    }

    // const updatedVideo = await Video.findByIdAndUpdate(
    //     videoId,
    //     {$inc:{views:1}},
    //     {new:true}
    // )

   const videoDetails = await Video.aggregate([
        {$match:{ _id: new mongoose.Types.ObjectId(videoId) }},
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
            $lookup:{
                from:"likes",
                localField:"_id",
                foreignField:"video",
                as:"likes"
            }
        },{
            $addFields:{
                likeCount:{$size:"$likes"},
                isLiked: userId ?{
                    $in:[new mongoose.Types.ObjectId(userId),"$likes.likes"]
                } :false
            }
        },
        {
            $project:{
                _id:1,
                title:1,
                description:1,
                thumbnail:1,
                videofile:1,

                createdAt:1,
                likeCount:1,
                isLiked:1,
                owner:{
                username: "$ownerDetails.username",
                avatar: "$ownerDetails.avatar",
                _id: "$ownerDetails._id"
                }
            }
        }

    ])

    if (!videoDetails || videoDetails.length === 0) {
        throw new ApiError(400,"video not found")
    }


    res.status(200)
    .json( new ApiResponse(200 , videoDetails[0] , "video fetch sucessfully"))
})




const updateVideo = asyncHandler(async (req, res) => {
    const { videoId } = req.params;
    if (!videoId) throw new ApiError(400, "video Id is missing");

    const { title, description } = req.body;
    console.log("req.body:", req.body);
    console.log("req.file", req.file);
    


    const updateData = {};

    if (title?.trim()) updateData.title = title.trim();
    if (description?.trim()) updateData.description = description.trim();

    if (req.file?.path) {
        console.log("req.file:", req.file);
        const thumbnail = await CloudinaryFileUploder(req.file.path);
        if (!thumbnail?.url) throw new ApiError(400, "thumbnail url missing");
        updateData.thumbnail = thumbnail.url;
    }

    if (!Object.keys(updateData).length) {
        console.log("final update " , updateData);
        
        throw new ApiError(400, "Nothing to update");
    }

    const updateDetails = await Video.findByIdAndUpdate(
        videoId,
        { $set: updateData },
        { new: true }
    );

    if (!updateDetails) throw new ApiError(404, "Video not found");

    res.status(200).json(new ApiResponse(200, updateDetails, "Video updated successfully"));
});




const deleteVideo = asyncHandler(async (req , res) => {
    const{videoId} = req.params;

    if (!videoId) {
        throw new ApiError(400,"Video Id is missing")
    }

    const removeVideo = await Video.findByIdAndDelete(videoId)

    if (!removeVideo) {
        throw new ApiError(404,"video not found or already deleted")
    }

    res.status(200)
    .json(new ApiResponse(200 ,"Video delete succesfully" ))
})




const togglePublishStatus = asyncHandler(async (req , res) => {
    const {videoId} = req.params;

    if (!videoId) {
        throw new ApiError(400,"video Id is missing")
    }

    const video = await Video.findById(videoId)

    if (!video) {
        throw new ApiError(404,"video not found")
    }

    if (video.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You are not allowed to modify this video");
     }

    video.isPublished = !video.isPublished


    await video.save()

    res.status(200)
    .json(new ApiResponse(200,
    {isPublished:video.isPublished},
     `video is now ${video.isPublished ? "published": "unPublished"}`))
})

export {
    getAllVideos,
    publishVideos,
    getVideoById,
    updateVideo,
    deleteVideo,
    togglePublishStatus 
}