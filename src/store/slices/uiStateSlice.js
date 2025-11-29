import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  quickExitActive: false,
  disguiseModeType: null, // 'calculator' | 'notes' | 'todo' | null
  whisperModeEnabled: false,
  whisperNotificationToggle: false,
};

const uiStateSlice = createSlice({
  name: 'uiState',
  initialState,
  reducers: {
    setQuickExitActive(state, action) {
      state.quickExitActive = action.payload;
    },
    setDisguiseModeType(state, action) {
      state.disguiseModeType = action.payload;
    },
    toggleWhisperMode(state) {
      state.whisperModeEnabled = !state.whisperModeEnabled;
    },
    setWhisperNotificationToggle(state, action) {
      state.whisperNotificationToggle = action.payload;
    },
  },
});

export const {
  setQuickExitActive,
  setDisguiseModeType,
  toggleWhisperMode,
  setWhisperNotificationToggle,
} = uiStateSlice.actions;
export default uiStateSlice.reducer;
