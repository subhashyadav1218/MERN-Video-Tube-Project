import axios from "../utils/axios"


const tweetService = {
    createTweet: async(data) => {
        try {
            const res = await axios.post("/",data)
            return res.data;
        } catch (error) {
           throw error; 
        }
    },

    getUserTweet: async(params , userId , data) => {
        try {
            const res = await axios.get(`/user/${userId}`, {params})
            return res.data
        } catch (error) {
            throw error;
        }
    },

    updateTweet: async(data , tweetId) => {
        try {
            const res = await axios.patch(`/${tweetId}` , data)
            return res.data
        } catch (error) {
            throw error;
        }
    },

    deleteTweet: async(tweetId , data) => {
        try {
            const res = await axios.delete(`/${tweetId}`,{data:data})
            return res.data
        } catch (error) {
            throw error;
        }
    }
}


export default tweetService;