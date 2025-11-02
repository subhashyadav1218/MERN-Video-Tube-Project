import axios from "../utils/axios";



const subscriptionService = {

    toggleSubcription: async(channelId , data) => {
        try {
            const res = await axios.post(`/subscriptions/c/${channelId}`)
            return res.data;
        } catch (error) {
            throw error;
        }
    },

    getUserChannelSubcriber: async(channelId) => {
        try {
            const res = await axios.get(`/subscriptions/c/${channelId}`)
            return res;
        } catch (error) {
            throw error;
        }
    },

    getSubscribedChannel: async(params, subscriberId ) => {
        try {
            const res = await axios.get(`/subscriptions/u/${subscriberId}`,{params})
            return res.data;
        } catch (error) {
            throw error;
        }
    },

}

export default subscriptionService;
