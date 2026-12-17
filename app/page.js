'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import styled from 'styled-components';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  MapPin,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import AnimatedSection from '@/components/AnimatedSection';
import { products, featuredProductIds } from '@/data/products';
import { formatRupiah } from '@/lib/formatRupiah';

const OrderModal = dynamic(() => import('@/components/OrderModal'), { ssr: false });

/* ===== SHARED CONTAINER & SECTION RHYTHM ===== */
const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;

  @media (max-width: 768px) {
    padding: 0 16px;
  }
`;

const SectionBlock = styled.section`
  padding: clamp(4rem, 8vw, 7.5rem) 0;
  position: relative;
`;

const ContrastBand = styled.section`
  padding: clamp(4rem, 8vw, 7rem) 0;
  background: ${({ theme }) => theme.colors.warmAmberBand};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const EyebrowMeta = styled.p`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.78rem;
  line-height: 1.45;
  color: ${({ theme }) => theme.colors.primary};
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: 12px;

  @media (max-width: 600px) {
    font-size: 0.72rem;
    letter-spacing: 0.04em;
  }
`;

const SectionHeading = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(2rem, 3.6vw, 3rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.015em;
  color: ${({ theme }) => theme.colors.text};
  max-width: 24ch;
  margin-bottom: 14px;

  @media (max-width: 600px) {
    font-size: 1.85rem;
    line-height: 1.18;
    max-width: 100%;
  }
`;

const SectionLead = styled.p`
  font-size: 1rem;
  line-height: 1.65;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 62ch;
`;

/* ===== HERO: FULL-BLEED TENEBRISM CROSSFADE BACKGROUND ===== */
const HeroSection = styled.section`
  position: relative;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  padding: 112px 0 72px;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.background};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderLight};

  @media (max-width: 768px) {
    min-height: auto;
    flex-direction: column;
    align-items: stretch;
    padding: 76px 16px 44px;
    background: transparent;
  }
`;

const HeroBgStage = styled(motion.div)`
  position: absolute;
  inset: -4% 0;
  z-index: 0;
  pointer-events: none;
  will-change: transform;

  @media (max-width: 768px) {
    position: relative;
    inset: auto;
    width: 100%;
    aspect-ratio: 16 / 9;
    border-radius: ${({ theme }) => theme.radius.md};
    overflow: hidden;
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.surface};
    box-shadow: ${({ theme }) => theme.colors.shadow};
    margin-bottom: 20px;
    transform: none !important;
  }
`;

const HeroBgSlide = styled.div`
  position: absolute;
  inset: 0;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transition: opacity 1.1s ease-in-out;
  will-change: opacity;
`;

const HeroScrim = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: ${({ theme }) => theme.colors.heroOverlayScrim};

  @media (max-width: 768px) {
    display: none;
  }
`;

const HeroContainer = styled(Container)`
  width: 100%;

  @media (max-width: 768px) {
    padding: 0;
  }
`;

const HeroInner = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 36px;
`;

const HeroCopy = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  max-width: 680px;
  min-width: 0;
`;

const HeroTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(2.5rem, 5.2vw, 4.2rem);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.text};
  text-shadow: ${({ theme }) => theme.colors.heroTextShadow};
  margin-bottom: 18px;
  max-width: 15ch;

  @media (max-width: 600px) {
    font-size: 2.15rem;
    line-height: 1.14;
    max-width: 100%;
    margin-bottom: 14px;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1rem;
  line-height: 1.65;
  color: ${({ theme }) => theme.colors.text};
  text-shadow: ${({ theme }) => theme.colors.heroTextShadow};
  max-width: 54ch;
  margin-bottom: 28px;

  @media (max-width: 600px) {
    font-size: 0.94rem;
    line-height: 1.65;
    margin-bottom: 22px;
  }
`;

const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  width: 100%;

  @media (max-width: 540px) {
    flex-direction: column;
  }
`;

const PrimaryCTA = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 48px;
  padding: 12px 24px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.textOnAccent};
  font-size: 0.95rem;
  font-weight: 600;
  transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
    transform: translateY(-2px);
    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.65);
  }
`;

const SecondaryCTA = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 48px;
  padding: 12px 24px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1.5px solid ${({ theme }) => theme.colors.borderStrong};
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.95rem;
  font-weight: 500;
  transition: border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.surfaceHover};
    transform: translateY(-2px);
  }
`;

