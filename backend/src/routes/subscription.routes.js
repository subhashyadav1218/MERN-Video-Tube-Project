import {Router} from "express"
import { verifyJWT } from "../middlewares/auth.middleware.js"
import { 
    getSubscribedChannel,
    getUserChannelSubcriber,
     toggleSubcription
     }
      from "../controllers/subsription.controller.js"


const router = Router()


router.use(verifyJWT)

router.route("/c/:channelId")
.post(toggleSubcription)
.get(getUserChannelSubcriber);

router.route("/u/:subscriberId").get(getSubscribedChannel);


export default router;