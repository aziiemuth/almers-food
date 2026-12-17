'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Home, ShoppingBag, MessageSquare, Info } from 'lucide-react';
import useCartStore from '@/store/cartStore';

const BottomNavBar = styled.nav`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: ${({ theme }) => theme.zIndex.stickyNav};
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: none;
  justify-content: space-around;
  align-items: stretch;
  padding: 6px 10px calc(6px + env(safe-area-inset-bottom));
  box-shadow: ${({ theme }) => theme.colors.shadowLift};

  @media (max-width: 768px) {
    display: flex;
  }
`;

const NavItem = styled(Link)`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-width: 68px;
  min-height: 48px;
  padding: 6px 10px;
  border-radius: ${({ theme }) => theme.radius.md};
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textMuted)};
  transition: color 0.2s ease, background-color 0.2s ease;

  span.label {
    font-size: 0.72rem;
    font-weight: ${({ $active }) => ($active ? 600 : 400)};
    line-height: 1;
  }

  &:active {
    background: ${({ theme }) => theme.colors.badgeBg};
  }
`;

const ActiveLine = styled(motion.span)`
  position: absolute;
  top: 0;
  width: 28px;
  height: 2px;
  border-radius: 2px;
  background: ${({ theme }) => theme.colors.accent};
`;

const IconWrap = styled.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const BadgeCount = styled.span`
  position: absolute;
  top: -6px;
  right: -10px;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: 4px;
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.textOnAccent};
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
  const items = useCartStore((state) => state.items);
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <BottomNavBar aria-label="Navigasi seluler">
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
            {active && (
              <ActiveLine
                layoutId="mobileBottomNavBar"
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              />
            )}
            <IconWrap>
              <Icon size={20} strokeWidth={active ? 2.2 : 1.8} aria-hidden="true" />
              {item.href === '/katalog' && totalCount > 0 && (
                <BadgeCount aria-label={`${totalCount} item di keranjang`}>
                  {totalCount}
                </BadgeCount>
              )}
            </IconWrap>
            <span className="label">{item.label}</span>
          </NavItem>
        );
      })}
    </BottomNavBar>
  );
}
