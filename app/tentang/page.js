'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ShoppingBag, MapPin, Clock, Truck } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import AnimatedSection from '@/components/AnimatedSection';
import { products } from '@/data/products';

const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;

  @media (max-width: 768px) {
    padding: 0 16px;
  }
`;

const HeaderSection = styled.section`
  padding: 48px 0 48px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.headerGlow};

  @media (max-width: 768px) {
    padding: 28px 0 36px;
  }
`;

const SplitHero = styled.div`
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 44px;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 28px;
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
  font-size: clamp(2.25rem, 4.4vw, 3.5rem);
  font-weight: 700;
  line-height: 1.08;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 16px;
  max-width: 16ch;
`;

const LeadText = styled.p`
  font-size: 1rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 56ch;
`;

const PhotoFrame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: ${({ theme }) => theme.radius.md};
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
`;

const Vignette = styled.div`
  position: absolute;
  inset: 0;
  background: ${({ theme }) => theme.colors.vignette};
  pointer-events: none;
`;

/* ===== FACTS STRIP ===== */
const FactsBand = styled.section`
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const FactsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const FactCell = styled.div`
  padding: 24px 18px;
  border-right: 1px solid ${({ theme }) => theme.colors.borderLight};

  &:last-child {
    border-right: none;
  }

  @media (max-width: 768px) {
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderLight};
    &:nth-child(2n) {
      border-right: none;
    }
    &:nth-child(3),
    &:nth-child(4) {
      border-bottom: none;
    }
  }

  p.val {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1.8rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.primary};
    line-height: 1.15;
    margin-bottom: 4px;

    @media (max-width: 480px) {
      font-size: 1.45rem;
    }
  }

  p.lbl {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.74rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

/* ===== STORY & ACCORDION ===== */
const SectionBlock = styled.section`
  padding: clamp(4rem, 7vw, 6.5rem) 0;
`;

const StoryGrid = styled.div`
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 48px;
  align-items: start;
  margin-top: 32px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.9rem, 3.4vw, 2.75rem);
  font-weight: 700;
  line-height: 1.12;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 12px;
`;

const AccordionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const AccordionCard = styled.div`
  border: 1px solid
    ${({ theme, $open }) => ($open ? theme.colors.primary : theme.colors.border)};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme, $open }) =>
    $open ? theme.colors.surfaceElevated : theme.colors.surface};
  overflow: hidden;
  transition: border-color 0.2s ease, background-color 0.2s ease;
`;

const AccordionButton = styled.button`
  width: 100%;
  min-height: 56px;
  padding: 14px 18px;
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  text-align: left;
`;

const AccordionMeta = styled.span`
  display: block;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 2px;
`;

const AccordionHeading = styled.span`
  display: block;
  font-size: 0.96rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

const AccordionPanel = styled(motion.div)`
  overflow: hidden;

  div.inner {
    padding: 0 18px 18px;
    font-size: 0.92rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.7;
  }
`;

const TimelineColumn = styled.div`
  border-left: 1px solid ${({ theme }) => theme.colors.borderStrong};
  padding-left: 24px;
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const TimelineEntry = styled.div`
  span.num {
    display: inline-block;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.78rem;
    color: ${({ theme }) => theme.colors.primary};
    margin-bottom: 4px;
  }

  h3 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1.4rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 6px;
  }

  p {
    font-size: 0.9rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.65;
  }
`;

/* ===== PRINCIPLES BAND (WARM AMBER CONTRAST) ===== */
const WarmContrastBand = styled.section`
  padding: clamp(4rem, 7vw, 6.5rem) 0;
  background: ${({ theme }) => theme.colors.warmAmberBand};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const PrinciplesGrid = styled.div`
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 44px;
  align-items: start;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

const PrincipleRow = styled.div`
  padding: 18px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  h3 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1.35rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 4px;
  }

  p {
    font-size: 0.9rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.65;
  }
`;

/* ===== SHIPPING PROCESS ===== */
const ShippingGrid = styled.div`
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: 40px;
  align-items: center;
  margin-top: 24px;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

const ShippingSteps = styled.div`
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const StepItem = styled.div`
  display: grid;
  grid-template-columns: 40px 1fr;
  gap: 14px;
  align-items: start;
  padding: 12px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderLight};

  span.step {
    width: 36px;
    height: 36px;
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.textOnAccent};
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.85rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  h3 {
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: 0.94rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 2px;
  }

  p {
    font-size: 0.84rem;
    color: ${({ theme }) => theme.colors.textMuted};
    line-height: 1.55;
  }
`;

const MetaBadges = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 20px;

  span {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 0.86rem;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

/* ===== CTA FOOTER BAND ===== */
const AccordionChevron = styled(ChevronDown)`
  color: ${({ theme }) => theme.colors.primary};
  flex-shrink: 0;
  transition: transform 0.25s ease;
`;

const PrinciplesContainer = styled.div`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const CTADesc = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.94rem;
  max-width: 50ch;
`;

const CTACard = styled.div`
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 40px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 24px;

  @media (max-width: 640px) {
    padding: 28px 18px;
  }
`;

const CTAActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  @media (max-width: 540px) {
    width: 100%;
    flex-direction: column;
  }
`;

const PrimaryCTA = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 12px 22px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.textOnAccent};
  font-size: 0.92rem;
  font-weight: 600;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
  }
`;

const SecondaryCTA = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 12px 22px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1.5px solid ${({ theme }) => theme.colors.borderStrong};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.92rem;
  font-weight: 500;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.surfaceHover};
  }
