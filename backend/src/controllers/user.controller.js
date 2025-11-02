import { ApiError } from "../utiles/ApiError.js";
import { asyncHandler } from "../utiles/asyncHandler.js";
import { User } from "../models/user.model.js";
import { CloudinaryFileUploder } from "../utiles/cloudinary.js";
import { ApiResponse } from "../utiles/ApiResponse.js";
import jwt from "jsonwebtoken"
import mongoose, { startSession } from "mongoose";


const genrateAccessAndRefereshToken =  async (userId) => {
    const user = await User.findById(userId)
    const accessToken =  user.generatAccessToken()
    const refreshToken =  user.generatRefereshToken()
    
     user.refreshToken = refreshToken
     await user.save({validateBeforeSave:false})

    return{accessToken , refreshToken}
}


const registerUser = asyncHandler( async (req , res) => {
   // get the datails from the fromtened
   // checked the feilds are not empty
   // checked user detailes not exist already
   // checked for avtar and coverimage 
   // uplode  the avtar on the cloudinary
   // create the user in the database
   // removed password and refesesh token feild from the risponse
   // checked the user create successfully 
   //   retuen response

const {username, email , fullname , password} = req.body
// console.log("email:",email);

if (
    [username , email , fullname , password].some((feilds) => 
    feilds?.trim() === "" )
) {
    throw new ApiError (400 , "All feilds are required")
}
 
const existedUser = await User.findOne({
    $or:[{username}, {email}]
})

if (existedUser) {
    throw new ApiError("409","This Username and Email already Exist")
}

const avatarlocalFilePath = req.files?.avatar[0]?.path;
// console.log(req.body);

//const coverimagelocalFilePath = req.files?.coverimage[0]?.path;

let coverimagelocalFilePath;

if (req.files && Array.isArray(
    req.files.coverimage) && req.files.coverimage.length > 0
) 
{
    coverimagelocalFilePath = req.files.coverimage[0].path
}

if (!avatarlocalFilePath) {
    throw new ApiError(400 , "Avatar is  required")
}

const avatar = await  CloudinaryFileUploder(avatarlocalFilePath);
const coverimage = await  CloudinaryFileUploder(coverimagelocalFilePath);

if (!avatar) {
    throw new ApiError(400, "Avatar file is  required")
}

const user = await User.create({
    username: username.toLowerCase(),
    avatar: avatar.url,
    coverimage: coverimage?.url || "",
    email,
    password,
    fullname,
})

const createdUser = await User.findById(user._id).select(
    "-password -refreshTokenf"
)

if (!createdUser) {
    throw new ApiError(500, "Something went wrong while registering the User")
}

return res.status(201).json(
    new ApiResponse(200 , createdUser, "User created sucessfully")
)

})


const loginUser = asyncHandler(async (req , res) => {
    // get the data from ----> req.body
    // choose to login with email and username
    // find the user in the database 
    // checked the password
    // generate the access and refersh token 
    // send the cookie response 

    const{username , email ,password} =  req.body;
    //console.log(req.body.password);
    

    if (!username && !email) {
        throw new ApiError(400,"Username and Email is not Valid")
    }

   const user = await User.findOne({
        $or:[{username},{email}]
    }).select("+password")

    if (!user) {
        throw new ApiError(401,"Username and Email are not Found ")
    }

    const isPasswordvalid = await  user.isPasswordCorrect(password)

    if (!isPasswordvalid) {
        throw new ApiError(401 , "Password is not Correct Please fill the right Password")
    }

   const {refreshToken , accessToken} = await genrateAccessAndRefereshToken(user._id)

   const loggedIn = await User.findById(user._id)
   .select("-password -refreshToken")

   const options = {
    httpOnly : true,
    secure: true,
   }

   return res.status(200)
   .cookie("accessToken" , accessToken ,options)
   .cookie("refreshToken",refreshToken , options)
   .json( new ApiResponse(200,{user:loggedIn , accessToken,refreshToken},"loggedIn successfully"))
    
})


