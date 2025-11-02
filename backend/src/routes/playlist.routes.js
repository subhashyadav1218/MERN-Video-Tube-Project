import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import {
     addVideoToPlayList,
     createPlayList,
     deletePlayList,
     getPlayListById,
     getUserPlayList,
     removeVideoFromPlayList,
     updatePlayList 
    }
      from "../controllers/playlist.controller.js";


const router = Router();

router.use(verifyJWT)

router.route("/").post(createPlayList);
router.route("/:playlistId")
.get(getPlayListById)
.patch(updatePlayList)
.delete(deletePlayList)

router.route("/add/:videoId/:playlistId").patch(addVideoToPlayList)
router.route("/remove/:videoId/:playlistId").patch(removeVideoFromPlayList)

router.route("/user/:userId").get(getUserPlayList)


export default router;