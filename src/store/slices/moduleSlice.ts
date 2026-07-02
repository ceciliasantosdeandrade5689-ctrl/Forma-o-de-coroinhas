import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Module, UserProgress } from '../../types';

interface ModuleState {
  modules: Module[];
  currentModule: Module | null;
  userProgress: UserProgress[];
  loading: boolean;
  currentProgress: number;
}

const initialState: ModuleState = {
  modules: [],
  currentModule: null,
  userProgress: [],
  loading: false,
  currentProgress: 0,
};

const moduleSlice = createSlice({
  name: 'modules',
  initialState,
  reducers: {
    setModules: (state, action: PayloadAction<Module[]>) => {
      state.modules = action.payload;
    },
    setCurrentModule: (state, action: PayloadAction<Module | null>) => {
      state.currentModule = action.payload;
    },
    setUserProgress: (state, action: PayloadAction<UserProgress[]>) => {
      state.userProgress = action.payload;
      // Calcular progresso total
      const completedCount = action.payload.filter(p => p.completed).length;
      state.currentProgress = Math.round((completedCount / state.modules.length) * 100);
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    updateModuleProgress: (state, action: PayloadAction<UserProgress>) => {
      const index = state.userProgress.findIndex(
        p => p.moduleId === action.payload.moduleId
      );
      if (index >= 0) {
        state.userProgress[index] = action.payload;
      } else {
        state.userProgress.push(action.payload);
      }
    },
  },
});

export const {
  setModules,
  setCurrentModule,
  setUserProgress,
  setLoading,
  updateModuleProgress,
} = moduleSlice.actions;
export default moduleSlice.reducer;
