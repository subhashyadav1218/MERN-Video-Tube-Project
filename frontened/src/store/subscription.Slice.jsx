import subscriptionService from "../services/subscriptionServiceApi"
import { createSlice,createAsyncThunk } from "@reduxjs/toolkit"


export const subscribedChannel = createAsyncThunk("channel-subscribed" , async(channelId ,thunkAPI) => {
    try {
        const response = await subscriptionService.getSubscribedChannel(channelId)
        return response.data;
    } catch (error) {
       return thunkAPI.rejectWithValue(error?.response?.data?.message); 
    }
})

export const toggleSubscription = createAsyncThunk("toggle-subscription" ,async(channelId , thunkAPI) => {
    try {
        const response = await subscriptionService.toggleSubcription(channelId)
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message); 
    }
})

export const userChannelSubcriber = createAsyncThunk("channel-subscriber", async(channelId , thunkAPI) => {
    try {
        const response = await subscriptionService.getUserChannelSubcriber(channelId)
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
})

const initialState ={
    subscription:[],
    loading:false,
    error:null,
    isSubscribed:false,
    subscriberCount:0,
    subscribedChannel:null,
    userChannelSubscribers:null
}

const subscriptionSlice = createSlice({
    name:"subscription",
    initialState,
    reducers:{
        clearSubscriptionState: (state) => {
            state.subscription = [];
        },
        clearSubscriptionErrorState: (state) => {
            state.error = null;
        },
        clearToggleSubscriberState:(state) => {
            state.subscription = null;
        },
        clearUserChannelSubscriberState: (state) => {
            state.userChannelSubscribers = null;
        }
    },
    extraReducers:(builder) => {
        builder
        //SubscribedChannel
        .addCase(subscribedChannel.pending , (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(subscribedChannel.fulfilled,(state , action) => {
            state.loading = false;
            state.subscribedChannel = action.payload;
        })
        .addCase(subscribedChannel.rejected , (state , action) => {
            state.loading = false;
            state.error = action.payload;
        })

        //toggleSubcription
        .addCase(toggleSubscription.pending ,(state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(toggleSubscription.fulfilled,(state , action) => {
           // console.log("toggle subscription response ", action.payload)
            state.loading = false;

            if (!state.subscribedChannel) {
            
             state.subscribedChannel = {
                isSubscribed:action.payload.isSubscribed
             }
            }else {
                state.subscribedChannel.isSubscribed = action.payload.isSubscribed
            }
            state.subscriberCount = action.payload.subscriberCount;
        })

        .addCase(toggleSubscription.rejected ,(state , action) => {
            state.loading = false;
            state.error = action.payload;
        })

        //UserChannelSubcriber
        .addCase(userChannelSubcriber.pending , (state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(userChannelSubcriber.fulfilled,(state , action) => {
            state.loading = false;
            state.userChannelSubscribers = action.payload;
        })

        .addCase(userChannelSubcriber.rejected , (state , action) => {
            state.loading = false;
            state.error = action.payload;
        })
    }
})

export const 
{
    clearSubscriptionState,
    clearSubscriptionErrorState,
    clearToggleSubscriberState,
    clearUserChannelSubscriberState,

} = subscriptionSlice.actions;


export default subscriptionSlice.reducer
