import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '@/types';

interface ProductFilters {
  category: string[];
  fabric: string[];
  occasion: string[];
  priceRange: [number, number];
  colors: string[];
  search: string;
  sort: string;
}

interface ProductState {
  items: Product[];
  filteredItems: Product[];
  selectedProduct: Product | null;
  filters: ProductFilters;
  loading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;
}

const initialState: ProductState = {
  items: [],
  filteredItems: [],
  selectedProduct: null,
  filters: {
    category: [],
    fabric: [],
    occasion: [],
    priceRange: [0, 50000],
    colors: [],
    search: '',
    sort: 'featured',
  },
  loading: false,
  error: null,
  currentPage: 1,
  totalPages: 1,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload;
      state.filteredItems = action.payload;
    },
    setSelectedProduct: (state, action: PayloadAction<Product | null>) => {
      state.selectedProduct = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<ProductFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
  },
});

export const {
  setProducts,
  setSelectedProduct,
  setFilters,
  resetFilters,
  setLoading,
  setError,
  setCurrentPage,
} = productSlice.actions;
export default productSlice.reducer;
