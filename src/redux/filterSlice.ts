import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type PriorityLevel = 'LOW' | 'MEDIUM' | 'HIGH';

type FilterState = {
  activeTab: 'today' | 'upcoming' | 'completed';
  searchTerm: string;
  priorityFilter: PriorityLevel;
};

const initialState: FilterState = {
  activeTab: 'today',
  searchTerm: '',
  priorityFilter: 'LOW',
};

export const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setActiveTab: (state, action: PayloadAction<FilterState['activeTab']>) => {
      state.activeTab = action.payload;
    },
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
    setPriorityFilter: (state, action: PayloadAction<PriorityLevel>) => {
      state.priorityFilter = action.payload;
    },
  },
});

export const { setActiveTab, setSearchTerm, setPriorityFilter } =
  filterSlice.actions;

export default filterSlice.reducer;