const logoutUser = asyncHandler(async (req , res , next) => {
   await  User.findByIdAndUpdate(
        req.user._id,
        {
            $unset:{
               refreshToken:1 ,
            }
        },
        {
             new:true
        } 
    )
    const options = {
    httpOnly : true,
    secure: true,
   }

   res.status(200)
   .clearCookie("accessToken",options)
   .clearCookie("refreshToken",options)
   .json(new ApiResponse(200,{} , "User logout Sucessfully"))
})

const refreshAccessToken = asyncHandler(async(req , res) => {
   const incomingRefershToken = req.cookies.refreshToken || req.bady.refreshToken;

   if (!incomingRefershToken) {
    throw new ApiError(401,"unauthorized request")
   }

  try {
    const decodedRefreshToken = jwt.verify(incomingRefershToken,
      process.env.REFERESH_TOKEN_SECRET)
  
     const user = await User.findById(decodedRefreshToken?._id)
  
     if (!user) {
      console.log(401,"Invalid refreshToken");
     }
  
     if (incomingRefershToken !== user.refreshToken) {
      console.log(401,"Refresh token is expired or used");
     }
  
     const options = {
      httpOnly : true,
      secure: true,
     }
  
    const {accessToken ,newRefreshToken} = await genrateAccessAndRefereshToken(user._id)
  
      return res.status(200)
     .clearCookie("accessToken",accessToken ,options)
     .clearCookie("refreshToken",newRefreshToken , options)
     .json(new ApiResponse(
      200,
      {accessToken ,refreshToken: newRefreshToken},
      "Access Token refreshed successfully"))
  } catch (error) {
    throw new ApiError(401,error?.message || "Invalid refresh token")
  }

})

const changeCurrentPassword = asyncHandler(async(req , res) => {
    const{oldPassword , newPassword } =  req.body

    const user = await User.findById(req.user?._id).select("+password")

    if (!user) {
        throw new ApiError(400 , "User not found ")
    }

    const isPasswordCorrect = await user.isPasswordCorrect(oldPassword)

    if (!isPasswordCorrect) {
        throw new ApiError(401, "Password is Invalid")
    }


    user.password = newPassword

    await user.save({validateBeforeSave:false})

    return res.status(200)
    .json( new ApiResponse (200 ,{},"Password changed successfully")
)
})

const getCurrentUser  = asyncHandler(async(req , res) => {
    return res.status(200)
    .json(new ApiResponse(200 , req.user , "User fetch successfully"))
})

const updateAccountDetails = asyncHandler(async (req, res) => {
  const { fullname, email } = req.body;


  const updateFields = {};


  if (fullname) updateFields.fullname = fullname;
  if (email) updateFields.email = email;


  if (req.files?.avatar?.[0]?.path) {
    const avatar = await CloudinaryFileUploder(req.files.avatar[0].path);
    if (!avatar.url) {
      throw new ApiError(401, "Avatar file upload failed");
    }
    updateFields.avatar = avatar.url;
  }


  if (req.files?.coverImage?.[0]?.path) {
    const coverImage = await CloudinaryFileUploder(req.files.coverImage[0].path);
    if (!coverImage.url) {
      throw new ApiError(401, "Cover image file upload failed");
    }
    updateFields.coverimage = coverImage.url;
  }


  if (Object.keys(updateFields).length === 0) {
    throw new ApiError(400, "No update fields provided");
  }


  const user = await User.findByIdAndUpdate(
    req.user?._id,
    { $set: updateFields },
    { new: true }
  ).select("-password");

  return res
    .status(200)
    .json(new ApiResponse(200, user, "Account details updated successfully"));
});


