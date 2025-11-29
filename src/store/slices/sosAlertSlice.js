import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import sosService from '../../services/sosService';

const initialState = {
  triggers: {
    doubleTap: true,
    shake: true,
    hiddenButton: true,
  },
  alertStatus: 'idle', // idle | sending | sent | failed
  presetMessage: 'I need help! This is an emergency.',
  shareLocation: true,
  recordAudio: false,
  error: null,
};

export const sendSOSAlert = createAsyncThunk(
  'sosAlert/sendSOSAlert',
  async (payload, { rejectWithValue }) => {
    try {
      await sosService.sendSOSAlert(payload);
      return;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const sosAlertSlice = createSlice({
  name: 'sosAlert',
  initialState,
  reducers: {
    setTrigger(state, action) {
      const { trigger, enabled } = action.payload;
      if (state.triggers.hasOwnProperty(trigger)) {
        state.triggers[trigger] = enabled;
      }
    },
    setPresetMessage(state, action) {
      state.presetMessage = action.payload;
    },
    toggleShareLocation(state) {
      state.shareLocation = !state.shareLocation;
    },
    toggleRecordAudio(state) {
      state.recordAudio = !state.recordAudio;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(sendSOSAlert.pending, state => {
        state.alertStatus = 'sending';
        state.error = null;
      })
      .addCase(sendSOSAlert.fulfilled, state => {
        state.alertStatus = 'sent';
        state.error = null;
      })
      .addCase(sendSOSAlert.rejected, (state, action) => {
        state.alertStatus = 'failed';
        state.error = action.payload || 'Failed to send SOS alert';
      });
  },
});

export const { setTrigger, setPresetMessage, toggleShareLocation, toggleRecordAudio, clearError } = sosAlertSlice.actions;
export default sosAlertSlice.reducer;
