'use client';

import { useRef } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { persistStore } from 'redux-persist';
import { makeStore } from '@/redux/store';
import { LinearProgress, Box } from '@mui/material';

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<ReturnType<typeof makeStore>>(undefined);
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }
  const persistorRef = useRef<ReturnType<typeof persistStore>>(undefined);
  if (!persistorRef.current) {
    persistorRef.current = persistStore(storeRef.current);
  }

  return (
    <Provider store={storeRef.current}>
      <PersistGate
        loading={
          <Box sx={{ width: '100%' }}>
            <LinearProgress sx={{ '& .MuiLinearProgress-bar': { background: 'linear-gradient(90deg, #8B1A1A, #C9A961)' } }} />
          </Box>
        }
        persistor={persistorRef.current}
      >
        {children}
      </PersistGate>
    </Provider>
  );
}
