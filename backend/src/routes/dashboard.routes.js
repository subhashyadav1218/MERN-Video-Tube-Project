import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { 
    channelVideos,
    getChannelStats 
}
 from "../controllers/dashboard.controller.js";



const router = Router()

router.use(verifyJWT)

router.route("/stats/:channelId").get(getChannelStats)
router.route("/getallvideos").get(channelVideos)



export default router