'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Plus,
  Minus,
  Trash2,
  X,
  ShoppingCart,
  ChevronDown,
  Package,
  Check,
  AlertTriangle,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { toast } from 'sonner';
import AnimatedSection from '@/components/AnimatedSection';
import { products, categories } from '@/data/products';
import { formatRupiah } from '@/lib/formatRupiah';
import { generateOrderMessage, openWhatsApp } from '@/lib/whatsapp';
import useCartStore from '@/store/cartStore';

const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;

  @media (max-width: 768px) {
    padding: 0 16px;
  }
`;

/* ===== HEADER ===== */
const PageHeader = styled.section`
  padding: 48px 0 36px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.headerGlow};

  @media (max-width: 768px) {
    padding: 28px 0 24px;
  }
`;

const HeaderGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  gap: 32px;
  align-items: end;

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
`;

const Eyebrow = styled.p`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.78rem;
  color: ${({ theme }) => theme.colors.primary};
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: 10px;
`;

const PageTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(2.25rem, 4.2vw, 3.35rem);
  font-weight: 700;
  line-height: 1.08;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 12px;
`;

const PageSubtitle = styled.p`
  font-size: 0.98rem;
  line-height: 1.65;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 56ch;
`;

const DeliverySummaryCard = styled.div`
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  p.mono {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.75rem;
    color: ${({ theme }) => theme.colors.primary};
  }

  p.desc {
    font-size: 0.86rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.55;
  }
`;

/* ===== MAIN WORKSPACE ===== */
const CatalogLayout = styled.div`
  padding: 40px 0 96px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 390px;
  gap: 32px;
  align-items: start;

  @media (max-width: 1024px) {
    grid-template-columns: minmax(0, 1fr);
    padding: 28px 0 140px;
  }
`;

/* ===== FILTERS ===== */
const ControlsPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 28px;
`;

const SearchSortRow = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  gap: 14px;
  align-items: end;

  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const ControlField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const FieldLabel = styled.label`
  font-size: 0.8rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const SearchWrap = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const SearchIconLeft = styled.span`
  position: absolute;
  left: 14px;
  color: ${({ theme }) => theme.colors.textMuted};
  display: inline-flex;
  pointer-events: none;
`;

const SearchInput = styled.input`
  width: 100%;
  min-height: 46px;
  padding: 10px 46px 10px 42px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.inputBorder};
  background: ${({ theme }) => theme.colors.inputBg};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.92rem;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const ClearSearchBtn = styled.button`
  position: absolute;
  right: 1px;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: ${({ theme }) => theme.radius.md};
  background: transparent;
  color: ${({ theme }) => theme.colors.textMuted};
  display: inline-flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;

const SelectWrap = styled.div`
  position: relative;

  svg {
    position: absolute;
    right: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: ${({ theme }) => theme.colors.textMuted};
    pointer-events: none;
  }
`;

const SelectControl = styled.select`
  width: 100%;
  min-height: 46px;
  padding: 10px 40px 10px 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.inputBorder};
  background: ${({ theme }) => theme.colors.inputBg};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.9rem;
  appearance: none;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const CategoryBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const CategoryTab = styled.button`
  min-height: 44px;
  padding: 8px 18px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid
    ${({ theme, $active }) => ($active ? theme.colors.accent : theme.colors.borderStrong)};
  background: ${({ theme, $active }) =>
    $active ? theme.colors.accent : theme.colors.surface};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.textOnAccent : theme.colors.textSecondary};
  font-size: 0.875rem;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme, $active }) => ($active ? theme.colors.textOnAccent : theme.colors.text)};
  }
`;

/* ===== PRODUCT GRID ===== */
const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const ProductCard = styled.article`
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-2px);
  }
`;

const ProductImageFrame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: ${({ theme }) => theme.colors.surface};
  overflow: hidden;
`;

const ProductBody = styled.div`
  padding: 18px 20px 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const ProductPack = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 4px;
