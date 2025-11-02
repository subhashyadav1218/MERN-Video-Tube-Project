import { asyncHandler } from "../utiles/asyncHandler.js";
import { ApiError } from "../utiles/ApiError.js";
import { ApiResponse } from "../utiles/ApiResponse.js";
import { Video } from "../models/video.model.js";
import { User } from "../models/user.model.js";
import mongoose from "mongoose";

const getChannelStats = asyncHandler(async (req, res) => {
    const { channelId } = req.params;

    if (!channelId) {
        throw new ApiError(400, "ChannelId is required");
    }

    const user = await User.findById(channelId).lean();

    if (!user) {
        throw new ApiError(404, "Channel not found");
    }

    const getChannelStats = await Video.aggregate([
        {
            $match: {
                owner: new mongoose.Types.ObjectId(channelId)
            }
        },
        {
            $lookup: {
                from: "likes",              
                localField: "_id",          
                foreignField: "video",      
                as: "videoLikes"
            }
        },
        {
            $addFields: {
                likeCount: {
                    $sum: {
                        $map: {
                            input: "$videoLikes",
                            as: "likeDoc",
                            in: { $size: "$$likeDoc.likes" }
                        }
                    }
                }
            }
        },
        {
            $group: {
                _id: null,
                totalViews: { $sum: "$views" },
                totalLikes: { $sum: "$likeCount" },
                totalVideos: { $sum: 1 }
            }
        }
    ]);

    const stats = getChannelStats[0] || {
        totalViews: 0,
        totalLikes: 0,
        totalVideos: 0
    };

    const totalSubscribers = user.subscriber?.length || 0;

    const finalStats = {
        totalVideos: stats.totalVideos,
        totalViews: stats.totalViews,
        totalLikes: stats.totalLikes,
        totalSubscribers
    };

    return res.status(200).json(
        new ApiResponse(200, finalStats, "Channel stats fetched successfully")
    );
});




const channelVideos = asyncHandler(async (req , res) => {
    const{ userId} = req.params;

    if (!userId) {
        throw new ApiError(400 , " userId is missing")
    }

    const allUploadedVideos = await Video.find({uploadedBy :userId})

    if (!allUploadedVideos || allUploadedVideos.length === 0) {
        throw new ApiError(400,"No video found on channel")
    }

    res.status(200)
    .json(new ApiResponse(200 , allUploadedVideos , "all uploaded video fetched successfully"))

})

export {
    getChannelStats,
    channelVideos
}