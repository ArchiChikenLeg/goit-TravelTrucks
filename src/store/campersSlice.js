import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getCampers, getCamperById } from '../api/api';

const initialState = {
  items: [],
  page: 1,
  limit: 6,
  hasMore: true,
  loading: false,
  error: null,
  filters: {
    location: '',
    form: '',
    engine: '',
    transmission: '',
    features: [],
  },
  selectedCamper: null,
  selectedLoading: false,
  selectedError: null,
};

export const fetchCampers = createAsyncThunk(
  'campers/fetchCampers',
  async ({ page, filters }, { rejectWithValue }) => {
    try {
      const params = {
        page,
        limit: initialState.limit,
      };

      if (filters.location) {
        params.location = filters.location;
      }

      if (filters.form) {
        params.form = filters.form;
      }

      if (filters.engine) {
        params.engine = filters.engine;
      }

      if (filters.transmission) {
        params.transmission = filters.transmission;
      }

      filters.features.forEach((feature) => {
        params[feature] = true;
      });

      const data = await getCampers(params);
      return data;
    } catch (error) {
      return rejectWithValue(error.message || 'Не вдалося завантажити кемпери');
    }
  }
);

export const fetchCamperById = createAsyncThunk(
  'campers/fetchCamperById',
  async (id, { rejectWithValue }) => {
    try {
      const data = await getCamperById(id);
      return data;
    } catch (error) {
      return rejectWithValue(error.message || 'Не вдалося завантажити деталі кемпера');
    }
  }
);

const campersSlice = createSlice({
  name: 'campers',
  initialState,
  reducers: {
    setLocationFilter(state, action) {
      state.filters.location = action.payload;
      state.page = 1;
      state.hasMore = true;
      state.items = [];
    },
    setFormFilter(state, action) {
      state.filters.form = action.payload;
      state.page = 1;
      state.hasMore = true;
      state.items = [];
    },
    setEngineFilter(state, action) {
      state.filters.engine = action.payload;
      state.page = 1;
      state.hasMore = true;
      state.items = [];
    },
    setTransmissionFilter(state, action) {
      state.filters.transmission = action.payload;
      state.page = 1;
      state.hasMore = true;
      state.items = [];
    },
    toggleFeatureFilter(state, action) {
      const feature = action.payload;
      const features = state.filters.features;
      if (features.includes(feature)) {
        state.filters.features = features.filter((item) => item !== feature);
      } else {
        state.filters.features = [...features, feature];
      }
      state.page = 1;
      state.hasMore = true;
      state.items = [];
    },
    resetFilters(state) {
      state.filters = { location: '', form: '', engine: '', transmission: '', features: [] };
      state.page = 1;
      state.hasMore = true;
      state.items = [];
    },
    clearSelectedCamper(state) {
      state.selectedCamper = null;
      state.selectedLoading = false;
      state.selectedError = null;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchCampers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCampers.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        const page = action.meta.arg.page;
        state.page = page;
        state.hasMore = action.payload.length === state.limit;
        if (page === 1) {
          state.items = action.payload;
        } else {
          state.items = [...state.items, ...action.payload];
        }
      })
      .addCase(fetchCampers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchCamperById.pending, (state) => {
        state.selectedLoading = true;
        state.selectedError = null;
      })
      .addCase(fetchCamperById.fulfilled, (state, action) => {
        state.selectedLoading = false;
        state.selectedCamper = action.payload;
      })
      .addCase(fetchCamperById.rejected, (state, action) => {
        state.selectedLoading = false;
        state.selectedError = action.payload;
      });
  },
});

export const {
  setLocationFilter,
  setFormFilter,
  setEngineFilter,
  setTransmissionFilter,
  toggleFeatureFilter,
  resetFilters,
  clearSelectedCamper,
} = campersSlice.actions;

export default campersSlice.reducer;