`;

const ProductTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.45rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.15;
  margin-bottom: 8px;
`;

const ProductDesc = styled.p`
  font-size: 0.88rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
  margin-bottom: 16px;
`;

const CardBottom = styled.div`
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const PriceValue = styled.p`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 1.15rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.primary};
`;

const AddButton = styled.button`
  width: 100%;
  min-height: 44px;
  padding: 10px 16px;
  border: none;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.textOnAccent};
  font-size: 0.88rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: background-color 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
  }
`;

const InlineStepper = styled.div`
  display: grid;
  grid-template-columns: 44px 1fr 44px;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surface};
  overflow: hidden;
`;

const StepperBtn = styled.button`
  width: 44px;
  height: 44px;
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceHover};
  }
`;

const StepperLabel = styled.span`
  text-align: center;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.84rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

/* ===== STATE CARDS (EMPTY, ERROR, SKELETON) ===== */
const StateCard = styled.div`
  border: 1px solid
    ${({ theme, $isError }) => ($isError ? theme.colors.danger : theme.colors.border)};
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 48px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;

  svg {
    color: ${({ theme, $isError }) =>
      $isError ? theme.colors.dangerText : theme.colors.primary};
  }

  h2 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1.6rem;
    color: ${({ theme }) => theme.colors.text};
  }

  p {
    font-size: 0.92rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    max-width: 42ch;
  }
`;

const ResetBtn = styled.button`
  margin-top: 6px;
  min-height: 44px;
  padding: 10px 20px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.primary};
  background: transparent;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 0.88rem;
  font-weight: 600;

  &:hover {
    background: ${({ theme }) => theme.colors.badgeBg};
  }
`;

const SkeletonCard = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surfaceElevated};
  overflow: hidden;
`;

const SkeletonMedia = styled.div`
  width: 100%;
  aspect-ratio: 4 / 3;
`;

const SkeletonLine = styled.div`
  height: ${({ $h }) => $h || '16px'};
  width: ${({ $w }) => $w || '100%'};
  border-radius: 4px;
`;

/* ===== DESKTOP CART PANEL & FORM ===== */
const OrderPanel = styled.aside`
  position: sticky;
  top: 88px;
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 24px;
  max-height: calc(100dvh - 108px);
  overflow-y: auto;

  @media (max-width: 1024px) {
    display: none;
  }
`;

const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 14px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  margin-bottom: 14px;
`;

const PanelTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.55rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  align-items: center;
  gap: 10px;
`;

const CartEmptyBox = styled.div`
  padding: 28px 12px;
  text-align: center;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.9rem;
  line-height: 1.6;
`;

const CartRow = styled.div`
  padding: 12px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderLight};
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const CartRowTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
`;

const CartItemTitle = styled.p`
  font-size: 0.9rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

const CartItemSub = styled.p`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.76rem;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 2px;
`;

const CartRowControls = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

const MiniQtyGroup = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
`;

const MiniQtyBtn = styled.button`
  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  display: inline-flex;
  align-items: center;
  justify-content: center;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const MiniQtyVal = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.88rem;
  font-weight: 600;
  min-width: 24px;
  text-align: center;
  color: ${({ theme }) => theme.colors.text};
`;

const DeleteItemBtn = styled.button`
  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid transparent;
  background: transparent;
  color: ${({ theme }) => theme.colors.textMuted};
  display: inline-flex;
  align-items: center;
  justify-content: center;

  &:hover {
    border-color: ${({ theme }) => theme.colors.danger};
    background: ${({ theme }) => theme.colors.dangerBg};
    color: ${({ theme }) => theme.colors.dangerText};
  }
`;

const ClearCartBtn = styled.button`
  width: 100%;
  min-height: 44px;
  margin-top: 10px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: transparent;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.82rem;
  font-weight: 500;

  &:hover {
    border-color: ${({ theme }) => theme.colors.danger};
    background: ${({ theme }) => theme.colors.dangerBg};
    color: ${({ theme }) => theme.colors.dangerText};
  }
