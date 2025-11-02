import { Router } from "express";
import { 
    changeCurrentPassword,
     getCurrentUser,
     getUserChannelProfile,
     getUserHistory,
     loginUser,
     logoutUser,
     refreshAccessToken,
     registerUser,
     updateAccountDetails,
     addToWatchHistory 
    }
    from "../controllers/user.controller.js";

import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";



const router = Router();

router.route("/register").post(
    upload.fields([
        {
            name: "avatar",
            maxCount: 1
        },
        {
            name: "coverimage",
            maxCount:1
        }
    ]),
    registerUser)

router.route("/login").post(loginUser)
router.route("/logout").post( verifyJWT , logoutUser)
router.route("/refresh-Token").post(refreshAccessToken)
router.route("/changecurrent-password").post(verifyJWT,changeCurrentPassword)
router.route("/getcurrent-user").get(verifyJWT , getCurrentUser)
router.route("/update-account").patch(
  verifyJWT,
  upload.fields([
    { name: "avatar", maxCount: 1 },
    { name: "coverImage", maxCount: 1 },
  ]),
  updateAccountDetails
);

router.route("/c/:username").get(verifyJWT , getUserChannelProfile)
router.post("/history/:videoId", verifyJWT, addToWatchHistory);
router.route("/history").get(verifyJWT , getUserHistory)




export  default router;
