import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import communityWallService from '../../services/communityWallService';

const initialState = {
  messages: [],
  status: 'idle',
  error: null,
};

export const fetchMessages = createAsyncThunk(
  'communityWall/fetchMessages',
  async (_, { rejectWithValue }) => {
    try {
      const messages = await communityWallService.fetchMessages();
      return messages;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const postMessage = createAsyncThunk(
  'communityWall/postMessage',
  async (content, { rejectWithValue }) => {
    try {
      const message = await communityWallService.postMessage(content);
      return message;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const communityWallSlice = createSlice({
  name: 'communityWall',
  initialState,
  reducers: {
    clearMessages(state) {
      state.messages = [];
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchMessages.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.messages = action.payload;
        state.error = null;
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch messages';
      })
      .addCase(postMessage.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(postMessage.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.messages.unshift(action.payload);
        state.error = null;
      })
      .addCase(postMessage.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to post message';
      });
  },
});

export const { clearMessages } = communityWallSlice.actions;
export default communityWallSlice.reducer;
