'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import { MapPin, Phone, Clock } from 'lucide-react';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';

const FooterRoot = styled.footer`
  background: linear-gradient(180deg, #120C07 0%, #050505 100%);
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.textSecondary};
  padding: 64px 24px 32px;

  @media (max-width: 768px) {
    padding: 48px 16px calc(92px + env(safe-area-inset-bottom));
  }
`;

const FooterGrid = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.5fr 0.85fr 1.15fr;
  gap: 48px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
    gap: 36px;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

const BrandZone = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const BrandHead = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const BrandName = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.75rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.1;

  span {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const BrandManifesto = styled.p`
  font-size: 0.92rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.7;
  max-width: 46ch;
`;

const MetaRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.86rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.6;

  svg {
    flex-shrink: 0;
    margin-top: 3px;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const HoursTag = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.78rem;
  color: ${({ theme }) => theme.colors.primary};
  letter-spacing: 0.03em;
`;

const ZoneHeading = styled.h3`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.35rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 14px;
`;

const NavList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const FooterLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  transition: color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    transform: translateX(4px);
  }
`;

const ExternalFooterLink = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  transition: color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    transform: translateX(4px);
  }
`;

const ActionZone = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const WhatsAppAction = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 48px;
  padding: 12px 20px;
  width: fit-content;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.textOnAccent};
  font-size: 0.9rem;
  font-weight: 600;
  transition: background-color 0.2s ease, transform 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
    transform: translateY(-1px);
  }

  @media (max-width: 600px) {
    width: 100%;
  }
`;

const SocialRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const SocialButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.surfaceHover};
  }
`;

const BottomLine = styled.div`
  max-width: 1280px;
  margin: 44px auto 0;
  padding-top: 20px;
  border-top: 1px solid ${({ theme }) => theme.colors.borderLight};
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const MonoLocation = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export default function Footer() {
  return (
    <FooterRoot>
      <FooterGrid>
        <BrandZone>
          <BrandHead>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                overflow: 'hidden',
                border: '1.5px solid #F5D5A0',
                flexShrink: 0,
              }}
            >
              <Image
                src="/logo.svg"
                alt="Logo Almers Food"
                width={40}
                height={40}
                style={{ objectFit: 'contain' }}
              />
            </div>
            <BrandName>
              Almers <span>Food</span>
            </BrandName>
          </BrandHead>

          <BrandManifesto>
            Dapur rumahan di Lateng, Banyuwangi yang menyiapkan Roti Maryam, Pastel, Kroket,
            Samosa, Brota, dan Lumpur Kenari dalam kemasan beku siap saji.
          </BrandManifesto>

          <MetaRow>
            <MapPin size={16} aria-hidden="true" />
            <span>
              Jl. Belitung No.65, Lateng, Kec. Banyuwangi, Kabupaten Banyuwangi, Jawa Timur 68413
            </span>
          </MetaRow>

          <MetaRow>
            <Clock size={16} aria-hidden="true" />
            <HoursTag>BUKA SETIAP HARI · 08.00 - 21.00 WIB</HoursTag>
          </MetaRow>
        </BrandZone>

        <div>
          <ZoneHeading>Navigasi</ZoneHeading>
          <NavList>
            <li>
              <FooterLink href="/">Beranda</FooterLink>
            </li>
            <li>
              <FooterLink href="/katalog">Katalog Menu</FooterLink>
            </li>
            <li>
              <FooterLink href="/review">Ulasan Pelanggan</FooterLink>
            </li>
            <li>
              <FooterLink href="/tentang">Tentang Dapur Kami</FooterLink>
            </li>
            <li>
              <ExternalFooterLink
                href="https://maps.app.goo.gl/Xu2qW1YonqnERZnVA"
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka Lokasi Google Maps
              </ExternalFooterLink>
            </li>
          </NavList>
        </div>

        <ActionZone>
          <ZoneHeading>Pesan Langsung</ZoneHeading>
          <MetaRow>
            <Phone size={16} aria-hidden="true" />
            <span>0878-0655-4701 (WhatsApp Aktif)</span>
          </MetaRow>
          <WhatsAppAction
            href="https://wa.me/6287806554701"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp size={18} aria-hidden="true" />
            Chat &amp; Pesan via WhatsApp
          </WhatsAppAction>
          <SocialRow>
            <SocialButton
              href="https://wa.me/6287806554701"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Almers Food"
            >
              <FaWhatsapp size={18} aria-hidden="true" />
            </SocialButton>
            <SocialButton
              href="https://www.instagram.com/almersfood"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Almers Food"
            >
              <FaInstagram size={18} aria-hidden="true" />
            </SocialButton>
          </SocialRow>
        </ActionZone>
      </FooterGrid>

      <BottomLine>
        <p>&copy; {new Date().getFullYear()} Almers Food Banyuwangi.</p>
        <MonoLocation>LATENG · BANYUWANGI · JAWA TIMUR</MonoLocation>
      </BottomLine>
    </FooterRoot>
  );
}
