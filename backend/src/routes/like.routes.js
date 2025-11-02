import {Router} from "express"
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { 
    getAllLikeVideo,
    toggleCommentLike,
    toggleTweetLike,
    toggleVideoLike
} 
 from "../controllers/like.controller.js";


const router = Router();

router.use(verifyJWT)

router.route("/toggled/v/:videoId").post(toggleVideoLike)
router.route("/toggled/c/:commentId").post(toggleCommentLike)
router.route("/toggled/t/:tweetId").post(toggleTweetLike)
router.route("/videos/:videoId").get(getAllLikeVideo)

export default router;