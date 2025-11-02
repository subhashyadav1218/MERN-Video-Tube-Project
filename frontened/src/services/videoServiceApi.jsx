import axios from "../utils/axios";


const videoServices = {
    getAllVideos: async(params) => {
       try {
         const res = await axios.get("videos/",{params})
         return res.data;
       } catch (error) {
        throw error;
       }
    },

    publishVideo: async(data) => {
        try {
            const res = await axios.post("/videos/upload", data ,{
                headers:{
                    "Content-Type": "multipart/form-data",
                }
            })
            return res.data;
        } catch (error) {
           throw error ;
        }
    },

    getVideoById: async(videoId) => {
       // console.log( "API Call to getVideoById with:", videoId ,);
        try {
            const res = await axios.get(`/videos/${videoId}`)
            //console.log("videodata",res.data);
            return res.data;
        } catch (error) {
            throw error;
        }
    },

    deleteVideo: async( videoId , token) => {
        console.log("video Id" , videoId);
        try {
            const res = await axios.delete(`/videos/${videoId}`,{
                headers:{
                    Authorization:`Bearer ${token}`,
                },
            })
            return res
        } catch (error) {
            throw error;
        }
    },


 updateVideo: async (videoId, data, token) => {
    try {
      const res = await axios.patch(`/videos/${videoId}`,data,{
        headers:{
            Authorization:`Bearer ${token}`,
        },
      });
      return res.data;

    } catch (error) {
        console.error("Update video failed:", error.response?.data || error.message);
        throw error.response?.data || { message: "Update failed" };
    }
},


    toggledVideo: async(videoId,data) => {
        try {
           const res = await axios.patch(`/videos/toggle/publish/${videoId}`,data)
           return res.data
        } catch (error) {
            throw error
        }
    }

}


export default videoServices