import { createSlice , createAsyncThunk } from "@reduxjs/toolkit";
import tweetService from "../services/tweetServiceApi";


const createTweet = createAsyncThunk("tweet/create", async(data,thunkAPI) => {
    try {
        const response = await tweetService.createTweet(data)
        return response;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message)
    }
})

const getUserTweet = createAsyncThunk("tweet/get",async(params , thunkAPI) => {
    try {
        const response = await tweetService.getUserTweet(params)
        return response;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message)
    }
})

const updateTweet = createAsyncThunk("tweet/update", async(data , thunkAPI) => {
    try {
        const response = await tweetService.updateTweet(data)
        return response;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message)
    }
})

const deleteTweet = createAsyncThunk("tweet/delete", async(data , thunkAPI) => {
    try {
        const response = await tweetService.deleteTweet(data)
        return response;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message)
    }
})



const initialState = {
    tweets:[],
    loading:null,
    error:null,
    uploadResponse:null,
    getResponse:null,
    updateResponse:null,
    deleteResponse:null,
}

const tweetSlice = createSlice({
    name:"tweets",
    initialState,
    reducers:{
        clearTweet:(state) => {
            state.tweets = [];
        },

        clearError:(state) => {
            state.error = null;
        },

        clearUploadTweetResponse:(state) => {
            state.uploadResponse = null;
        },

        clearGetTweetResponse: (state) => {
            state.getResponse = null ;
        },

        clearUpdateTweetResponse: (state) => {
            state.updateResponse = null;
        },

        clearDeleteTweetResponse:(state) => {
            state.deleteResponse = null;
        }
    },

    extraReducers:(builder) => {
        builder
        // addTweets
        .addCase(createTweet.pending,(state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(createTweet.fulfilled, (state , action) => {
            state.loading = false;
            state.uploadResponse = action.payload;
        })

        .addCase(createTweet.rejected,(state , action) => {
            state.loading = false;
            state.error = action.payload;
        })

        // getUserTweet
        .addCase(getUserTweet.pending,(state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(getUserTweet.fulfilled,(state , action) => {
            state.loading = false;
            state.getResponse = action.payload;
            state.tweets = action.payload;
        })

        .addCase(getUserTweet.rejected,(state , action) => {
            state.loading = false;
            state.error = action.payload
        })

        //updateTweet
        .addCase(updateTweet.pending,(state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(updateTweet.fulfilled,(state , action) => {
            state.loading = false;
            state.updateResponse = action.payload;
        })

        .addCase(updateTweet.rejected,(state , action) => {
            state.loading = false;
            state.error = action.payload
        })

        // deleteTweet
        .addCase(deleteTweet.pending,(state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(deleteTweet.fulfilled,(state , action) => {
            state.loading = false;
            state.deleteResponse = action.payload;
        })

        .addCase(deleteTweet.rejected,(state , action) => {
            state.loading = false;
            state.error = action.payload
        })

    }
})

export const {
    clearTweet,
    clearError,
    clearUploadTweetResponse,
    clearGetTweetResponse,
    clearUpdateTweetResponse,
    clearDeleteTweetResponse,
} = tweetSlice.actions;
export default tweetSlice.reducer;