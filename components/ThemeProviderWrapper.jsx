'use client';

import React from 'react';
import { ThemeProvider } from 'styled-components';
import { tenebrismTheme } from '@/lib/theme';

export default function ThemeProviderWrapper({ children }) {
  return <ThemeProvider theme={tenebrismTheme}>{children}</ThemeProvider>;
}
