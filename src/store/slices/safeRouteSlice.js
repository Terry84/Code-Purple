import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import safeRouteService from '../../services/safeRouteService';
import { Vibration } from 'react-native';

const initialState = {
  safeZones: [],
  userRoute: null,
  vibrationNavigationActive: false,
  status: 'idle',
  error: null,
};

export const fetchSafeZones = createAsyncThunk(
  'safeRoute/fetchSafeZones',
  async (_, { rejectWithValue }) => {
    try {
      const zones = await safeRouteService.getSafeZones();
      return zones;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const calculateRoute = createAsyncThunk(
  'safeRoute/calculateRoute',
  async ({ userLocation, destination }, { rejectWithValue }) => {
    try {
      const route = await safeRouteService.getRoute(userLocation, destination);
      return route;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const safeRouteSlice = createSlice({
  name: 'safeRoute',
  initialState,
  reducers: {
    setVibrationNavigation(state, action) {
      state.vibrationNavigationActive = action.payload;
      if (action.payload) {
        // Start vibration pattern as silent cue
        Vibration.vibrate([100, 200, 100, 200], true);
      } else {
        Vibration.cancel();
      }
    },
    clearRoute(state) {
      state.userRoute = null;
      state.vibrationNavigationActive = false;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchSafeZones.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchSafeZones.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.safeZones = action.payload;
        state.error = null;
      })
      .addCase(fetchSafeZones.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch safe zones';
      })
      .addCase(calculateRoute.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(calculateRoute.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.userRoute = action.payload;
        state.error = null;
      })
      .addCase(calculateRoute.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to calculate route';
      });
  },
});

export const { setVibrationNavigation, clearRoute } = safeRouteSlice.actions;
export default safeRouteSlice.reducer;
