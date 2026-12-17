'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styled from 'styled-components';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { ShoppingBag, Sun, Moon } from 'lucide-react';
import useCartStore from '@/store/cartStore';
import useThemeStore from '@/store/themeStore';

const HeaderBar = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: ${({ theme }) => theme.zIndex.stickyNav};
  background: ${({ theme, $scrolled }) =>
    $scrolled ? theme.colors.navBgSolid : 'transparent'};
  backdrop-filter: ${({ $scrolled }) => ($scrolled ? 'blur(12px)' : 'none')};
  -webkit-backdrop-filter: ${({ $scrolled }) => ($scrolled ? 'blur(12px)' : 'none')};
  border-bottom: 1px solid
    ${({ theme, $scrolled }) => ($scrolled ? theme.colors.border : 'transparent')};
  box-shadow: ${({ theme, $scrolled }) => ($scrolled ? theme.colors.navShadow : 'none')};
  transition: background-color 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
`;

const ScrollProgressLine = styled(motion.div)`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: linear-gradient(90deg, ${({ theme }) => theme.colors.accent}, ${({ theme }) => theme.colors.primary});
  transform-origin: left center;
  pointer-events: none;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition: opacity 0.25s ease;
`;

const NavInner = styled.nav`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
  height: ${({ $scrolled }) => ($scrolled ? '64px' : '72px')};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  transition: height 0.25s ease;

  @media (max-width: 768px) {
    padding: 0 16px;
    height: 64px;
  }
`;

const BrandLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  flex-shrink: 0;
`;

const LogoFrame = styled.div`
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  overflow: hidden;
  border: 1.5px solid ${({ theme }) => theme.colors.primary};
  background: ${({ theme }) => theme.colors.surface};
  flex-shrink: 0;
`;

const BrandTitle = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.45rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1;

  span {
    color: ${({ theme }) => theme.colors.primary};
  }

  @media (max-width: 480px) {
    font-size: 1.25rem;
  }
`;

const DesktopLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 16px;
  font-size: 0.9rem;
  font-weight: ${({ $active }) => ($active ? 500 : 400)};
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textSecondary)};
  border-radius: ${({ theme }) => theme.radius.md};
  transition: color 0.2s ease, background-color 0.2s ease;

  &::after {
    content: '';
    position: absolute;
    left: 16px;
    right: 16px;
    bottom: 6px;
    height: 2px;
    background: ${({ theme }) => theme.colors.accent};
    transform: scaleX(${({ $active }) => ($active ? 1 : 0)});
    transform-origin: left;
    transition: transform 0.25s ease;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.badgeBg};
  }
`;

const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const CartLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.navPillBg};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.85rem;
  font-weight: 500;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  @media (max-width: 440px) {
    padding: 0 10px;
    gap: 6px;

    span.cart-label {
      display: none;
    }
  }

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.surfaceHover};
  }
`;

const ThemeToggleBtn = styled.button`
  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.navPillBg};
  color: ${({ theme }) => theme.colors.primary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.surfaceHover};
  }
`;

const CartCount = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.78rem;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme, $hasItems }) =>
    $hasItems ? theme.colors.accent : theme.colors.surfaceElevated};
  color: ${({ theme, $hasItems }) =>
    $hasItems ? theme.colors.textOnAccent : theme.colors.textMuted};
`;

const OrderNowLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 18px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.textOnAccent};
  font-size: 0.875rem;
  font-weight: 600;
  transition: background-color 0.2s ease, transform 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
    transform: translateY(-1px);
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const navItems = [
  { href: '/', label: 'Beranda' },
  { href: '/katalog', label: 'Katalog' },
  { href: '/review', label: 'Review' },
  { href: '/tentang', label: 'Tentang' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const items = useCartStore((state) => state.items);
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const { mode, toggleTheme } = useThemeStore();
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <HeaderBar $scrolled={scrolled}>
      <NavInner $scrolled={scrolled} aria-label="Navigasi utama">
        <BrandLink href="/">
          <LogoFrame>
            <Image
              src="/logo.svg"
              alt="Logo Almers Food"
              width={38}
              height={38}
              style={{ objectFit: 'contain' }}
              priority
            />
          </LogoFrame>
          <BrandTitle>
            Almers <span>Food</span>
          </BrandTitle>
        </BrandLink>

        <DesktopLinks>
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <NavLink
                key={item.href}
                href={item.href}
                $active={active}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </NavLink>
            );
          })}
        </DesktopLinks>

        <NavActions>
          <ThemeToggleBtn
            type="button"
            onClick={toggleTheme}
            aria-label={mode === 'light' ? 'Aktifkan tema gelap' : 'Aktifkan tema terang'}
            aria-pressed={mode === 'dark'}
            title={mode === 'light' ? 'Mode Gelap' : 'Mode Terang'}
          >
            {mode === 'light' ? (
              <Moon size={18} aria-hidden="true" />
            ) : (
              <Sun size={18} aria-hidden="true" />
            )}
          </ThemeToggleBtn>
          <CartLink href="/katalog" aria-label={`Keranjang belanja, ${totalCount} item`}>
            <ShoppingBag size={17} aria-hidden="true" />
            <span className="cart-label">Keranjang</span>
            <CartCount $hasItems={totalCount > 0}>{totalCount}</CartCount>
          </CartLink>
          <OrderNowLink href="/katalog">Pilih Menu</OrderNowLink>
        </NavActions>
      </NavInner>
      {!shouldReduceMotion && (
        <ScrollProgressLine style={{ scaleX }} $visible={scrolled} aria-hidden="true" />
      )}
    </HeaderBar>
  );
}
