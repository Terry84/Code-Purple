import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import aiService from '../../services/aiService';

const initialState = {
  userInput: '',
  aiResponse: null,
  status: 'idle',
  error: null,
};

export const analyzeText = createAsyncThunk(
  'aiRedFlagChecker/analyzeText',
  async (text, { rejectWithValue }) => {
    try {
      const response = await aiService.analyzeText(text);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const aiRedFlagCheckerSlice = createSlice({
  name: 'aiRedFlagChecker',
  initialState,
  reducers: {
    setUserInput(state, action) {
      state.userInput = action.payload;
    },
    clearAnalysis(state) {
      state.aiResponse = null;
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(analyzeText.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(analyzeText.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.aiResponse = action.payload;
        state.error = null;
      })
      .addCase(analyzeText.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to analyze text';
      });
  },
});

export const { setUserInput, clearAnalysis } = aiRedFlagCheckerSlice.actions;
export default aiRedFlagCheckerSlice.reducer;
