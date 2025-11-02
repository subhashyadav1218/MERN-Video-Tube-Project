import { Router } from "express";
import {
     deleteVideo,
     getAllVideos,
     getVideoById,
     publishVideos,
     updateVideo,
     togglePublishStatus
     }
    from "../controllers/video.controller.js";

import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

// router.use(verifyJWT)


router.route("/").get(getAllVideos)
router.route("/upload").post(upload.fields([
    {
        name: "videofile",
        maxCount:1
    },
    {
        name:"thumbnail",
        maxCount:1
    }
]),
verifyJWT, publishVideos,
)

router.route("/:videoId")
.get( getVideoById)
.delete(verifyJWT ,deleteVideo)
.patch (verifyJWT, upload.single("thumbnail") , updateVideo)

router.route("/toggle/publish/:videoId").patch(verifyJWT ,togglePublishStatus);

export default router
