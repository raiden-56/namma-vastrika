'use client';

import { Snackbar, Alert } from '@mui/material';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { hideSnackbar } from '@/redux/slices/uiSlice';

export default function SnackbarProvider() {
  const dispatch = useAppDispatch();
  const { snackbar } = useAppSelector((state) => state.ui);

  return (
    <Snackbar
      open={snackbar.open}
      autoHideDuration={3000}
      onClose={() => dispatch(hideSnackbar())}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert
        onClose={() => dispatch(hideSnackbar())}
        severity={snackbar.severity}
        variant="filled"
        sx={{
          borderRadius: 2,
          fontWeight: 500,
          boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
        }}
      >
        {snackbar.message}
      </Alert>
    </Snackbar>
  );
}