const SecondaryExternalCTA = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 48px;
  padding: 12px 24px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1.5px solid ${({ theme }) => theme.colors.borderStrong};
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.95rem;
  font-weight: 500;
  transition: border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.surfaceHover};
    transform: translateY(-2px);
  }
`;

/* ===== HERO FOOTER CONTROLS (CAPTION + SLIDE BAR) ===== */
const HeroBottomRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  padding-top: 24px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const HeroFactsStrip = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, auto));
  gap: 16px 28px;

  @media (max-width: 600px) {
    width: 100%;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
`;

const HeroFact = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;

  span.label {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.72rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    text-transform: uppercase;
  }

  span.value {
    font-size: 0.9rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const StageControlsWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;

  @media (max-width: 600px) {
    width: 100%;
    justify-content: space-between;
    padding-top: 12px;
    border-top: 1px solid ${({ theme }) => theme.colors.borderLight};
  }
`;

const SlideCaptionTag = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.76rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 30ch;
`;

const StageVignette = styled.div`
  position: absolute;
  inset: 0;
  background: ${({ theme }) => theme.colors.vignette};
  pointer-events: none;
`;

const StageControls = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
`;

const SlideIndex = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.78rem;
  color: ${({ theme }) => theme.colors.primary};
  margin-right: 4px;
`;

const StageIconButton = styled.button`
  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.heroControlBg};
  color: ${({ theme }) => theme.colors.text};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.surfaceHover};
  }
`;

/* ===== ZIG-ZAG KITCHEN HIGHLIGHTS ===== */
const ZigZagList = styled.div`
  margin-top: 48px;
  display: flex;
  flex-direction: column;
  gap: clamp(3rem, 6vw, 5.5rem);
`;

const ZigZagRow = styled.article`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 48px;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 22px;
  }
`;

const ZigZagMedia = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: ${({ theme }) => theme.radius.md};
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  order: ${({ $reverse }) => ($reverse ? 2 : 1)};

  @media (max-width: 768px) {
    order: 1;
  }
`;

const ZigZagBody = styled.div`
  order: ${({ $reverse }) => ($reverse ? 1 : 2)};
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;

  @media (max-width: 768px) {
    order: 2;
  }
`;

const RowNumber = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.82rem;
  color: ${({ theme }) => theme.colors.primary};
  padding-bottom: 6px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.accent};
  margin-bottom: 14px;
`;

const RowTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.6rem, 2.8vw, 2.2rem);
  font-weight: 700;
  line-height: 1.15;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 12px;
`;

const RowDesc = styled.p`
  font-size: 0.96rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 52ch;
`;

/* ===== ASYMMETRIC FEATURED MENU SHOWCASE ===== */
const ShowcaseHeader = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  margin-bottom: 36px;
`;

const AsymmetricMenuGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
  gap: 24px;
  align-items: stretch;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const HeroProductCard = styled.article`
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

const HeroProductMedia = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  background: ${({ theme }) => theme.colors.surface};
  overflow: hidden;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderLight};
`;

const HeroProductBody = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const StackedCardsColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
  height: 100%;
`;

const CompactProductCard = styled.article`
  width: 100%;
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  overflow: hidden;
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  flex: 1;
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-2px);
  }

  @media (max-width: 560px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const CompactMedia = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 185px;
  background: ${({ theme }) => theme.colors.surface};
  overflow: hidden;
  border-right: 1px solid ${({ theme }) => theme.colors.borderLight};

  @media (max-width: 560px) {
    height: auto;
    min-height: 0;
    aspect-ratio: 4 / 3;
    border-right: none;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderLight};
  }
`;

const CompactBody = styled.div`
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
`;

const ProductMeta = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.76rem;
  color: ${({ theme }) => theme.colors.primary};
  display: inline-block;
  margin-bottom: 6px;
`;

const ProductTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.15;
  margin-bottom: 8px;
`;

const ProductDesc = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
  margin-bottom: 16px;
`;

const ProductFooter = styled.div`
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid ${({ theme }) => theme.colors.borderLight};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

const PriceTag = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 1.15rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.primary};
`;

const OrderBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 10px 18px;
  border: none;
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
`;

/* ===== CONTRAST COMMITMENT BAND ===== */
const CommitmentGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: 48px;
  align-items: start;

  @media (max-width: 840px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
`;

