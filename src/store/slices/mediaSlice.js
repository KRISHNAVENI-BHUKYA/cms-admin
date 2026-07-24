import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '@/lib/api';

export const fetchMedia = createAsyncThunk('media/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/media');
    return data.media;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load media');
  }
});

export const uploadMedia = createAsyncThunk('media/upload', async (file, { rejectWithValue }) => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await api.post('/media/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data.media;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Upload failed');
  }
});

export const deleteMedia = createAsyncThunk('media/delete', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/media/${id}`);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Delete failed');
  }
});

const mediaSlice = createSlice({
  name: 'media',
  initialState: { items: [], status: 'idle', uploading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMedia.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchMedia.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(uploadMedia.pending, (state) => {
        state.uploading = true;
      })
      .addCase(uploadMedia.fulfilled, (state, action) => {
        state.uploading = false;
        state.items.unshift(action.payload);
      })
      .addCase(uploadMedia.rejected, (state, action) => {
        state.uploading = false;
        state.error = action.payload;
      })
      .addCase(deleteMedia.fulfilled, (state, action) => {
        state.items = state.items.filter((m) => m._id !== action.payload);
      });
  },
});

export default mediaSlice.reducer;
