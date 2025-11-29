import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import authService from '../../services/authService';

const initialState = {
  userId: null,
  email: null,
  displayName: '',
  trustedContacts: [],
  pinLockEnabled: false,
  biometricLockEnabled: false,
  status: 'idle',
  error: null,
};

export const loginUser = createAsyncThunk(
  'user/loginUser',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const user = await authService.login(email, password);
      return {
        userId: user.uid,
        email: user.email,
        displayName: user.displayName || '',
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const signupUser = createAsyncThunk(
  'user/signupUser',
  async ({ email, password, displayName }, { rejectWithValue }) => {
    try {
      const user = await authService.signup(email, password, displayName);
      return {
        userId: user.uid,
        email: user.email,
        displayName: user.displayName || '',
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const logoutUser = createAsyncThunk(
  'user/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      await authService.logout();
      return;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateProfile = createAsyncThunk(
  'user/updateProfile',
  async ({ displayName }, { getState, rejectWithValue }) => {
    try {
      const { userId } = getState().user;
      if (!userId) throw new Error('User not logged in');
      await authService.updateProfile(displayName);
      return displayName;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser(state, action) {
      state.userId = action.payload.userId;
      state.email = action.payload.email;
      state.displayName = action.payload.displayName || '';
      state.error = null;
      state.status = 'succeeded';
    },
    clearUser(state) {
      state.userId = null;
      state.email = null;
      state.displayName = '';
      state.trustedContacts = [];
      state.pinLockEnabled = false;
      state.biometricLockEnabled = false;
      state.status = 'idle';
      state.error = null;
    },
    setTrustedContacts(state, action) {
      state.trustedContacts = action.payload;
    },
    togglePinLock(state, action) {
      state.pinLockEnabled = action.payload;
    },
    toggleBiometricLock(state, action) {
      state.biometricLockEnabled = action.payload;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(loginUser.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.userId = action.payload.userId;
        state.email = action.payload.email;
        state.displayName = action.payload.displayName;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Login failed';
      })
      .addCase(signupUser.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.userId = action.payload.userId;
        state.email = action.payload.email;
        state.displayName = action.payload.displayName;
        state.error = null;
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Signup failed';
      })
      .addCase(logoutUser.fulfilled, state => {
        state.userId = null;
        state.email = null;
        state.displayName = '';
        state.trustedContacts = [];
        state.pinLockEnabled = false;
        state.biometricLockEnabled = false;
        state.status = 'idle';
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.displayName = action.payload;
        state.error = null;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.error = action.payload || 'Update profile failed';
      });
  },
});

export const { setUser, clearUser, setTrustedContacts, togglePinLock, toggleBiometricLock } = userSlice.actions;
export default userSlice.reducer;
