import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import './index.css';
import AppRouter from './AppRouter';
import './monaco';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MantineProvider
      defaultColorScheme="light"
      theme={{
        primaryColor: 'blue',
        defaultRadius: 'md',
        fontFamily: 'Segoe UI, sans-serif'
      }}
    >
      <AppRouter />
    </MantineProvider>
  </StrictMode>
);