const CommitmentList = styled.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const CommitmentRow = styled.div`
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  gap: 16px;
  padding: 20px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const CommitmentNum = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.primary};
  padding-top: 3px;
`;

const CommitmentText = styled.div`
  h3 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1.35rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 4px;
  }

  p {
    font-size: 0.92rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.65;
  }
`;

const BandLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
`;

/* ===== LOCATION & DIRECT ORDER ===== */
const LocationGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 40px;
  align-items: stretch;

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
`;

const MapFrameBox = styled.div`
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: ${({ theme }) => theme.radius.md};
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};

  @media (max-width: 600px) {
    aspect-ratio: 16 / 10;
  }
`;

const HeroSecondaryCTA = styled(SecondaryCTA)`
  background: ${({ theme }) => theme.colors.heroSecondaryBg};
`;

const VisitHeading = styled.h3`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.75rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.15;
`;

const VisitCard = styled.div`
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 32px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 540px) {
    padding: 24px 18px;
  }
`;

const InfoItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.92rem;
  line-height: 1.65;

  svg {
    flex-shrink: 0;
    margin-top: 4px;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const heroSlides = [
  {
    title: 'Samosa & Camilan Gurih Siap Goreng',
    desc: 'Kulit renyah dengan isian padat berempah, langsung dari dapur Lateng.',
    image: '/foto/Background Slider 3.png',
    alt: 'Sajian Samosa Almers Food dengan bumbu rempah',
  },
  {
    title: 'Roti Maryam Lembut Berlapis',
    desc: 'Dipanggang hangat di teflon, cocok dengan selai manis atau gurih.',
    image: '/foto/Background Slider 2.png',
    alt: 'Aneka penyajian Roti Maryam Almers Food',
  },
  {
    title: 'Almers Food Banyuwangi',
    desc: 'Produsen makanan beku rumahan di Jl. Belitung No.65, Lateng.',
    image: '/foto/Background Slider 1.png',
    alt: 'Identitas resmi Almers Food Banyuwangi',
  },
];

const kitchenHighlights = [
  {
    num: '01 / PROSES RUMAHAN',
    title: 'Adonan Berlapis Buatan Tangan',
    desc: 'Setiap lembar Roti Maryam dan kulit Pastel diuleni langsung di dapur keluarga kami di Lateng tanpa mesin pabrikan masif, menjaga tekstur empuk di dalam dan renyah saat dipanggang atau digoreng.',
    image: '/foto/Roti Maryam Ori.png',
    alt: 'Roti Maryam Original Almers Food di atas piring saji hitam',
  },
  {
    num: '02 / PRAKTIS SETIAP HARI',
    title: 'Lima Menit dari Freezer ke Meja Makan',
    desc: 'Dirancang untuk stok sarapan keluarga, bekal kerja, maupun suguhan tamu mendadak. Cukup keluarkan dari freezer, diamkan sejenak, lalu goreng atau panggang hingga keemasan.',
    image: '/foto/Pastel.jpg',
    alt: 'Pastel isi sayur dan bihun Almers Food siap saji',
  },
  {
    num: '03 / PENGEMASAN AMAN',
    title: 'Siap Antar Banyuwangi dan Luar Kota',
    desc: 'Area Banyuwangi Kota gratis ongkos kirim. Untuk pengiriman ke luar kota, produk dikemas rapat menggunakan boks styrofoam, ice gel, dan lapisan kardus tebal.',
    image: '/foto/Samosa.jpeg',
    alt: 'Samosa goreng renyah dengan isian daging dan sayuran',
  },
];

const commitments = [
  {
    num: '01',
    title: 'Bahan Segar Pilihan',
    desc: 'Sayuran, daging cincang, coklat, dan mentega disiapkan segar di setiap jadwal produksi dapur.',
  },
  {
    num: '02',
    title: 'Dapur Higienis dan Halal',
    desc: 'Pengolahan bersih dengan peralatan terpisah dan bahan baku halal untuk seluruh varian menu.',
  },
  {
    num: '03',
    title: 'Tanpa Pengawet Sintetis',
    desc: 'Keawetan produk dijaga secara alami melalui pembekuan cepat dan penyimpanan freezer yang stabil.',
  },
  {
    num: '04',
    title: 'Pemesanan Langsung Tanpa Perantara',
    desc: 'Konsultasi varian, stok harian, dan jadwal pengantaran langsung dengan pemilik dapur melalui WhatsApp.',
  },
];

const featuredProducts = featuredProductIds
  .map((id) => products.find((p) => p.id === id))
  .filter(Boolean);

export default function HomePage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [orderProduct, setOrderProduct] = useState(null);
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(heroScrollProgress, [0, 1], ['0%', '8%']);
  const bgScale = useTransform(heroScrollProgress, [0, 1], [1, 1.05]);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const currentSlide = heroSlides[slideIndex];
  const primaryFeatured = featuredProducts[0];
  const secondaryFeatured = featuredProducts.slice(1, 3);

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <>
      {/* 1. FULL-BLEED TENEBRISM CROSSFADE HERO */}
      <HeroSection
        ref={heroRef}
        aria-roledescription="carousel"
        aria-label="Sorotan latar belakang Almers Food"
      >
        <HeroBgStage
          aria-hidden="true"
          style={shouldReduceMotion ? undefined : { y: bgParallaxY, scale: bgScale }}
        >
          {heroSlides.map((slide, idx) => (
            <HeroBgSlide key={slide.image} $active={idx === slideIndex}>
              <Image
                src={slide.image}
                alt={idx === slideIndex ? slide.alt : ''}
                fill
                sizes="100vw"
                quality={90}
                style={{ objectFit: 'cover' }}
                priority={idx === 0}
                loading="eager"
                fetchPriority={idx === 0 ? 'high' : 'auto'}
              />
            </HeroBgSlide>
          ))}
        </HeroBgStage>
        <HeroScrim aria-hidden="true" />

        <HeroContainer>
          <HeroInner>
            <HeroCopy
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            >
              <EyebrowMeta>LATENG · BANYUWANGI · BUKA 08.00 - 21.00 WIB</EyebrowMeta>
              <HeroTitle>Frozen Food Rumahan, Hangat di Setiap Sajian.</HeroTitle>
              <HeroSubtitle>
                Almers Food menghadirkan Roti Maryam, Pastel, Kroket, Samosa, Brota, dan Lumpur
                Kenari olahan tangan dari Banyuwangi. Higienis, halal, dan siap dimasak kapan saja.
              </HeroSubtitle>
              <HeroActions>
                <PrimaryCTA
                  href="https://wa.me/6287806554701"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp size={19} aria-hidden="true" />
                  Pesan via WhatsApp
                </PrimaryCTA>
                <HeroSecondaryCTA href="/katalog">
                  <ShoppingBag size={18} aria-hidden="true" />
                  Jelajahi Katalog Menu
                </HeroSecondaryCTA>
              </HeroActions>
            </HeroCopy>

            <HeroBottomRow>
              <HeroFactsStrip>
                <HeroFact>
                  <span className="label">Menu Tersedia</span>
                  <span className="value">{products.length} Varian Beku</span>
                </HeroFact>
                <HeroFact>
                  <span className="label">Banyuwangi Kota</span>
                  <span className="value">Gratis Ongkir / COD</span>
                </HeroFact>
                <HeroFact>
                  <span className="label">Luar Kota</span>
                  <span className="value">Styrofoam + Ice Gel</span>
                </HeroFact>
              </HeroFactsStrip>

              <StageControlsWrap>
                <SlideCaptionTag>{currentSlide.title}</SlideCaptionTag>
                <StageControls>
                  <SlideIndex aria-live="polite">
                    0{slideIndex + 1} / 0{heroSlides.length}
                  </SlideIndex>
                  <StageIconButton
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Latar belakang sebelumnya"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </StageIconButton>
                  <StageIconButton
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Jeda pergantian latar belakang' : 'Putar pergantian latar belakang'}
                  >
                    {isPlaying ? (
                      <Pause size={16} aria-hidden="true" />
                    ) : (
                      <Play size={16} aria-hidden="true" />
                    )}
                  </StageIconButton>
                  <StageIconButton
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Latar belakang berikutnya"
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </StageIconButton>
                </StageControls>
              </StageControlsWrap>
            </HeroBottomRow>
          </HeroInner>
        </HeroContainer>
      </HeroSection>

      {/* 2. ZIG-ZAG KITCHEN HIGHLIGHTS */}
      <SectionBlock>
        <Container>
          <AnimatedSection>
            <EyebrowMeta>KEUNGGULAN DAPUR ALMERS</EyebrowMeta>
            <SectionHeading>Dikerjakan Tangan, Terjaga Hingga Meja Makan</SectionHeading>
            <SectionLead>
              Setiap kemasan melewati proses pengolahan rumahan yang rapi agar Anda bisa menyajikan
              camilan hangat tanpa repot menyiapkan adonan dari awal.
            </SectionLead>
          </AnimatedSection>

          <ZigZagList>
            {kitchenHighlights.map((item, idx) => (
              <AnimatedSection key={item.num} delay={idx * 0.08}>
                <ZigZagRow>
                  <ZigZagMedia $reverse={idx % 2 === 1}>
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 48vw"
                      style={{ objectFit: 'cover' }}
                    />
                    <StageVignette aria-hidden="true" />
                  </ZigZagMedia>
                  <ZigZagBody $reverse={idx % 2 === 1}>
                    <RowNumber>{item.num}</RowNumber>
                    <RowTitle>{item.title}</RowTitle>
                    <RowDesc>{item.desc}</RowDesc>
                  </ZigZagBody>
                </ZigZagRow>
              </AnimatedSection>
            ))}
          </ZigZagList>
        </Container>
      </SectionBlock>

      {/* 3. ASYMMETRIC FEATURED MENU SHOWCASE */}
      <SectionBlock style={{ paddingTop: '1rem' }}>
        <Container>
          <AnimatedSection>
            <ShowcaseHeader>
              <div>
                <EyebrowMeta>SOROTAN MENU FAVORIT</EyebrowMeta>
                <SectionHeading style={{ marginBottom: 8 }}>
                  Pilihan Utama dari Katalog Kami
                </SectionHeading>
                <SectionLead>
                  Tiga menu yang paling sering dipesan untuk stok kulkas dan acara keluarga.
                </SectionLead>
              </div>
              <SecondaryCTA href="/katalog">
                <ShoppingBag size={17} aria-hidden="true" />
                Lihat Semua {products.length} Menu
              </SecondaryCTA>
            </ShowcaseHeader>
          </AnimatedSection>

          <AsymmetricMenuGrid>
            {primaryFeatured && (
              <AnimatedSection>
                <HeroProductCard>
                  <HeroProductMedia>
                    <Image
                      src={primaryFeatured.image}
                      alt={primaryFeatured.name}
                      fill
                      sizes="(max-width: 900px) 100vw, 52vw"
                      style={{ objectFit: 'cover' }}
                    />
                    <StageVignette aria-hidden="true" />
                  </HeroProductMedia>
                  <HeroProductBody>
                    <ProductMeta>
                      {primaryFeatured.category.toUpperCase()} · {primaryFeatured.contents}
                    </ProductMeta>
                    <ProductTitle style={{ fontSize: '1.9rem' }}>
                      {primaryFeatured.name}
                    </ProductTitle>
                    <ProductDesc>{primaryFeatured.description}</ProductDesc>
                    <ProductFooter>
                      <PriceTag>{formatRupiah(primaryFeatured.price)}</PriceTag>
                      <OrderBtn type="button" onClick={() => setOrderProduct(primaryFeatured)}>
                        <ShoppingBag size={16} aria-hidden="true" />
                        Pesan Produk Ini
                      </OrderBtn>
                    </ProductFooter>
                  </HeroProductBody>
                </HeroProductCard>
              </AnimatedSection>
            )}

            <StackedCardsColumn>
              {secondaryFeatured.map((product, idx) => (
                <AnimatedSection key={product.id} delay={(idx + 1) * 0.1} style={{ flex: 1, display: 'flex' }}>
                  <CompactProductCard>
                    <CompactMedia>
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 560px) 100vw, 180px"
                        style={{ objectFit: 'cover' }}
                      />
                    </CompactMedia>
                    <CompactBody>
                      <div>
                        <ProductMeta>
                          {product.category.toUpperCase()} · {product.contents}
                        </ProductMeta>
                        <ProductTitle>{product.name}</ProductTitle>
                        <ProductDesc style={{ marginBottom: 0 }}>{product.description}</ProductDesc>
                      </div>
                      <ProductFooter>
                        <PriceTag>{formatRupiah(product.price)}</PriceTag>
                        <OrderBtn type="button" onClick={() => setOrderProduct(product)}>
                          <ShoppingBag size={16} aria-hidden="true" />
                          Pesan Produk
                        </OrderBtn>
                      </ProductFooter>
                    </CompactBody>
                  </CompactProductCard>
                </AnimatedSection>
              ))}
            </StackedCardsColumn>
          </AsymmetricMenuGrid>
        </Container>
      </SectionBlock>

      {/* 4. CONTRAST BAND: KITCHEN IDENTITY & VALUES */}
      <ContrastBand>
        <Container>
          <CommitmentGrid>
            <AnimatedSection>
              <EyebrowMeta>DAPUR LATENG · BANYUWANGI</EyebrowMeta>
              <SectionHeading>Komitmen Kualitas di Setiap Batch Produksi</SectionHeading>
              <SectionLead>
                Berawal dari dapur rumahan di Banyuwangi, Almers Food berkomitmen menyajikan
                makanan beku halal dengan rasa konsisten, kemasan rapi, dan proses pemesanan yang
                jujur.
              </SectionLead>
              <BandLinks>
                <SecondaryCTA href="/tentang">Kenali Dapur Kami</SecondaryCTA>
                <SecondaryCTA href="/review">Ulasan Pelanggan</SecondaryCTA>
              </BandLinks>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <CommitmentList>
                {commitments.map((item, idx) => (
                  <AnimatedSection key={item.num} delay={idx * 0.1}>
                    <CommitmentRow>
                      <CommitmentNum>{item.num}</CommitmentNum>
                      <CommitmentText>
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                      </CommitmentText>
                    </CommitmentRow>
                  </AnimatedSection>
                ))}
              </CommitmentList>
            </AnimatedSection>
          </CommitmentGrid>
        </Container>
      </ContrastBand>

      {/* 5. STOREFRONT LOCATION & DIRECT WHATSAPP ORDER */}
      <SectionBlock>
        <Container>
          <AnimatedSection>
            <EyebrowMeta>KUNJUNGI TOKO ATAU PESAN ONLINE</EyebrowMeta>
            <SectionHeading style={{ marginBottom: 32 }}>
              Lokasi Toko Almers Food Banyuwangi
            </SectionHeading>
          </AnimatedSection>

          <LocationGrid>
            <AnimatedSection>
              <MapFrameBox>
                <iframe
                  src="https://maps.google.com/maps?q=-8.201557,114.378705&hl=id&z=17&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi Almers Food Banyuwangi di Google Maps"
                />
              </MapFrameBox>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <VisitCard>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  <VisitHeading>Ambil di Tempat atau Antar ke Rumah Anda</VisitHeading>

                  <InfoItem>
                    <MapPin size={18} aria-hidden="true" />
                    <span>
                      <strong>Alamat:</strong> Jl. Belitung No.65, Lateng, Kec. Banyuwangi,
                      Kabupaten Banyuwangi, Jawa Timur 68413
                    </span>
                  </InfoItem>

                  <InfoItem>
                    <Clock size={18} aria-hidden="true" />
                    <span>
                      <strong>Jam Layanan:</strong> Setiap hari pukul 08.00 - 21.00 WIB
                    </span>
                  </InfoItem>

                  <InfoItem>
                    <ShoppingBag size={18} aria-hidden="true" />
                    <span>
                      <strong>Pengiriman:</strong> Gratis ongkir area Banyuwangi Kota. Pengiriman
                      luar kota memakai styrofoam, ice gel, dan kardus tebal.
                    </span>
                  </InfoItem>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <PrimaryCTA
                    href="https://wa.me/6287806554701"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaWhatsapp size={19} aria-hidden="true" />
                    Chat WhatsApp Sekarang
                  </PrimaryCTA>
                  <SecondaryExternalCTA
                    href="https://maps.app.goo.gl/Xu2qW1YonqnERZnVA"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    Buka di Google Maps
                  </SecondaryExternalCTA>
                </div>
              </VisitCard>
            </AnimatedSection>
          </LocationGrid>
        </Container>
      </SectionBlock>

      {orderProduct && (
        <OrderModal product={orderProduct} onClose={() => setOrderProduct(null)} />
      )}
    </>
  );
}
