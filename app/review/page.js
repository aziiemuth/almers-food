'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import { ExternalLink, MessageSquare, ShoppingBag, ChevronDown, Star } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { toast } from 'sonner';
import AnimatedSection from '@/components/AnimatedSection';
import { products } from '@/data/products';
import { generateReviewMessage, openWhatsApp } from '@/lib/whatsapp';

const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;

  @media (max-width: 768px) {
    padding: 0 16px;
  }
`;

const PageHeader = styled.section`
  padding: 48px 0 36px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: radial-gradient(
    circle at 75% 25%,
    rgba(245, 213, 160, 0.09) 0%,
    rgba(5, 5, 5, 0) 60%
  );

  @media (max-width: 768px) {
    padding: 28px 0 24px;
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
  line-height: 1.12;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 12px;
  max-width: 18ch;

  @media (max-width: 600px) {
    font-size: 2rem;
    line-height: 1.18;
    max-width: 100%;
  }
`;

const PageSubtitle = styled.p`
  font-size: 0.98rem;
  line-height: 1.65;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 60ch;
`;

const MainSection = styled.section`
  padding: clamp(3rem, 6vw, 5rem) 0;
`;

const SplitLayout = styled.div`
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: 36px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

const PanelCard = styled.div`
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 28px;

  @media (max-width: 540px) {
    padding: 22px 18px;
  }
`;

const CardHeading = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.7rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.15;
  margin-bottom: 10px;
`;

const BodyText = styled.p`
  font-size: 0.94rem;
  line-height: 1.65;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 20px;
`;

const PrimaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  width: 100%;
  padding: 12px 20px;
  border: none;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.textOnAccent};
  font-size: 0.94rem;
  font-weight: 600;
  transition: background-color 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
  }
`;

const SecondaryLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 12px 20px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1.5px solid ${({ theme }) => theme.colors.borderStrong};
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.92rem;
  font-weight: 500;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.surfaceHover};
  }
`;

const CatalogLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 12px 20px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1.5px solid ${({ theme }) => theme.colors.borderStrong};
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.92rem;
  font-weight: 500;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.surfaceHover};
  }
`;

const EmptyNotice = styled.div`
  margin-top: 24px;
  padding: 24px 20px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px dashed ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.surface};
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;

  svg {
    color: ${({ theme }) => theme.colors.primary};
  }

  h3 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1.35rem;
    color: ${({ theme }) => theme.colors.text};
  }

  p {
    font-size: 0.88rem;
    color: ${({ theme }) => theme.colors.textMuted};
    line-height: 1.6;
  }
`;

const SessionList = styled.div`
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const SessionReviewCard = styled.article`
  padding: 18px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.primary};
  background: ${({ theme }) => theme.colors.surface};
`;

const SessionMeta = styled.p`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.74rem;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 6px;
`;

/* ===== FORM ===== */
const FormGroup = styled.div`
  margin-bottom: 16px;
`;

const FieldLabel = styled.label`
  display: block;
  font-size: 0.84rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 6px;
`;

const Input = styled.input`
  width: 100%;
  min-height: 44px;
  padding: 10px 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid
    ${({ theme, $hasError }) => ($hasError ? theme.colors.danger : theme.colors.inputBorder)};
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

const TextArea = styled.textarea`
  width: 100%;
  min-height: 104px;
  padding: 10px 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid
    ${({ theme, $hasError }) => ($hasError ? theme.colors.danger : theme.colors.inputBorder)};
  background: ${({ theme }) => theme.colors.inputBg};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.92rem;
  resize: vertical;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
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

const Select = styled.select`
  width: 100%;
  min-height: 44px;
  padding: 10px 40px 10px 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.inputBorder};
  background: ${({ theme }) => theme.colors.inputBg};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.92rem;
  appearance: none;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const RatingGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const RatingOption = styled.button`
  min-width: 52px;
  min-height: 44px;
  padding: 8px 12px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid
    ${({ theme, $selected }) => ($selected ? theme.colors.accent : theme.colors.borderStrong)};
  background: ${({ theme, $selected }) =>
    $selected ? theme.colors.accent : theme.colors.surface};
  color: ${({ theme, $selected }) =>
    $selected ? theme.colors.textOnAccent : theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.86rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
`;

