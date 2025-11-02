import axios from "../utils/axios"


const likeService = {
    toggleVideoLike: async(videoId , data) => {
        try {
           const res = await axios.post(`/likes/toggled/v/${videoId}`,data)
           return res.data; 
        } catch (error) {
            throw error;
        }
    },

    toggleCommentLike: async(commentId , data) => {
        try {
          const res = await axios.post(`/toggled/c/${commentId}`,data)
          return res.data;  
        } catch (error) {
            throw error
        }
    },

    toggleTweetLike: async(tweetId , data) => {
        try {
            const res = await axios.post(`/toggled/t/${tweetId}`,data)
            return res.data;
        } catch (error) {
            throw error;
        }
    },

    getAllLikeOnVideo: async(videoId , params) => {
        try {
            const res = await axios.get(`/videos/${videoId}` ,{params})
            return res.data;
        } catch (error) {
            throw error;
        }
    }
}

export default likeService;