const getUserChannelProfile = asyncHandler(async(req , res) => {
    const {username} = req.params
    if (!username?.trim()) {
        throw new ApiError(400 , "Username is missing ")
    }
  const channel = await User.aggregate([
        {
            $match:{
                username:{$regex:`^${username}$`,$options:"i"},
            },
        },
        {
            $lookup:{
                from:"subscriptions",
                localField:"_id",
                foreignField:"channel",
                as:"subscribers",
            }
        },
        {
            $lookup:{
                from:"subscriptions",
                localField:"_id",
                foreignField:"subscriber",
                as:"subscriberTo",
            }
        },
        {
            $addFields:{
                subscriberCount:{
                    $size:"$subscribers",
                },
                subscribedToCount:{
                    $size:"$subscriberTo"
                },
                isSubscribed:{
                    $cond:{
                        if:{$in:[req.user?._id , "$subscribers.subscriber"]},
                        then:true,
                        else:false,
                    }
                }
            }
        },
        {
            $project:{
                fullname:1,
                username:1,
                subscriberCount:1,
                subscribedToCount:1,
                email:1,
                avatar:1,
                coverimage:1,
            }
        }
    
    ])

    if (!channel || channel.length === 0) {
        throw new ApiError(401," Channel does not exist")
    }

    res.status(200).json( new ApiResponse(200,channel[0] , "User profile fetched successfully"))
})


const addToWatchHistory = asyncHandler(async (req, res) => {
  try {
    const { videoId } = req.params;
    const userId = req.user._id;

    if (!mongoose.Types.ObjectId.isValid(videoId)) {
      return res
        .status(400)
        .json(new ApiResponse(400, { message: "Invalid video ID" }));
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      [
        {
          $set: {
            watchHistory: {
              $slice: [
                {
                  $concatArrays: [
                    [{ video: new mongoose.Types.ObjectId(videoId), watchedAt: new Date() }],
                    {
                      $filter: {
                        input: "$watchHistory",
                        cond: { $ne: ["$$this.video", new mongoose.Types.ObjectId(videoId)] },
                      },
                    },
                  ],
                },
                50
              ]
            }
          }
        }
      ],
      { new: true }
    ).populate("watchHistory.video");

    if (!updatedUser) {
      return res
        .status(404)
        .json(new ApiResponse(404, { message: "User not found" }));
    }

    res.status(200).json(
      new ApiResponse(
        200,
        { success: true, data: updatedUser.watchHistory },
        "Video added to history"
      )
    );
  } catch (error) {
    throw error;
  }
});


const getUserHistory = asyncHandler(async (req, res) => {
  const history = await User.aggregate([
    { $match: { _id: new mongoose.Types.ObjectId(req.user._id) } },
    { 
      $project: {
        watchHistory: {
          $map: {
            input: "$watchHistory",
            as: "item",
            in: {
              videoId: "$$item.video",
              watchedAt: "$$item.watchedAt"
            }
          }
        }
      }
    },
    { $unwind: "$watchHistory" },
    {
      $lookup: {
        from: "videos",
        localField: "watchHistory.videoId",
        foreignField: "_id",
        as: "video",
        pipeline: [
          {
            $lookup: {
              from: "users",
              localField: "owner",
              foreignField: "_id",
              as: "owner",
              pipeline: [
                { $project: { fullname: 1, username: 1, avatar: 1 } }
              ]
            }
          },
          { $addFields: { owner: { $first: "$owner" } } }
        ]
      }
    },
    { $unwind: "$video" },
    {
      $project: {
        _id: 0,
        video: 1,
        watchedAt: "$watchHistory.watchedAt"
      }
    },
    { $sort: { watchedAt: -1 } }
  ]);

  if (!history.length) {
    return res.status(404).json(new ApiResponse(404, [], "User not found"));
  }

  res.status(200).json(new ApiResponse(200, history, "Watch history fetched successfully"));
});






export {
    registerUser,
    loginUser,
    logoutUser,
    refreshAccessToken,
    changeCurrentPassword,
    getCurrentUser,
    updateAccountDetails,
    getUserChannelProfile,
    addToWatchHistory,
    getUserHistory,
}