const ErrorText = styled.p`
  margin-top: 6px;
  font-size: 0.78rem;
  color: ${({ theme }) => theme.colors.dangerText};
`;

const BottomBanner = styled.section`
  padding: 40px 0 80px;
`;

const BannerBox = styled.div`
  background: ${({ theme }) => theme.colors.warmAmberBand};
  border: 1px solid rgba(245, 213, 160, 0.22);
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 36px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;

  @media (max-width: 640px) {
    padding: 24px 18px;
  }
`;

export default function ReviewPage() {
  const [name, setName] = useState('');
  const [product, setProduct] = useState(products[0]?.name || 'Roti Maryam Ori');
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [errors, setErrors] = useState({});
  const [submittedReviews, setSubmittedReviews] = useState([]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'Nama Anda wajib diisi.';
    if (!reviewText.trim()) nextErrors.reviewText = 'Isi ulasan atau masukan wajib ditulis.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const entry = {
      id: Date.now(),
      name: name.trim(),
      product,
      rating,
      text: reviewText.trim(),
    };

    const message = generateReviewMessage({
      name: entry.name,
      product: entry.product,
      rating: entry.rating,
      reviewText: entry.text,
    });

    setSubmittedReviews((prev) => [entry, ...prev]);
    setName('');
    setReviewText('');
    toast.success('Ulasan siap dikirim melalui WhatsApp.');
    openWhatsApp(message);
  };

  return (
    <>
      <PageHeader>
        <Container>
          <Eyebrow>ULASAN &amp; MASUKAN PELANGGAN</Eyebrow>
          <PageTitle>Cerita Jujur Setelah Menikmati Menu Almers</PageTitle>
          <PageSubtitle>
            Kami menjaga keterbukaan dengan hanya menampilkan ulasan asli. Anda dapat membaca ulasan
            pembeli di halaman Google Maps resmi Almers Food atau mengirimkan masukan langsung kepada
            kami.
          </PageSubtitle>
        </Container>
      </PageHeader>

      <MainSection>
        <Container>
          <SplitLayout>
            <AnimatedSection>
              <PanelCard>
                <CardHeading>Ulasan Resmi di Google Maps</CardHeading>
                <BodyText>
                  Penilaian pelanggan atas pembelian langsung maupun pengiriman dikumpulkan secara
                  terbuka di profil lokasi Almers Food Banyuwangi (Jl. Belitung No.65, Lateng).
                </BodyText>

                <SecondaryLink
                  href="https://maps.app.goo.gl/Xu2qW1YonqnERZnVA"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ width: '100%' }}
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  Buka Ulasan di Google Maps
                </SecondaryLink>

                {submittedReviews.length > 0 ? (
                  <SessionList aria-live="polite">
                    {submittedReviews.map((item) => (
                      <SessionReviewCard key={item.id}>
                        <SessionMeta>
                          PRATINJAU TERKIRIM KE WA · {item.rating}/5 · {item.product.toUpperCase()}
                        </SessionMeta>
                        <p
                          style={{
                            fontWeight: 600,
                            color: '#FFF8E7',
                            fontSize: '0.94rem',
                            marginBottom: 4,
                          }}
                        >
                          {item.name}
                        </p>
                        <p style={{ color: '#D6C9B4', fontSize: '0.9rem', lineHeight: 1.6 }}>
                          &ldquo;{item.text}&rdquo;
                        </p>
                      </SessionReviewCard>
                    ))}
                  </SessionList>
                ) : (
                  <EmptyNotice>
                    <MessageSquare size={26} aria-hidden="true" />
                    <h3>Belum Ada Ulasan Sesi yang Ditampilkan</h3>
                    <p>
                      Halaman ini tidak menampilkan testimoni rekaan atau angka rating buatan.
                      Silakan cek Google Maps resmi di atas, atau kirim ulasan Anda melalui
                      formulir di samping.
                    </p>
                  </EmptyNotice>
                )}
              </PanelCard>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <PanelCard>
                <CardHeading>Kirim Ulasan Pembelian</CardHeading>
                <BodyText>
                  Sudah mencoba menu Almers Food? Bagikan kesan rasa, tekstur, atau pengalaman
                  pengemasan langsung ke WhatsApp dapur kami.
                </BodyText>

                <form onSubmit={handleSubmit} noValidate>
                  <FormGroup>
                    <FieldLabel htmlFor="review-name">Nama Anda *</FieldLabel>
                    <Input
                      id="review-name"
                      type="text"
                      placeholder="Nama panggilan atau nama lengkap"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      $hasError={Boolean(errors.name)}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <ErrorText>{errors.name}</ErrorText>}
                  </FormGroup>

                  <FormGroup>
                    <FieldLabel htmlFor="review-product">Menu yang Dibeli</FieldLabel>
                    <SelectWrap>
                      <Select
                        id="review-product"
                        value={product}
                        onChange={(e) => setProduct(e.target.value)}
                      >
                        {products.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name} ({p.contents})
                          </option>
                        ))}
                        <option value="Beberapa Menu Campuran">Beberapa Menu Campuran</option>
                      </Select>
                      <ChevronDown size={16} aria-hidden="true" />
                    </SelectWrap>
                  </FormGroup>

                  <FormGroup>
                    <FieldLabel as="span" id="review-rating-label" style={{ marginBottom: 8 }}>
                      Penilaian Anda
                    </FieldLabel>
                    <RatingGroup role="radiogroup" aria-labelledby="review-rating-label">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <RatingOption
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={rating === value}
                          $selected={rating === value}
                          onClick={() => setRating(value)}
                        >
                          <Star
                            size={14}
                            fill={rating === value ? '#050505' : 'none'}
                            aria-hidden="true"
                          />
                          {value}
                        </RatingOption>
                      ))}
                    </RatingGroup>
                  </FormGroup>

                  <FormGroup>
                    <FieldLabel htmlFor="review-text">Ulasan atau Masukan *</FieldLabel>
                    <TextArea
                      id="review-text"
                      placeholder="Ceritakan pengalaman Anda saat memasak dan menikmati produk kami..."
                      value={reviewText}
                      onChange={(e) => {
                        setReviewText(e.target.value);
                        if (errors.reviewText)
                          setErrors((prev) => ({ ...prev, reviewText: undefined }));
                      }}
                      $hasError={Boolean(errors.reviewText)}
                      aria-invalid={Boolean(errors.reviewText)}
                    />
                    {errors.reviewText && <ErrorText>{errors.reviewText}</ErrorText>}
                  </FormGroup>

                  <PrimaryButton type="submit">
                    <FaWhatsapp size={18} aria-hidden="true" />
                    Kirim Ulasan ke WhatsApp
                  </PrimaryButton>
                </form>
              </PanelCard>
            </AnimatedSection>
          </SplitLayout>
        </Container>
      </MainSection>

      <BottomBanner>
        <Container>
          <BannerBox>
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif",
                  fontSize: 'clamp(1.6rem, 3vw, 2.25rem)',
                  fontWeight: 700,
                  color: '#FFF8E7',
                  marginBottom: 6,
                }}
              >
                Ingin Mencoba Menu Almers Food?
              </h2>
              <p style={{ color: '#D6C9B4', fontSize: '0.94rem', maxWidth: '52ch' }}>
                Lihat seluruh daftar harga dan isi kemasan langsung di halaman katalog.
              </p>
            </div>
            <CatalogLink href="/katalog">
              <ShoppingBag size={17} aria-hidden="true" />
              Buka Katalog Menu
            </CatalogLink>
          </BannerBox>
        </Container>
      </BottomBanner>
    </>
  );
}