`;

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  margin-top: 12px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const TotalLabel = styled.span`
  font-size: 0.92rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const TotalPrice = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 1.2rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.primary};
`;

const CheckoutForm = styled.form`
  margin-top: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const FormHeading = styled.h3`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.35rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

const Input = styled.input`
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid
    ${({ theme, $hasError }) => ($hasError ? theme.colors.danger : theme.colors.inputBorder)};
  background: ${({ theme }) => theme.colors.inputBg};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.88rem;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 68px;
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid
    ${({ theme, $hasError }) => ($hasError ? theme.colors.danger : theme.colors.inputBorder)};
  background: ${({ theme }) => theme.colors.inputBg};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.88rem;
  resize: vertical;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const ErrorText = styled.p`
  font-size: 0.78rem;
  color: ${({ theme }) => theme.colors.dangerText};
`;

const ShippingNote = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.5;

  div {
    display: flex;
    align-items: flex-start;
    gap: 8px;
  }

  svg {
    flex-shrink: 0;
    margin-top: 2px;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const CheckoutBtn = styled.button`
  width: 100%;
  min-height: 48px;
  padding: 12px 16px;
  border: none;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.textOnAccent};
  font-size: 0.92rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
  }
`;

/* ===== MOBILE STICKY CART BAR & DRAWER ===== */
const MobileCartBar = styled.div`
  display: none;

  @media (max-width: 1024px) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    position: fixed;
    left: 16px;
    right: 16px;
    bottom: 20px;
    z-index: ${({ theme }) => theme.zIndex.stickyNav};
    background: ${({ theme }) => theme.colors.surfaceElevated};
    border: 1px solid ${({ theme }) => theme.colors.primary};
    border-radius: ${({ theme }) => theme.radius.md};
    padding: 10px 14px;
    box-shadow: ${({ theme }) => theme.colors.shadowLift};
  }

  @media (max-width: 768px) {
    bottom: calc(74px + env(safe-area-inset-bottom));
  }
`;

const MobileBarMeta = styled.div`
  display: flex;
  flex-direction: column;

  span.count {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.74rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }

  span.total {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 1rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const OpenCartBtn = styled.button`
  min-height: 44px;
  padding: 10px 18px;
  border: none;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.textOnAccent};
  font-size: 0.88rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 8px;
`;

const DrawerOverlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: ${({ theme }) => theme.colors.overlay};
  z-index: ${({ theme }) => theme.zIndex.overlay};
`;

const DrawerSheet = styled(motion.div)`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  max-height: 88dvh;
  overflow-y: auto;
  z-index: ${({ theme }) => theme.zIndex.modal};
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border-top: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: 12px 12px 0 0;
  padding: 20px 16px calc(24px + env(safe-area-inset-bottom));
`;