`;

const narratives = [
  {
    id: 'awal-mula',
    badge: '01 · KISAH PENDIRIAN',
    title: 'Berawal dari Dapur Rumah di Lateng',
    content:
      'Almers Food berawal dari kebiasaan keluarga di Lateng, Banyuwangi menyiapkan roti maryam dan pastel buatan tangan untuk acara keluarga serta pesanan tetangga sekitar. Respon positif membuat kami menghadirkan kemasan beku siap olah agar lebih mudah disimpan di rumah.',
  },
  {
    id: 'kualitas-bahan',
    badge: '02 · ADONAN & BAHAN',
    title: 'Adonan Manual Tanpa Pengawet Buatan',
    content:
      'Setiap lembar roti maryam diuleni manual menggunakan mentega dan tepung pilihan untuk menjaga serat lapisannya tetap lembut. Kami tidak memakai pengawet sintetis; kesegaran produk dijaga lewat proses pembekuan yang benar.',
  },
  {
    id: 'kebersihan-dapur',
    badge: '03 · HIGIENITAS & HALAL',
    title: 'Standar Kebersihan di Setiap Batch',
    content:
      'Bahan baku disiapkan segar sebelum produksi, peralatan dapur dibersihkan rutin, dan produk langsung dikemas rapat sebelum disimpan pada suhu beku agar cita rasa serta kehalalannya tetap terjaga.',
  },
  {
    id: 'kemasan-antarkota',
    badge: '04 · PENGIRIMAN LUAR KOTA',
    title: 'Sistem Kemasan Insulasi untuk Perjalanan Jauh',
    content:
      'Pesanan luar Banyuwangi disiapkan dengan boks styrofoam, ice gel beku, serta lapisan kardus luar agar suhu produk tetap dingin selama perjalanan menuju kota tujuan.',
  },
];

const timeline = [
  {
    num: 'TAHAP 01',
    title: 'Resep Keluarga',
    text: 'Mulai memproduksi roti maryam dan gorengan beku dari dapur rumah untuk kebutuhan keluarga dan tetangga.',
  },
  {
    num: 'TAHAP 02',
    title: 'Penambahan Varian Menu',
    text: 'Menghadirkan Kroket, Samosa Sayur & Daging, Brota, hingga Lumpur Kenari sebagai pilihan camilan lengkap.',
  },
  {
    num: 'TAHAP 03',
    title: 'Toko Fisik & Kirim Antarkota',
    text: 'Melayani pembelian langsung di Jl. Belitung No.65 Banyuwangi, gratis antar dalam kota, serta pengiriman berinsulasi ke luar kota.',
  },
];

const principles = [
  {
    title: 'Dikerjakan dengan Teliti',
    desc: 'Setiap kemasan diproduksi dalam jumlah terukur agar mutu adonan dan isian tidak menurun.',
  },
  {
    title: 'Kemasan Rapi dan Aman',
    desc: 'Tertutup rapat supaya produk terlindung dari bau kulkas maupun guncangan saat dikirim.',
  },
  {
    title: 'Harga Jujur Sesuai Isi',
    desc: 'Isi per kemasan (5 atau 10 potong) dan harga tertera jelas di katalog tanpa biaya tersembunyi.',
  },
  {
    title: 'Komunikasi Langsung via WhatsApp',
    desc: 'Pembeli dapat menanyakan ketersediaan stok harian dan estimasi ongkir luar kota secara langsung.',
  },
];

const shippingSteps = [
  {
    step: '01',
    title: 'Penataan dalam Styrofoam',
    desc: 'Produk beku ditata rapat di dalam boks styrofoam untuk menahan suhu luar.',
  },
  {
    step: '02',
    title: 'Penambahan Ice Gel Beku',
    desc: 'Ice gel ditempatkan di sekeliling produk agar tetap dingin selama pengiriman.',
  },
  {
    step: '03',
    title: 'Pelapisan Kardus Tebal',
    desc: 'Boks dibungkus kardus kokoh dan disegel rapat untuk perlindungan ekstra.',
  },
  {
    step: '04',
    title: 'Tiba Siap Masuk Freezer',
    desc: 'Setelah tiba di rumah, produk bisa langsung disimpan di freezer atau diolah.',
  },
];

export default function TentangPage() {
  const [openId, setOpenId] = useState('awal-mula');

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <HeaderSection>
        <Container>
          <SplitHero>
            <div>
              <Eyebrow>TENTANG ALMERS FOOD BANYUWANGI</Eyebrow>
              <PageTitle>Dari Dapur Keluarga ke Meja Makan Anda</PageTitle>
              <LeadText>
                Almers Food adalah usaha makanan beku rumahan di Lateng, Banyuwangi. Kami meracik
                Roti Maryam, Pastel, Kroket, Samosa, Brota, dan Lumpur Kenari dengan bahan halal,
                proses higienis, serta kemasan siap masak yang praktis.
              </LeadText>
            </div>
            <PhotoFrame>
              <Image
                src="/foto/Background Slider 2.png"
                alt="Sajian Roti Maryam buatan Almers Food Banyuwangi"
                fill
                sizes="(max-width: 900px) 100vw, 48vw"
                style={{ objectFit: 'cover' }}
                priority
                fetchPriority="high"
              />
              <Vignette aria-hidden="true" />
            </PhotoFrame>
          </SplitHero>
        </Container>
      </HeaderSection>

      <FactsBand>
        <Container>
          <FactsGrid>
            <FactCell>
              <p className="val">{products.length} Menu</p>
              <p className="lbl">VARIAN FROZEN FOOD</p>
            </FactCell>
            <FactCell>
              <p className="val">Homemade</p>
              <p className="lbl">OLAHAN DAPUR RUMAHAN</p>
            </FactCell>
            <FactCell>
              <p className="val">Halal</p>
              <p className="lbl">BAHAN BAKU TERJAGA</p>
            </FactCell>
            <FactCell>
              <p className="val">Lateng</p>
              <p className="lbl">JL. BELITUNG NO.65 BWI</p>
            </FactCell>
          </FactsGrid>
        </Container>
      </FactsBand>

      <SectionBlock>
        <Container>
          <AnimatedSection>
            <Eyebrow>PERJALANAN &amp; STANDAR PRODUKSI</Eyebrow>
            <SectionTitle>Bagaimana Menu Almers Food Disiapkan</SectionTitle>
          </AnimatedSection>

          <StoryGrid>
            <AnimatedSection>
              <AccordionList>
                {narratives.map((item) => {
                  const isOpen = openId === item.id;
                  return (
                    <AccordionCard key={item.id} $open={isOpen}>
                      <AccordionButton
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        aria-controls={`about-panel-${item.id}`}
                      >
                        <span>
                          <AccordionMeta>{item.badge}</AccordionMeta>
                          <AccordionHeading>{item.title}</AccordionHeading>
                        </span>
                        <AccordionChevron
                          size={18}
                          style={{
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          }}
                          aria-hidden="true"
                        />
                      </AccordionButton>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <AccordionPanel
                            id={`about-panel-${item.id}`}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.24, ease: 'easeOut' }}
                          >
                            <div className="inner">{item.content}</div>
                          </AccordionPanel>
                        )}
                      </AnimatePresence>
                    </AccordionCard>
                  );
                })}
              </AccordionList>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <TimelineColumn>
                {timeline.map((t) => (
                  <TimelineEntry key={t.num}>
                    <span className="num">{t.num}</span>
                    <h3>{t.title}</h3>
                    <p>{t.text}</p>
                  </TimelineEntry>
                ))}
              </TimelineColumn>
            </AnimatedSection>
          </StoryGrid>
        </Container>
      </SectionBlock>

      <WarmContrastBand>
        <Container>
          <PrinciplesGrid>
            <AnimatedSection>
              <Eyebrow>VISI &amp; KOMITMEN</Eyebrow>
              <SectionTitle>Makanan Beku yang Tetap Terasa Buatan Rumah</SectionTitle>
              <LeadText>
                Kami ingin menghadirkan solusi makanan praktis yang tetap jujur pada rasa rumahan:
                mudah disiapkan untuk sarapan keluarga maupun bekal kerja tanpa mengorbankan
                kualitas bahan.
              </LeadText>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <PrinciplesContainer>
                {principles.map((p, idx) => (
                  <AnimatedSection key={p.title} delay={idx * 0.1}>
                    <PrincipleRow>
                      <h3>{p.title}</h3>
                      <p>{p.desc}</p>
                    </PrincipleRow>
                  </AnimatedSection>
                ))}
              </PrinciplesContainer>
            </AnimatedSection>
          </PrinciplesGrid>
        </Container>
      </WarmContrastBand>

      <SectionBlock>
        <Container>
          <AnimatedSection>
            <Eyebrow>PENGEMASAN &amp; PENGIRIMAN</Eyebrow>
            <SectionTitle>Pengiriman Banyuwangi Kota dan Luar Kota</SectionTitle>
          </AnimatedSection>

          <ShippingGrid>
            <AnimatedSection>
              <LeadText style={{ marginBottom: 16 }}>
                Untuk pembeli di wilayah Banyuwangi Kota, pesanan dapat diambil langsung di toko
                atau diantar gratis tanpa biaya ongkir tambahan.
              </LeadText>
              <LeadText>
                Untuk pengiriman luar kota, setiap paket dikemas memakai styrofoam, ice gel, dan
                kardus tebal agar produk tetap dingin selama perjalanan 1 sampai 3 hari menuju
                alamat Anda.
              </LeadText>
              <MetaBadges>
                <span>
                  <MapPin size={16} aria-hidden="true" />
                  Gratis Ongkir Banyuwangi Kota
                </span>
                <span>
                  <Clock size={16} aria-hidden="true" />
                  Estimasi Luar Kota 1-3 Hari
                </span>
                <span>
                  <Truck size={16} aria-hidden="true" />
                  Diskusi Ekspedisi via WA
                </span>
              </MetaBadges>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <ShippingSteps>
                {shippingSteps.map((s, idx) => (
                  <AnimatedSection key={s.step} delay={idx * 0.1}>
                    <StepItem>
                      <span className="step">{s.step}</span>
                      <div>
                        <h3>{s.title}</h3>
                        <p>{s.desc}</p>
                      </div>
                    </StepItem>
                  </AnimatedSection>
                ))}
              </ShippingSteps>
            </AnimatedSection>
          </ShippingGrid>
        </Container>
      </SectionBlock>

      <SectionBlock style={{ paddingTop: 0 }}>
        <Container>
          <CTACard>
            <div>
              <SectionTitle style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', marginBottom: 6 }}>
                Siap Memesan untuk Stok Rumah Anda?
              </SectionTitle>
              <CTADesc>
                Pilih menu di katalog atau hubungi kami langsung melalui WhatsApp untuk menanyakan
                stok hari ini.
              </CTADesc>
            </div>
            <CTAActions>
              <PrimaryCTA
                href="https://wa.me/6287806554701"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp size={18} aria-hidden="true" />
                Chat WhatsApp
              </PrimaryCTA>
              <SecondaryCTA href="/katalog">
                <ShoppingBag size={17} aria-hidden="true" />
                Lihat Katalog Menu
              </SecondaryCTA>
            </CTAActions>
          </CTACard>
        </Container>
      </SectionBlock>
    </>
  );
}
