import { asyncHandler } from "../utiles/asyncHandler.js";
import { ApiError } from "../utiles/ApiError.js";
import { ApiResponse } from "../utiles/ApiResponse.js";
import { PlayList } from "../models/playlist.model.js";




const createPlayList = asyncHandler(async (req , res) => {
    const{name , description , videoId} = req.body

    if (!name || !description || !videoId) {
        throw new ApiError(400,"all fields are required")
    }

   const createPlayList = await PlayList.create({
        name:name,
        description:description,
        Video:[videoId],
        owner:req.user._id, 
    })

    if (!createPlayList) {
        throw new ApiError(400 , "something went wrong while creating the playlist")
    }

    res.status(200)
    .json(new ApiResponse(200 , createPlayList , "playlist create successfully"))
})


const getUserPlayList = asyncHandler(async (req , res) => {
    const {userId} = req.params;
    
    if (!userId) {
        throw new ApiError(400,"userId is missing")
    }

   const findPlayList = await PlayList.find({owner:userId}).populate("Video")

   if (!findPlayList) {
    throw new ApiError(400,"playlist not found")
   }

   res.status(200)
   .json(new ApiResponse(200,findPlayList , "playlist feched successfully"))
})

const getPlayListById = asyncHandler(async (req , res) => {
    const{playlistId} = req.params

    if (!playlistId) {
        throw new ApiError(400,"playlistId is missing")
    }

    const playListFindById = await PlayList.findById(playlistId)
    .populate("Video")
    .populate("owmer","username")


     if (!playListFindById) {
        throw new ApiError(400,"no playlist found")
     }

     res.status(200)
     .json(new ApiResponse(200 , playListFindById , "playlist fetched successfully"))
})

const addVideoToPlayList = asyncHandler(async (req , res) => {
    const {playlistId ,videoId} = req.params;

    if (!playlistId || !videoId) {
        throw new ApiError(400,"playlistId or videoId is missing")
    }

   const findPlayList = await PlayList.findById(playlistId)

   if (!findPlayList) {
    throw new ApiError(400,"No playlist found")
   }

    findPlayList.Video.push(videoId)
    await findPlayList.save()

    res.status(200)
    .json(new ApiResponse(200 , findPlayList , "video added in playlist successfully"))
})

const removeVideoFromPlayList = asyncHandler(async (req , res) => {
    const{playlistId , videoId} = req.pramas

    if (!playlistId || !videoId) {
        throw new ApiError(400,"playlistId and videoId is missing")
    }

    const findPlaylist = await PlayList.findById(playlistId)

    if (!findPlaylist) {
        throw new ApiError(400,"No playlist found")
    }
    findPlaylist.Video.pull(videoId)
    await findPlaylist.save()

    res.status(200)
    .json(new ApiResponse(200 , findPlaylist , "video remove from playlist successfully"))
})

const deletePlayList = asyncHandler(async (req ,res) => {
    const{playlistId} = req.params

    if (!playlistId) {
        throw new ApiError(400,"playlistId is missing")
    }
   const deletePlaylist = await PlayList.findByIdAndDelete(playlistId)

   if (!deletePlaylist) {
    throw new ApiError(400,"playlist not found or already delete")
   }

   res.status(200)
   .json(new ApiResponse(200,{} ,"playlist deleted successfully"))
})

const updatePlayList = asyncHandler(async (req ,res) => {
    const{playlistId} = req.params;
    const {name , description} = req.body

    if (!playlistId) {
        throw new ApiError(400 , "playlistId is missing")
    }
    if (!name || !description) {
        throw new ApiError(400 , "all fields are required")
    }

    const checkePlaylistExist = await PlayList.findById(playlistId)
    if (!checkePlaylistExist) {
        throw new ApiError(400,"playlist does not exist")
    }

   const updatedPlayList = await PlayList.findByIdAndUpdate(
        playlistId,
        {
            $set:{
                name:name,
                description:description
            }
        },
        {
            new:true,
        }
    )

    res.status(200)
    .json(new ApiResponse(200 , updatedPlayList ,"playlist updated successfully"))

})


export{
    createPlayList,
    getUserPlayList,
    getPlayListById,
    addVideoToPlayList,
    removeVideoFromPlayList,
    deletePlayList,
    updatePlayList
}