const CloseDrawerBtn = styled.button`
  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

function KatalogSkeletonGrid() {
  return (
    <ProductGrid aria-busy="true" aria-label="Memuat daftar menu">
      {[0, 1, 2, 3].map((idx) => (
        <SkeletonCard key={idx}>
          <SkeletonMedia className="skeleton-shimmer" />
          <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <SkeletonLine className="skeleton-shimmer" $w="35%" $h="12px" />
            <SkeletonLine className="skeleton-shimmer" $w="70%" $h="22px" />
            <SkeletonLine className="skeleton-shimmer" $w="92%" $h="14px" />
            <SkeletonLine className="skeleton-shimmer" $w="42%" $h="18px" />
            <SkeletonLine
              className="skeleton-shimmer"
              $w="100%"
              $h="44px"
              style={{ marginTop: 6 }}
            />
          </div>
        </SkeletonCard>
      ))}
    </ProductGrid>
  );
}

function KatalogContent() {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(() => searchParams.get('q') || '');
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [sortBy, setSortBy] = useState('default');
  const [catalogStatus, setCatalogStatus] = useState('ready');
  const [mobileCartOpen, setMobileCartOpen] = useState(false);

  const [checkoutName, setCheckoutName] = useState('');
  const [checkoutAddress, setCheckoutAddress] = useState('');
  const [checkoutNote, setCheckoutNote] = useState('');
  const [checkoutMethod, setCheckoutMethod] = useState('Ambil di tempat');
  const [formErrors, setFormErrors] = useState({});

  const { items, addItem, incrementItem, decrementItem, deleteItem, clearCart, getTotal } =
    useCartStore();

  useEffect(() => {
    if (!mobileCartOpen) return undefined;
    const handleEsc = (event) => {
      if (event.key === 'Escape') setMobileCartOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileCartOpen]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      const matchCat = activeCategory === 'Semua' || p.category === activeCategory;
      return matchSearch && matchCat;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [search, activeCategory, sortBy]);

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = getTotal();

  const handleAdd = (product) => {
    addItem(product);
    toast.success(`${product.name} ditambahkan ke keranjang.`);
  };

  const handleResetFilters = () => {
    setSearch('');
    setActiveCategory('Semua');
    setSortBy('default');
    setCatalogStatus('ready');
  };

  const handleCheckoutSubmit = (event) => {
    event.preventDefault();
    if (items.length === 0) {
      toast.error('Keranjang masih kosong.');
      return;
    }

    const nextErrors = {};
    if (!checkoutName.trim()) nextErrors.name = 'Nama pemesan wajib diisi.';
    if (!checkoutAddress.trim()) nextErrors.address = 'Alamat lengkap wajib diisi.';

    if (Object.keys(nextErrors).length > 0) {
      setFormErrors(nextErrors);
      return;
    }

    setFormErrors({});
    const message = generateOrderMessage({
      name: checkoutName.trim(),
      address: checkoutAddress.trim(),
      note: checkoutNote.trim(),
      method: checkoutMethod,
      items,
    });

    toast.success('Membuka WhatsApp dengan ringkasan pesanan Anda.');
    openWhatsApp(message);
  };

  const renderCartPanelBody = (isDrawer = false) => (
    <>
      <PanelHeader>
        <PanelTitle id={isDrawer ? 'mobile-cart-title' : 'desktop-cart-title'}>
          <ShoppingCart size={20} aria-hidden="true" />
          Ringkasan Pesanan
        </PanelTitle>
        {isDrawer && (
          <CloseDrawerBtn
            type="button"
            onClick={() => setMobileCartOpen(false)}
            aria-label="Tutup keranjang belanja"
          >
            <X size={18} aria-hidden="true" />
          </CloseDrawerBtn>
        )}
      </PanelHeader>

      {items.length === 0 ? (
        <CartEmptyBox>
          Keranjang masih kosong. Tambahkan menu dari katalog untuk mulai memesan via WhatsApp.
        </CartEmptyBox>
      ) : (
        <>
          {items.map((item) => (
            <CartRow key={`${item.productId}-${item.selectedVariant || 'std'}`}>
              <CartRowTop>
                <div>
                  <CartItemTitle>{item.name}</CartItemTitle>
                  {item.selectedVariant && <CartItemSub>{item.selectedVariant}</CartItemSub>}
                  <CartItemSub>
                    {formatRupiah(item.price)} x {item.qty} ={' '}
                    {formatRupiah(item.price * item.qty)}
                  </CartItemSub>
                </div>
                <DeleteItemBtn
                  type="button"
                  onClick={() => deleteItem(item.productId, item.selectedVariant)}
                  aria-label={`Hapus ${item.name} dari keranjang`}
                >
                  <Trash2 size={16} aria-hidden="true" />
                </DeleteItemBtn>
              </CartRowTop>

              <CartRowControls>
                <MiniQtyGroup>
                  <MiniQtyBtn
                    type="button"
                    onClick={() => decrementItem(item.productId, item.selectedVariant)}
                    aria-label={`Kurangi jumlah ${item.name}`}
                  >
                    <Minus size={15} aria-hidden="true" />
                  </MiniQtyBtn>
                  <MiniQtyVal>{item.qty}</MiniQtyVal>
                  <MiniQtyBtn
                    type="button"
                    onClick={() => incrementItem(item.productId, item.selectedVariant)}
                    aria-label={`Tambah jumlah ${item.name}`}
                  >
                    <Plus size={15} aria-hidden="true" />
                  </MiniQtyBtn>
                </MiniQtyGroup>
              </CartRowControls>
            </CartRow>
          ))}

          <ClearCartBtn type="button" onClick={clearCart}>
            Kosongkan Keranjang
          </ClearCartBtn>

          <TotalRow>
            <TotalLabel>Total Pesanan</TotalLabel>
            <TotalPrice>{formatRupiah(totalAmount)}</TotalPrice>
          </TotalRow>

          <CheckoutForm onSubmit={handleCheckoutSubmit} noValidate>
            <FormHeading>Data Pengiriman</FormHeading>

            <ControlField>
              <FieldLabel htmlFor={isDrawer ? 'm-checkout-name' : 'd-checkout-name'}>
                Nama Pemesan *
              </FieldLabel>
              <Input
                id={isDrawer ? 'm-checkout-name' : 'd-checkout-name'}
                type="text"
                placeholder="Nama lengkap pemesan"
                value={checkoutName}
                onChange={(e) => {
                  setCheckoutName(e.target.value);
                  if (formErrors.name) setFormErrors((prev) => ({ ...prev, name: undefined }));
                }}
                $hasError={Boolean(formErrors.name)}
                aria-invalid={Boolean(formErrors.name)}
              />
              {formErrors.name && <ErrorText>{formErrors.name}</ErrorText>}
            </ControlField>

            <ControlField>
              <FieldLabel htmlFor={isDrawer ? 'm-checkout-addr' : 'd-checkout-addr'}>
                Alamat Lengkap *
              </FieldLabel>
              <TextArea
                id={isDrawer ? 'm-checkout-addr' : 'd-checkout-addr'}
                placeholder="Alamat pengiriman atau patokan lokasi"
                value={checkoutAddress}
                onChange={(e) => {
                  setCheckoutAddress(e.target.value);
                  if (formErrors.address)
                    setFormErrors((prev) => ({ ...prev, address: undefined }));
                }}
                $hasError={Boolean(formErrors.address)}
                aria-invalid={Boolean(formErrors.address)}
              />
              {formErrors.address && <ErrorText>{formErrors.address}</ErrorText>}
            </ControlField>

            <ControlField>
              <FieldLabel htmlFor={isDrawer ? 'm-checkout-method' : 'd-checkout-method'}>
                Metode Pengiriman
              </FieldLabel>
              <SelectWrap>
                <SelectControl
                  id={isDrawer ? 'm-checkout-method' : 'd-checkout-method'}
                  value={checkoutMethod}
                  onChange={(e) => setCheckoutMethod(e.target.value)}
                >
                  <option value="Ambil di tempat">Ambil di tempat</option>
                  <option value="Delivery (Banyuwangi Kota - Gratis)">
                    Delivery (Banyuwangi Kota - Gratis)
                  </option>
                  <option value="Kirim Luar Kota (diskusi via WA)">
                    Kirim Luar Kota (diskusi via WA)
                  </option>
                </SelectControl>
                <ChevronDown size={16} aria-hidden="true" />
              </SelectWrap>
            </ControlField>

            <ControlField>
              <FieldLabel htmlFor={isDrawer ? 'm-checkout-note' : 'd-checkout-note'}>
                Catatan (opsional)
              </FieldLabel>
              <Input
                id={isDrawer ? 'm-checkout-note' : 'd-checkout-note'}
                type="text"
                placeholder="Waktu pengambilan atau permintaan khusus"
                value={checkoutNote}
                onChange={(e) => setCheckoutNote(e.target.value)}
              />
            </ControlField>

            <ShippingNote>
              <div>
                <Check size={15} aria-hidden="true" />
                <span>Banyuwangi Kota: gratis ongkir atau ambil di Jl. Belitung No.65.</span>
              </div>
              <div>
                <Package size={15} aria-hidden="true" />
                <span>Luar Kota: styrofoam + ice gel, ongkir dikonfirmasi via WhatsApp.</span>
              </div>
            </ShippingNote>

            <CheckoutBtn type="submit">
              <FaWhatsapp size={18} aria-hidden="true" />
              Kirim Pesanan via WhatsApp
            </CheckoutBtn>
          </CheckoutForm>
        </>
      )}
    </>
  );

  return (
    <>
      <PageHeader>
        <Container>
          <HeaderGrid>
            <div>
              <Eyebrow>KATALOG MENU ALMERS FOOD</Eyebrow>
              <PageTitle>Menu Frozen Food Siap Masak</PageTitle>
              <PageSubtitle>
                Pilih varian Roti Maryam, Pastel, Kroket, Samosa, Brota, atau Lumpur Kenari. Susun
                pesanan dalam keranjang lalu kirim langsung ke WhatsApp dapur kami.
              </PageSubtitle>
            </div>
            <DeliverySummaryCard>
              <p className="mono">LAYANAN PENGIRIMAN · BANYUWANGI &amp; LUAR KOTA</p>
              <p className="desc">
                Gratis antar untuk wilayah Banyuwangi Kota. Pengiriman luar kota menggunakan boks
                styrofoam, ice gel, dan kardus pelindung.
              </p>
            </DeliverySummaryCard>
          </HeaderGrid>
        </Container>
      </PageHeader>

      <Container>
        <CatalogLayout>
          <div>
            <ControlsPanel>
              <SearchSortRow>
                <ControlField>
                  <FieldLabel htmlFor="katalog-search">Cari menu atau kategori</FieldLabel>
                  <SearchWrap>
                    <SearchIconLeft aria-hidden="true">
                      <Search size={17} />
                    </SearchIconLeft>
                    <SearchInput
                      id="katalog-search"
                      type="text"
                      placeholder="Misalnya: Maryam, Pastel, Kroket..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                    {search && (
                      <ClearSearchBtn
                        type="button"
                        onClick={() => setSearch('')}
                        aria-label="Hapus kata kunci pencarian"
                      >
                        <X size={16} aria-hidden="true" />
                      </ClearSearchBtn>
                    )}
                  </SearchWrap>
                </ControlField>

                <ControlField>
                  <FieldLabel htmlFor="katalog-sort">Urutkan</FieldLabel>
                  <SelectWrap>
                    <SelectControl
                      id="katalog-sort"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                    >
                      <option value="default">Urutan Bawaan</option>
                      <option value="price-asc">Harga Terendah</option>
                      <option value="price-desc">Harga Tertinggi</option>
                    </SelectControl>
                    <ChevronDown size={16} aria-hidden="true" />
                  </SelectWrap>
                </ControlField>
              </SearchSortRow>

              <CategoryBar role="tablist" aria-label="Filter kategori produk">
                {categories.map((cat) => (
                  <CategoryTab
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === cat}
                    $active={activeCategory === cat}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </CategoryTab>
                ))}
              </CategoryBar>
            </ControlsPanel>

            {catalogStatus === 'loading' ? (
              <KatalogSkeletonGrid />
            ) : catalogStatus === 'error' ? (
              <StateCard $isError role="alert">
                <AlertTriangle size={36} aria-hidden="true" />
                <h2>Gagal Memuat Daftar Menu</h2>
                <p>Terjadi kendala saat menampilkan katalog produk. Muat ulang daftar menu.</p>
                <ResetBtn type="button" onClick={handleResetFilters}>
                  Muat Ulang Menu
                </ResetBtn>
              </StateCard>
            ) : filteredProducts.length === 0 ? (
              <StateCard>
                <Search size={36} aria-hidden="true" />
                <h2>Menu Tidak Ditemukan</h2>
                <p>
                  Tidak ada produk yang cocok dengan filter saat ini. Ubah kata kunci atau tampilkan
                  semua kategori menu.
                </p>
                <ResetBtn type="button" onClick={handleResetFilters}>
                  Reset Filter Menu
                </ResetBtn>
              </StateCard>
            ) : (
              <ProductGrid>
                {filteredProducts.map((product, idx) => {
                  const cartItem = items.find(
                    (i) => i.productId === product.id && i.selectedVariant === null
                  );
                  return (
                    <AnimatedSection key={product.id} delay={idx * 0.05}>
                      <ProductCard>
                        <ProductImageFrame>
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 34vw"
                            style={{ objectFit: 'cover' }}
                            priority={idx < 2}
                          />
                        </ProductImageFrame>
                        <ProductBody>
                          <ProductPack>
                            {product.category.toUpperCase()} · {product.contents}
                          </ProductPack>
                          <ProductTitle>{product.name}</ProductTitle>
                          <ProductDesc>{product.description}</ProductDesc>
                          <CardBottom>
                            <PriceValue>{formatRupiah(product.price)}</PriceValue>
                            {cartItem ? (
                              <InlineStepper>
                                <StepperBtn
                                  type="button"
                                  onClick={() => decrementItem(product.id, null)}
                                  aria-label={`Kurangi ${product.name}`}
                                >
                                  <Minus size={16} aria-hidden="true" />
                                </StepperBtn>
                                <StepperLabel>{cartItem.qty} di keranjang</StepperLabel>
                                <StepperBtn
                                  type="button"
                                  onClick={() => incrementItem(product.id, null)}
                                  aria-label={`Tambah ${product.name}`}
                                >
                                  <Plus size={16} aria-hidden="true" />
                                </StepperBtn>
                              </InlineStepper>
                            ) : (
                              <AddButton type="button" onClick={() => handleAdd(product)}>
                                <Plus size={16} aria-hidden="true" />
                                Tambah ke Keranjang
                              </AddButton>
                            )}
                          </CardBottom>
                        </ProductBody>
                      </ProductCard>
                    </AnimatedSection>
                  );
                })}
              </ProductGrid>
            )}
          </div>

          <OrderPanel aria-label="Ringkasan pesanan desktop">
            {renderCartPanelBody(false)}
          </OrderPanel>
        </CatalogLayout>
      </Container>

      {totalCount > 0 && (
        <MobileCartBar>
          <MobileBarMeta>
            <span className="count">{totalCount} kemasan dipilih</span>
            <span className="total">{formatRupiah(totalAmount)}</span>
          </MobileBarMeta>
          <OpenCartBtn type="button" onClick={() => setMobileCartOpen(true)}>
            <ShoppingCart size={17} aria-hidden="true" />
            Lihat Keranjang
          </OpenCartBtn>
        </MobileCartBar>
      )}

      <AnimatePresence>
        {mobileCartOpen && (
          <>
            <DrawerOverlay
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileCartOpen(false)}
            />
            <DrawerSheet
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-cart-title"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            >
              {renderCartPanelBody(true)}
            </DrawerSheet>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default function KatalogPage() {
  return (
    <Suspense
      fallback={
        <Container style={{ paddingTop: 48, paddingBottom: 80 }}>
          <KatalogSkeletonGrid />
        </Container>
      }
    >
      <KatalogContent />
    </Suspense>
  );
}
