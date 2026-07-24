import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SnackbarState {
  open: boolean;
  message: string;
  severity: 'success' | 'error' | 'warning' | 'info';
}

interface UIState {
  loader: {
    open: boolean;
    message: string;
  };
  snackbar: SnackbarState;
  searchOpen: boolean;
  mobileMenuOpen: boolean;
  cartDrawerOpen: boolean;
}

const initialState: UIState = {
  loader: { open: false, message: '' },
  snackbar: { open: false, message: '', severity: 'success' },
  searchOpen: false,
  mobileMenuOpen: false,
  cartDrawerOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showLoader: (state, action: PayloadAction<string>) => {
      state.loader = { open: true, message: action.payload };
    },
    hideLoader: (state) => {
      state.loader = { open: false, message: '' };
    },
    showSnackbar: (state, action: PayloadAction<{ message: string; severity: SnackbarState['severity'] }>) => {
      state.snackbar = { open: true, ...action.payload };
    },
    hideSnackbar: (state) => {
      state.snackbar = { ...state.snackbar, open: false };
    },
    toggleSearch: (state) => {
      state.searchOpen = !state.searchOpen;
    },
    toggleMobileMenu: (state) => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    toggleCartDrawer: (state) => {
      state.cartDrawerOpen = !state.cartDrawerOpen;
    },
  },
});

export const {
  showLoader,
  hideLoader,
  showSnackbar,
  hideSnackbar,
  toggleSearch,
  toggleMobileMenu,
  toggleCartDrawer,
} = uiSlice.actions;
export default uiSlice.reducer;
