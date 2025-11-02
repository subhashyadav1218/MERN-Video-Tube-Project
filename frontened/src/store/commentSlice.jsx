import { createSlice , createAsyncThunk } from "@reduxjs/toolkit";
import commentService from "../services/commentServiceApi";

const addComment = createAsyncThunk("comment/add" , async({videoId,commentData},thunkAPI ) => {
    try {
        const response = await commentService.addComment(videoId , commentData)
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
});

const getVideoComment = createAsyncThunk("comment/get",async(videoId , thunkAPI) => {
        try {
            const response = await commentService.getVideoComment(videoId)
            return response.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error?.response?.data?.message);
        }
});

const updateComment = createAsyncThunk("comment/update" , async(data , thunkAPI) => {
        try {
            const response = await commentService.updateComment(data)
            return response;
        } catch (error) {
            return thunkAPI.rejectWithValue(error?.response?.data?.message);
        }
});

const deleteComment = createAsyncThunk("comment/delete", async(data ,thunkAPI) => {
    try {
        const response = await commentService.deleteComment(data)
        return response;
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
});


const initialState = {
    comments:[],
    error:null,
    loading:false,
    getVideoComment:null,
    uploadComment: null ,
    updateComment:null,
    deleteComment:null,
}

const commentSlice = createSlice({
    name:"comments",
    initialState,
    reducers:{
        clearComment:(state) => {
            state.comments = [];
        },

        clearError:(state) => {
            state.error = null;
        },

        clearUploadCommentState:(state) => {
            state.uploadComment = null;
        },

        clearGetCommentState:(state) => {
            state.getVideoComment = null;
        },

        clearUpdateCommentState:(state) => {
            state.updateComment= null;
        },

        clearDeleteCommentState:(state) => {
            state.deleteComment = null;
        }
    },
    extraReducers:(builder) => {
    builder

    // AddComments
    .addCase(addComment.pending , (state) => {
        state.loading = true;
        state.error = null;
    })

    .addCase(addComment.fulfilled,(state , action) => {
        state.loading = false;
        const newComment  = action.payload.data;
        if (!Array.isArray(state.comments)) state.comments = []
        state.comments = [newComment , ...state.comments] 
    })

    .addCase(addComment.rejected,(state , action) => {
        state.loading = false;
        state.error = action.payload;
    })

    //getVideoComments

    .addCase(getVideoComment.pending,(state) => {
        state.loading = true;
        state.error = null;
    })

    .addCase(getVideoComment.fulfilled,(state , action) => {
        state.loading = false;
        state.comments = action.payload;
        state.getVideoComment = action.payload.data;
    })

    .addCase(getVideoComment.rejected,(state , action) => {
        state.loading = false;
        state.error = action.payload;
        
    })

    //updateComment
    .addCase(updateComment.pending,(state) => {
        state.loading = true;
        state.error = null;
    })

    .addCase(updateComment.fulfilled,(state , action) => {
        state.loading = false;
        state.updateComment = action.payload;
    })

    .addCase(updateComment.rejected,(state , action) => {
        state.loading = false;
        state.error = action.payload;
    })

    // deleteComment

    .addCase(deleteComment.pending,(state) => {
        state.loading = true;
        state.error = null;
    })

    .addCase(deleteComment.fulfilled,(state , action) => {
        state.loading = false;
        state.deleteComment = action.payload;
    })
    
    .addCase(deleteComment.rejected,(state , action) => {
        state.loading = false;
        state.error = action.payload;
    })

    }
})


export const {
    clearComment,
    clearError,
    clearUploadCommentState,
    clearGetCommentState,
    clearUpdateCommentState,
    clearDeleteCommentState
} = commentSlice.actions;
export {
    addComment,
    getVideoComment,
    updateComment,
    deleteComment,

}
export default commentSlice.reducer;