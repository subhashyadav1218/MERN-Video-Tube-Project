import {configureStore} from "@reduxjs/toolkit"
import authReducer from "./authSlice"
import videoReducer from "./videoSlice"
import commentReducer from "./commentSlice"
import tweetReducer from "./tweetSlice"
import playlistReducer from "./playlistSlice"
import likeReducer from "./likeSlice"
import subscriptionReducer from "./subscription.Slice"

const store = configureStore({
    reducer:{
        auth:authReducer,
        video:videoReducer,
        comment:commentReducer,
        tweet: tweetReducer,
        playlist:playlistReducer,
        like:likeReducer,
        subscription:subscriptionReducer,
    },
})


export default store;