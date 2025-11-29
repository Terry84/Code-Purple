import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import trustedContactsService from '../../services/trustedContactsService';

const MAX_CONTACTS = 5;

const initialState = {
  contacts: [],
  status: 'idle',
  error: null,
};

export const fetchTrustedContacts = createAsyncThunk(
  'trustedContacts/fetchTrustedContacts',
  async (userId, { rejectWithValue }) => {
    try {
      const data = await trustedContactsService.fetchContacts(userId);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addTrustedContact = createAsyncThunk(
  'trustedContacts/addTrustedContact',
  async ({ userId, contact }, { getState, rejectWithValue }) => {
    try {
      const { contacts } = getState().trustedContacts;
      if (contacts.length >= MAX_CONTACTS) {
        throw new Error(`Cannot add more than ${MAX_CONTACTS} trusted contacts.`);
      }
      const newContact = await trustedContactsService.addContact(userId, contact);
      return newContact;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateTrustedContact = createAsyncThunk(
  'trustedContacts/updateTrustedContact',
  async ({ id, contact }, { rejectWithValue }) => {
    try {
      const updatedContact = await trustedContactsService.updateContact(id, contact);
      return updatedContact;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteTrustedContact = createAsyncThunk(
  'trustedContacts/deleteTrustedContact',
  async (id, { rejectWithValue }) => {
    try {
      await trustedContactsService.deleteContact(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const trustedContactsSlice = createSlice({
  name: 'trustedContacts',
  initialState,
  reducers: {
    clearContacts(state) {
      state.contacts = [];
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchTrustedContacts.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchTrustedContacts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.contacts = action.payload;
        state.error = null;
      })
      .addCase(fetchTrustedContacts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch contacts';
      })
      .addCase(addTrustedContact.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(addTrustedContact.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.contacts.push(action.payload);
        state.error = null;
      })
      .addCase(addTrustedContact.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to add contact';
      })
      .addCase(updateTrustedContact.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(updateTrustedContact.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const index = state.contacts.findIndex(c => c.id === action.payload.id);
        if (index !== -1) {
          state.contacts[index] = action.payload;
        }
        state.error = null;
      })
      .addCase(updateTrustedContact.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to update contact';
      })
      .addCase(deleteTrustedContact.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(deleteTrustedContact.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.contacts = state.contacts.filter(c => c.id !== action.payload);
        state.error = null;
      })
      .addCase(deleteTrustedContact.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to delete contact';
      });
  },
});

export const { clearContacts } = trustedContactsSlice.actions;
export default trustedContactsSlice.reducer;
