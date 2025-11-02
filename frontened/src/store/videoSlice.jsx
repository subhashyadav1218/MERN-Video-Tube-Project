import  {createSlice , createAsyncThunk } from "@reduxjs/toolkit"
import videoServices from "../services/videoServiceApi"


export const getAllVideos = createAsyncThunk("video/getAll" , async(data , thunkAPI) => {
    try {
        const response = await videoServices.getAllVideos(data)
        return response.data.videos
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message)
    }
})

export const publishVideo = createAsyncThunk("video/upload" , async(data , thunkAPI) => {
    try {
        const response = await videoServices.publishVideo(data)
        return response
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message)
    }
})

export const  getVideoById = createAsyncThunk("video/getById" , async( videoId ,thunkAPI) => {
    try {
        const response = await videoServices.getVideoById(videoId)
        return response;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message)
    }
})

export const deleteVideo = createAsyncThunk("video/delete" , async( videoId,thunkAPI) => {
    try {
        const response = await videoServices.deleteVideo(videoId)
        return response;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message)
    }
})

export const updateVideo = createAsyncThunk("video/update", async({videoId , data , token} ,thunkAPI) => {
    try {
        const response = await videoServices.updateVideo(videoId , data , token)
        return response;
    } catch (error) {
        const message =
        error.response?.data?.message || 
        error.message ||                  
        "Something went wrong";         
      console.error("Thunk updateVideo failed:", message);
      return thunkAPI.rejectWithValue(message);
    }
})


const initialState = {
    videos:[],
    currentVideo:null,
    loading:false,
    error:null,
    uploadVideo:null,
    DeleteVideo:null,
    updateVideo:null,
    hasMore: true,
}

const videoSlice = createSlice({
    name: "videos",
    initialState,
    reducers:{
    clearvideo: (state) => {
            state.videos = [];
        },

    clearerror:(state) => {
        state.error = null;
    },

    clearUploadState:(state) => {
        state.uploadVideo = null;
    },

    clearUpdateState:(state) => {
        state.updateVideo = null;
    },
    clearDeleteState:(state) => {
        state.DeleteVideo = null;
    }


    },
    extraReducers: (builder) => {
        builder
        .addCase(getAllVideos.pending , (state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(getAllVideos.fulfilled , (state ,action) => {
           // console.log("API Response:", action.payload);
            state.loading = false;
            if (action.meta.arg.page > 1) {
                state.videos = [...state.videos , ...action.payload]
            }else{
                state.videos = action.payload
            }
            state.hasMore = action.payload.length > 0 ;
        })

        .addCase(getAllVideos.rejected , (state ,action) => {
            state.loading = false;
            state.error = action.payload;
        })


        // publishVideo

        .addCase(publishVideo.pending , (state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(publishVideo.fulfilled , (state , action) => {
            state.loading = false;
            state.uploadVideo = action.payload;
        })

        .addCase(publishVideo.rejected,(state , action) => {
            state.loading = false;
            state.error = action.payload;
        })

        //getVideoById

        .addCase(getVideoById.pending , (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(getVideoById.fulfilled, (state , action) => {
            state.loading = false;
            state.currentVideo = action.payload;
        })

        .addCase(getVideoById.rejected,(state , action) => {
            state.loading = false;
            state.error = action.payload;
        })

        //DeleteVideo

        .addCase(deleteVideo.pending , (state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(deleteVideo.fulfilled, (state , action) => {
            state.loading = false;
            state.DeleteVideo = action.payload;
        })

        .addCase(deleteVideo.rejected , (state , action) => {
            state.loading = false;
            state.error = action.payload;
        })

        //updateDetails
        .addCase(updateVideo.pending , (state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(updateVideo.fulfilled , (state , action) => {
            state.loading = false;
            state.updateVideo = action.payload;
        })

        .addCase(updateVideo.rejected,(state , action) => {
            state.loading = false;
            state.error = action.payload;
        })

    }

})

export const {
    clearvideo,
    clearerror,
    clearUploadState,
    clearUpdateState,
    clearDeleteState
} = videoSlice.actions;

export default videoSlice.reducer;