import { createSlice , createAsyncThunk } from "@reduxjs/toolkit";
import authService from "../services/authServiceApi"



export const register = createAsyncThunk("user/register" , async(data , thunkAPI) => {
    try {
       const response = await authService.register(data)
       return response;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
})
export const login = createAsyncThunk("user/login",async(data , thunkAPI) => {
    try {
       const response = await authService.login(data)
       return response; 
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
})

export const getCurrentUser = createAsyncThunk("user/get-current-user",async({userId} , thunkAPI) => {
    try {
        const response = await authService.getCurrentUser(userId)
        return response;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
})

export const changeCurrentPassword = createAsyncThunk("user/change-current-password",async(data,thunkAPI) => {
    try {
      const response = await authService.changeCurrentPassword(data)
      return response;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
})

export const updateAccountDetails = createAsyncThunk("user/update-account-details" , async(data , thunkAPI) => {
    try {
        const response = await authService.updateAccountDetails(data)
        return response;
    } catch (error) {
         return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
})

export const getChannelProfile = createAsyncThunk("user/get-channel-profile",async(username,thunkAPI) => {
    try {
       const response = await authService.getChannelProfile(username)
       //console.log("thunk recived",);
       return response; 
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message); 
    }
})

export const addToHistory = createAsyncThunk(
  "user/addToHistory",
  async (videoId, thunkAPI) => {
    try {
      const response = await authService.addToHistory(videoId);
      return response; 
    } catch (error) {
      return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
  }
);

export const getUserHistory = createAsyncThunk("user/get-channel-history", async( userId, thunkAPI) => {
   // console.log("Thunk called with:", userId);
    try {
       const response = await authService.getUserHistory(userId)
       return response; 
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message); 
    }
})



const initialState = {
    user: null,
    error:null,
    isregister:null,
    isLoggedIn:false,
    loading:false,
    currentUser:null,
    changePassword:null,
    updateAccountDetails:null,
    channelProfile:null,
    history:[],
}


const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{
        clearloginState:(state , action) => {
            state.user = action.payload;
            state.isLoggedIn = true
        },
        clearlogoutState: (state) => {
            state.user = null;
            state.isLoggedIn = false
        },
        clearCurrentUserState:(state) => {
            state.currentUser = null,
            state.error = null
        },
        resetChangePasswordState: (state) => {
             state.changePassword = null;
             state.error = null;
        },
        clearUpdateAccountState:(state) => {
            state.updateAccountDetails = null;
            state.error = null;
        },
        clearGetChannelProfileState:(state) => {
            state.channelProfile = null;
            state.error = null;
        },
        clearGetUserHistoryState:(state) => {
            state.history = [];
            state.error = null;
        }

    },
    extraReducers:(builder) => {
        builder
        //registerUser
        .addCase(register.pending,(state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(register.fulfilled , (state ,action) => {
            state.loading = false;
            state.isregister = action.payload;
        })
        .addCase(register.rejected,(state , action) => {
            state.loading = false;
            state.error = action.payload;
        })
        //loginUser
        .addCase(login.pending,(state) => {
            state.loading = true;
            state.error = null;
        }) 
        .addCase(login.fulfilled,(state , action) => {
           // console.log("LOGIN RESPONSE:", action.payload)
            state.loading = false;
            state.user = action.payload.data.user
            state.isLoggedIn = true;
        })
        .addCase(login.rejected,(state , action) => {
            state.loading = false;
            state.error = action.payload;
        })
        // getCurrentPassword
        .addCase(getCurrentUser.pending,(state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(getCurrentUser.fulfilled , (state , action) => {
            state.loading = false;
            state.currentUser = action.payload;
        })
        .addCase(getCurrentUser.rejected,(state , action) => {
            state.loading = false;
            state.error = action.payload;
        })

        //changeCurrentPassword
        .addCase(changeCurrentPassword.pending,(state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(changeCurrentPassword.fulfilled,(state , action) => {
            state.loading = false;
            state.changePassword = action.payload;
        })

        .addCase(changeCurrentPassword.rejected,(state , action) => {
            state.loading = false;
            state.error = action.payload;
        })

        // updateAccountDetails

        .addCase(updateAccountDetails.pending ,(state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(updateAccountDetails.fulfilled,(state , action) => {
            state.loading = false;
            state.updateAccountDetails = action.payload;
        })
        .addCase(updateAccountDetails.rejected , (state , action) => {
            state.loading = false;
            state.error = action.payload;
        })


        //getchannelProfile
        .addCase(getChannelProfile.pending,(state) => {
            state.loading = true;
            state.error = null;
            state.channelProfile = null;
        })

        .addCase(getChannelProfile.fulfilled,(state , action) => {
            state.loading = false;
           // console.log("reducer Saving:", action.payload);
            state.channelProfile = action.payload.data;
        })

        .addCase(getChannelProfile.rejected,(state , action) => {
            state.loading = false;
            state.error = action.payload;
        })
        //addWatchHistory


        .addCase(addToHistory.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
       
      .addCase(addToHistory.fulfilled, (state, action) => {
         state.loading = false;
         state.history = action.payload.data;
        })

      .addCase(addToHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        })

    
        // getuserHistory
        .addCase(getUserHistory.pending,(state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(getUserHistory.fulfilled,(state, action) => {
            state.loading = false;
            state.history = action.payload.data;
        })

        .addCase(getUserHistory.rejected,(state , action) => {
            state.loading = false;
            state.error = action.payload;
        })
    }
});

export const {
     clearloginState,
     clearlogoutState ,
     clearCurrentUserState,
     resetChangePasswordState,
     clearUpdateAccountState,
     clearGetChannelProfileState,
     clearGetUserHistoryState

    }
      = authSlice.actions;

export default authSlice.reducer;