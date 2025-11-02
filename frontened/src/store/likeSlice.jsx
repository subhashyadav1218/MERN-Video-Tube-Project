import { createSlice , createAsyncThunk } from "@reduxjs/toolkit";
import likeService from "../services/likeServiceApi";


export const toggleVideoLike = createAsyncThunk("like/videolikes", async(videoId , thunkAPI) => {
    try {
        const response = await likeService.toggleVideoLike(videoId)
        console.log("Toggle Like API response:", response.data); 
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
})


export const getAllLikeOnVideo = createAsyncThunk("like/allLikesOnVideo",async (videoId, thunkAPI) => {
    try {
        const response = await likeService.getAllLikeOnVideo(videoId)
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message); 
    }
}) 


const initialState = {
    likedVideos:[],
    isLiked: false,
    likeCount:0,
    error:null,
    loading:false,
}

const likeSlice = createSlice({
    name:"like",
    initialState,
    reducers:{
        clearlike:(state) => {
            state.likedVideos = [];
        },
        clearerror:(state) => {
            state.error = null;
        },
        clearVideoLikeState:(state) => {
            state.isLiked = false;
        },

        clearAllLikedVideoState:(state) => {
            state.likedVideos = [];
            state.likeCount = 0;
            state.isLiked = false;
        }
    },
    extraReducers:(builder) => {
        builder
        // toggleLikeVideo
        .addCase(toggleVideoLike.pending , (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(toggleVideoLike.fulfilled , (state , action) => {
            state.loading = false;
            state.isLiked = action.payload.isLiked;
            state.likeCount = action.payload.likeCount ?? state.likeCount;
        })
        .addCase(toggleVideoLike.rejected , (state , action) => {
            state.loading = false;
            state.error = action.payload
        })

        // getAllLikeOnvideos
        .addCase(getAllLikeOnVideo.pending , (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(getAllLikeOnVideo.fulfilled , (state , action) => {
            state.loading = false;
            state.likeCount = action.payload.likeCount ?? action.payload.totalLikes ?? 0;
            state.isLiked = action.payload.isLiked ?? false;
        })
        .addCase(getAllLikeOnVideo.rejected , (state , action) => {
            state.loading = false;
            state.error = action.payload;
        })

    }
})

export const{
    clearerror,
    clearlike,
    clearVideoLikeState,
    clearAllLikedVideoState,
} = likeSlice.actions;



export default likeSlice.reducer;