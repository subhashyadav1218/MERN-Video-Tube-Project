import { createSlice , createAsyncThunk } from "@reduxjs/toolkit";
import playlistService from "../services/playlistServiceApi";


const createplayList = createAsyncThunk("playlist/create", async(data ,thunkAPI) => {
    try {
       const response = await playlistService.createplayList(data)
       return response 
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
});

const getPlayListById = createAsyncThunk("playlist/getbyId" , async(data , thunkAPI) => {
    try {
       const response = await playlistService.getPlayListById(data)
       return response; 
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
});

const updatePlayList = createAsyncThunk("playlist/update", async(data , thunkAPI) => {
    try {
        const response = await playlistService.updatePlayList(data)
        return response;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
});

const deletePlayList = createAsyncThunk("playlist/delete", async(data , thunkAPI) => {
    try {
        const response = await playlistService.deletePlayList(data)
        return response;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
});

const addVideoToPlayList = createAsyncThunk("playlist/addvideo" , async(data , thunkAPI) => {
    try {
        const response = await playlistService.addVideoToPlayList(data)
        return response;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
});

const removeVideoFromPlayList = createAsyncThunk("playlist/removevideo", async(data , thunkAPI) => {
    try {
        const response = await playlistService.removeVideoFromPlayList(data)
        return response
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
})

const getUserPlayList = createAsyncThunk("playlist/getuserplaylist" , async(data , thunkAPI) => {
    try {
       const response = await playlistService.getUserPlayList(data)
       return response; 
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
})



const initialState = {
    playlist:[],
    error:null,
    loading:false,
    createPlaylistResponse:null,
    getPlaylistByIdResponse:null,
    updatePlaylistResponse:null,
    deletePlaylistResponse:null,
    addVideoResponse:null,
    removeVideoResponse:null,
    getUserPlaylistResponse:null
}


const playlistSlice = createSlice({
    name:"playlist",
    initialState,
    reducers:{
        clearplaylist:(state) => {
            state.playlist = []
        },

        clearerror: (state) => {
            state.error = null
        },
        clearCreatePlaylistResponse:(state) => {
            state.createPlaylistResponse = null
        },
        clearGetPlaylistByIdResponse:(state) => {
            state.getPlaylistByIdResponse = null
        },
        clearPlaylistUpdateResponse:(state) => {
            state.updatePlaylistResponse = null
        },
        clearPlaylistDeleteResponse:(state) => {
            state.deletePlaylistResponse = null
        },
        clearAddVideoResponse:(state) => {
            state.addVideoResponse = null
        },
        clearRemoveVideoResponse:(state) => {
            state.removeVideoResponse = null
        },
        clearGetUserPlaylistResponse:(state) => {
            state.getUserPlaylistResponse = null
        }

    },
    extraReducers:(builder) => {
        builder
        // createPlaylist
        .addCase(createplayList.pending , (state) => {
            state.loading = true;
            state.error = null
        })
        .addCase(createplayList.fulfilled , (state , action) => {
            state.loading = false;
            state.createPlaylistResponse = action.payload
        })
        .addCase(createplayList.rejected , (state ,action) => {
            state.loading = false;
            state.error = action.payload
        })
        //getPlaylistById

        .addCase(getPlayListById.pending, (state) => {
            state.loading = true;
            state.error = null
        })
        .addCase(getPlayListById.fulfilled , (state , action) => {
            state.loading = false;
            state.getPlaylistByIdResponse = action.payload
        })
        .addCase(getPlayListById.rejected , (state , action) => {
            state.loading = false;
            state.error = action.payload
        })
        //UpdatePlaylist

        .addCase(updatePlayList.pending , (state) => {
            state.loading = true;
            state.error = null
        })

        .addCase(updatePlayList.fulfilled , (state , action) => {
            state.loading = false;
            state.updatePlaylistResponse = action.payload
        })

        .addCase(updatePlayList.rejected, (state , action) => {
            state.loading = false;
            state.error = action.payload
        })

        //deletePlaylist

        .addCase(deletePlayList.pending , (state) => {
            state.loading = true;
            state.error = null
        })

        .addCase(deletePlayList.fulfilled , (state , action) => {
            state.loading = false;
            state.deletePlaylistResponse = action.payload
        })

        .addCase(deletePlayList.rejected,(state , action) => {
            state.loading = false;
            state.error = action.payload
        })

        // addVideoInPlaylist

        .addCase(addVideoToPlayList.pending, (state) => {
            state.loading = true;
            state.error = null
        })

        .addCase(addVideoToPlayList.fulfilled , (state , action) => {
            state.loading = false;
            state.addVideoResponse = action.payload
        })
        .addCase(addVideoToPlayList.rejected , (state , action) => {
            state.loading = false;
            state.error = action.payload
        })
        // removeVideo

        .addCase(removeVideoFromPlayList.pending , (state) => {
            state.loading = true;
            state.error = null
        })
        .addCase(removeVideoFromPlayList.fulfilled,(state , action) => {
            state.loading = false;
            state.removeVideoResponse = action.payload
        })
        .addCase(removeVideoFromPlayList.rejected,(state , action) => {
            state.loading = false;
            state.error = action.payload
        })
        // getUserPlaylist
        .addCase(getUserPlayList.pending,(state) => {
            state.loading = true;
            state.error = null
        })
        .addCase(getUserPlayList.fulfilled,(state, action) => {
            state.loading = false;
            state.getUserPlaylistResponse = action.payload
        })
        .addCase(getUserPlayList.rejected,(state , action) => {
            state.loading = false;
            state.error = action.payload
        } )
    }

})


export const {
    clearplaylist,
    clearerror,
    clearCreatePlaylistResponse,
    clearGetPlaylistByIdResponse,
    clearPlaylistUpdateResponse,
    clearPlaylistDeleteResponse,
    clearAddVideoResponse,
    clearRemoveVideoResponse,
    clearGetUserPlaylistResponse

} = playlistSlice.actions;

export default playlistSlice.reducer;