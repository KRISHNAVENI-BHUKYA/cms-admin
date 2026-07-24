import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '@/lib/api';

export const fetchPages = createAsyncThunk('pages/fetchAll', async (params, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/pages', { params });
    return data.pages;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load pages');
  }
});

export const fetchPageById = createAsyncThunk('pages/fetchById', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.get(`/pages/${id}`);
    return data; // { page, blocks }
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load page');
  }
});

export const createPage = createAsyncThunk('pages/create', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/pages', payload);
    return data.page;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to create page');
  }
});

export const updatePage = createAsyncThunk('pages/update', async ({ id, payload }, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/pages/${id}`, payload);
    return data.page;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to update page');
  }
});

export const deletePage = createAsyncThunk('pages/delete', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/pages/${id}`);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to delete page');
  }
});

const pagesSlice = createSlice({
  name: 'pages',
  initialState: {
    items: [],
    current: null,
    currentBlocks: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    clearCurrentPage: (state) => {
      state.current = null;
      state.currentBlocks = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPages.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPages.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchPages.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchPageById.fulfilled, (state, action) => {
        state.current = action.payload.page;
        state.currentBlocks = action.payload.blocks;
      })
      .addCase(createPage.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updatePage.fulfilled, (state, action) => {
        const idx = state.items.findIndex((p) => p._id === action.payload._id);
        if (idx !== -1) state.items[idx] = action.payload;
        state.current = action.payload;
      })
      .addCase(deletePage.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p._id !== action.payload);
      });
  },
});

export const { clearCurrentPage } = pagesSlice.actions;
export default pagesSlice.reducer;
