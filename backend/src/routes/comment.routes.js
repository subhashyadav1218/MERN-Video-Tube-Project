import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import {
     addComments,
     deleteComment,
     getVideoComments,
     updateComments 
    } 
    from "../controllers/comment.controller.js";


const router = Router();

router.use(verifyJWT)

router.route("/:videoId")
.get(getVideoComments)
.post(addComments)

router.route("/c/:commentId")
.delete(deleteComment)
.patch(updateComments)





export default router