'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import styled from 'styled-components';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';
import ThemeProviderWrapper from '@/components/ThemeProviderWrapper';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

const PageWrapper = styled.div`
  min-height: 100dvh;
  background-color: ${({ theme }) => theme.colors.background};
  background-image: ${({ theme }) => theme.colors.backgroundGradient};
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  flex-direction: column;
`;

const Main = styled.main`
  padding-top: ${({ $isHome }) => ($isHome ? '0' : '72px')};
  flex: 1;

  @media (max-width: 768px) {
    padding-top: ${({ $isHome }) => ($isHome ? '0' : '64px')};
  }
`;

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProviderWrapper>
        <PageWrapper>
          <a href="#main-content" className="skip-link">
            Lewati ke konten utama
          </a>
          <Navbar />
          <Main id="main-content" tabIndex={-1} $isHome={isHome}>
            {children}
          </Main>
          <Footer />
          <BottomNav />
          <ScrollToTop />
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                fontFamily: "var(--font-poppins), 'Poppins', sans-serif",
                background: '#15110D',
                color: '#FFF8E7',
                border: '1px solid #4A4A3A',
                borderRadius: '8px',
                zIndex: 500,
              },
            }}
          />
        </PageWrapper>
      </ThemeProviderWrapper>
    </MotionConfig>
  );
}
