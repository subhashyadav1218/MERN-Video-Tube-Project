import axios from  "../utils/axios"

const commentService = {
    addComment: async(videoId,commentData) => {
        try {
            const res = await axios.post(`/comments/${videoId}`,commentData)
            return res;
        } catch (error) {
            throw error;
        }
    },

    getVideoComment: async(videoId) => {
        try {
            const res = await axios.get(`/comments/${videoId}`)
            return res.data;
        } catch (error) {
            throw error;
        }
    },

    updateComment: async(commentId , data) => {
        try {
            const res = await axios.patch(`/comments/c/${commentId}`,data)
            return res.data;
        } catch (error) {
            throw error;
        }
    },

    deleteComment: async(commentId, data) => {
        try {
            const res = await axios.delete(`/comments/c/${commentId}`,data)
            return res.data;
        } catch (error) {
            throw error;
        }
    }
}

export default commentService;