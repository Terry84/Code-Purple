import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notes: [], // encrypted notes: { id, title, content, timestamp }
  reminders: [], // { id, text, dueDate }
  screenshots: [], // { id, uri, timestamp }
  pinVerified: false,
  pinError: null,
};

const evidenceLockerSlice = createSlice({
  name: 'evidenceLocker',
  initialState,
  reducers: {
    setNotes(state, action) {
      state.notes = action.payload;
    },
    addNote(state, action) {
      state.notes.push(action.payload);
    },
    updateNote(state, action) {
      const index = state.notes.findIndex(n => n.id === action.payload.id);
      if (index !== -1) {
        state.notes[index] = action.payload;
      }
    },
    deleteNote(state, action) {
      state.notes = state.notes.filter(n => n.id !== action.payload);
    },
    setReminders(state, action) {
      state.reminders = action.payload;
    },
    addReminder(state, action) {
      state.reminders.push(action.payload);
    },
    updateReminder(state, action) {
      const index = state.reminders.findIndex(r => r.id === action.payload.id);
      if (index !== -1) {
        state.reminders[index] = action.payload;
      }
    },
    deleteReminder(state, action) {
      state.reminders = state.reminders.filter(r => r.id !== action.payload);
    },
    setScreenshots(state, action) {
      state.screenshots = action.payload;
    },
    addScreenshot(state, action) {
      state.screenshots.push(action.payload);
    },
    deleteScreenshot(state, action) {
      state.screenshots = state.screenshots.filter(s => s.id !== action.payload);
    },
    verifyPin(state, action) {
      if (action.payload.isValid) {
        state.pinVerified = true;
        state.pinError = null;
      } else {
        state.pinVerified = false;
        state.pinError = 'Invalid PIN';
      }
    },
    clearPinVerification(state) {
      state.pinVerified = false;
      state.pinError = null;
    },
  },
});

export const {
  setNotes,
  addNote,
  updateNote,
  deleteNote,
  setReminders,
  addReminder,
  updateReminder,
  deleteReminder,
  setScreenshots,
  addScreenshot,
  deleteScreenshot,
  verifyPin,
  clearPinVerification,
} = evidenceLockerSlice.actions;
export default evidenceLockerSlice.reducer;
