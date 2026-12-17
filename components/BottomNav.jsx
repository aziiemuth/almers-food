'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styled, { useTheme } from 'styled-components';
import { Home, ShoppingBag, MessageSquare, Info } from 'lucide-react';
import useCartStore from '@/store/cartStore';

const BottomNavBar = styled.nav`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: ${({ theme }) => theme.zIndex.stickyNav};
  display: none;
  pointer-events: none;

  @media (max-width: 768px) {
    display: block;
  }
`;

const WaveBackdrop = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  filter: drop-shadow(
    0 -6px 14px
      ${({ theme }) =>
        theme.mode === 'dark' ? 'rgba(0, 0, 0, 0.65)' : 'rgba(58, 42, 26, 0.14)'}
  );
`;

const WaveTracker = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  width: 148px;
  left: calc((${({ $activeIndex }) => $activeIndex} + 0.5) * 25% - 74px);
  transition: left 0.36s cubic-bezier(0.22, 1, 0.36, 1);

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 18px;
    bottom: 0;
    width: 100vw;
    background: ${({ theme }) => theme.colors.surface};
    border-top: 1.5px solid ${({ theme }) => theme.colors.border};
  }

  &::before {
    right: 100%;
  }

  &::after {
    left: 100%;
  }
`;

const WaveCenterBody = styled.div`
  position: absolute;
  top: 18px;
  bottom: 0;
  left: 0;
  right: 0;
  background: ${({ theme }) => theme.colors.surface};
`;

const WaveSvg = styled.svg`
  position: absolute;
  top: 0;
  left: 0;
  width: 148px;
  height: 20px;
  display: block;
`;

const NavGrid = styled.div`
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: end;
  padding: 16px 8px calc(8px + env(safe-area-inset-bottom));
  pointer-events: auto;
`;

const NavItem = styled(Link)`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: 3px;
  min-height: 52px;
  padding: 4px 4px 2px;
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textMuted)};
  transition: color 0.25s ease;
`;

const IconHolder = styled.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 999px;
  background: ${({ theme, $active }) => ($active ? theme.colors.accent : 'transparent')};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.textOnAccent : theme.colors.textMuted};
  transform: ${({ $active }) => ($active ? 'translateY(-10px)' : 'translateY(0)')};
  box-shadow: ${({ $active }) =>
    $active ? '0 6px 14px rgba(184, 134, 11, 0.35)' : 'none'};
  transition:
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.25s ease,
    color 0.25s ease,
    box-shadow 0.25s ease;
`;

const TabLabel = styled.span`
  font-size: 0.72rem;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  line-height: 1.1;
`;

const BadgeCount = styled.span`
  position: absolute;
  top: -4px;
  right: -6px;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: 999px;
  border: 1.5px solid ${({ theme }) => theme.colors.surface};
  background: ${({ theme }) => theme.colors.danger};
  color: #FFF8E7;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.65rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const navItems = [
  { href: '/', label: 'Beranda', icon: Home },
  { href: '/katalog', label: 'Katalog', icon: ShoppingBag },
  { href: '/review', label: 'Review', icon: MessageSquare },
  { href: '/tentang', label: 'Tentang', icon: Info },
];

export default function BottomNav() {
  const pathname = usePathname();
  const theme = useTheme();
  const items = useCartStore((state) => state.items);
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);

  const activeIdx = Math.max(
    0,
    navItems.findIndex((item) => item.href === pathname)
  );

  return (
    <BottomNavBar aria-label="Navigasi seluler">
      <WaveBackdrop aria-hidden="true">
        <WaveTracker $activeIndex={activeIdx}>
          <WaveSvg viewBox="0 0 148 20" preserveAspectRatio="none">
            <path
              d="M 0,18 C 28,18 40,2 74,2 C 108,2 120,18 148,18 L 148,20 L 0,20 Z"
              fill={theme.colors.surface}
            />
            <path
              d="M 0,18 C 28,18 40,2 74,2 C 108,2 120,18 148,18"
              fill="none"
              stroke={theme.colors.border}
              strokeWidth="1.5"
            />
          </WaveSvg>
          <WaveCenterBody />
        </WaveTracker>
      </WaveBackdrop>

      <NavGrid>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <NavItem
              key={item.href}
              href={item.href}
              $active={active}
              aria-current={active ? 'page' : undefined}
            >
              <IconHolder $active={active}>
                <Icon size={19} strokeWidth={active ? 2.2 : 1.8} aria-hidden="true" />
                {item.href === '/katalog' && totalCount > 0 && (
                  <BadgeCount aria-label={`${totalCount} item di keranjang`}>
                    {totalCount}
                  </BadgeCount>
                )}
              </IconHolder>
              <TabLabel $active={active}>{item.label}</TabLabel>
            </NavItem>
          );
        })}
      </NavGrid>
    </BottomNavBar>
  );
}
