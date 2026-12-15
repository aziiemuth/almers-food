'use client';

import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, ChevronDown } from 'lucide-react';
import { formatRupiah } from '@/lib/formatRupiah';
import { generateSingleOrderMessage, openWhatsApp } from '@/lib/whatsapp';
import { toast } from 'sonner';

const Overlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: ${({ theme }) => theme.colors.overlay};
  z-index: ${({ theme }) => theme.zIndex.overlay};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;

  @media (max-width: 540px) {
    align-items: flex-end;
    padding: 0;
  }
`;

const ModalCard = styled(motion.div)`
  position: relative;
  z-index: ${({ theme }) => theme.zIndex.modal};
  width: 100%;
  max-width: 500px;
  max-height: 90dvh;
  overflow-y: auto;
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 32px;
  box-shadow: ${({ theme }) => theme.colors.shadowLift};

  @media (max-width: 540px) {
    padding: 24px 18px calc(24px + env(safe-area-inset-bottom));
    border-radius: 12px 12px 0 0;
    max-height: 88dvh;
  }
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.surfaceHover};
  }
`;

const ModalEyebrow = styled.span`
  display: block;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 6px;
  padding-right: 48px;
`;

const ModalTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.75rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.15;
  padding-right: 48px;
  margin-bottom: 4px;
`;

const ModalSubtitle = styled.p`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 22px;
`;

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
  transition: border-color 0.2s ease;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 10px 14px;
  min-height: 76px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid
    ${({ theme, $hasError }) => ($hasError ? theme.colors.danger : theme.colors.inputBorder)};
  background: ${({ theme }) => theme.colors.inputBg};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.92rem;
  resize: vertical;
  transition: border-color 0.2s ease;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const SelectWrapper = styled.div`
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
  font-size: 0.9rem;
  appearance: none;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const ErrorText = styled.p`
  margin-top: 6px;
  font-size: 0.78rem;
  color: ${({ theme }) => theme.colors.dangerText};
`;

const QtyRow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
`;

const QtyButton = styled.button`
  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.surfaceHover};
  }
`;

const QtyValue = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 1.05rem;
  font-weight: 600;
  min-width: 36px;
  text-align: center;
  color: ${({ theme }) => theme.colors.text};
`;

const TotalBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 20px 0;
  padding: 14px 16px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

const TotalLabel = styled.span`
  font-size: 0.88rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const TotalAmount = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 1.15rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.primary};
`;

const SubmitButton = styled.button`
  width: 100%;
  min-height: 48px;
  padding: 12px 18px;
  border: none;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.textOnAccent};
  font-size: 0.95rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: background-color 0.2s ease, transform 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
    transform: translateY(-1px);
  }
`;

export default function OrderModal({ product, onClose }) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [method, setMethod] = useState('Ambil di tempat');
  const [note, setNote] = useState('');
  const [qty, setQty] = useState(1);
  const [variant, setVariant] = useState(product?.variants?.[0] || '');
  const [errors, setErrors] = useState({});
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (!product) return undefined;
    nameInputRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const total = product.price * qty;

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'Nama pemesan wajib diisi.';
    if (!address.trim()) nextErrors.address = 'Alamat lengkap wajib diisi.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const message = generateSingleOrderMessage({
      name: name.trim(),
      address: address.trim(),
      note: note.trim(),
      method,
      productName: product.name,
      contents: product.contents,
      variant,
      qty,
      price: product.price,
    });

    toast.success('Membuka WhatsApp dengan detail pesanan Anda.');
    openWhatsApp(message);
    onClose();
  };

  return (
    <Overlay
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <ModalCard
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-modal-title"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 16 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        onClick={(e) => e.stopPropagation()}
      >
        <CloseBtn type="button" onClick={onClose} aria-label="Tutup formulir pesanan">
          <X size={18} aria-hidden="true" />
        </CloseBtn>

        <ModalEyebrow>PESAN CEPAT VIA WHATSAPP</ModalEyebrow>
        <ModalTitle id="order-modal-title">{product.name}</ModalTitle>
        <ModalSubtitle>
          {product.contents} / {formatRupiah(product.price)}
        </ModalSubtitle>

        <form onSubmit={handleSubmit} noValidate>
          <FormGroup>
            <FieldLabel htmlFor="modal-order-name">Nama Pemesan *</FieldLabel>
            <Input
              ref={nameInputRef}
              id="modal-order-name"
              type="text"
              placeholder="Contoh: Rina Wijaya"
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
            <FieldLabel htmlFor="modal-order-address">Alamat Lengkap *</FieldLabel>
            <TextArea
              id="modal-order-address"
              placeholder="Jalan, nomor rumah, kelurahan, dan kota"
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
              }}
              $hasError={Boolean(errors.address)}
              aria-invalid={Boolean(errors.address)}
            />
            {errors.address && <ErrorText>{errors.address}</ErrorText>}
          </FormGroup>

          <FormGroup>
            <FieldLabel htmlFor="modal-order-method">Metode Pengiriman</FieldLabel>
            <SelectWrapper>
              <Select
                id="modal-order-method"
                value={method}
                onChange={(e) => setMethod(e.target.value)}
              >
                <option value="Ambil di tempat">Ambil di tempat (Lateng, Banyuwangi)</option>
                <option value="Delivery (Banyuwangi Kota - Gratis)">
                  Delivery Banyuwangi Kota (Gratis ongkir)
                </option>
                <option value="Kirim Luar Kota (diskusi via WA)">
                  Kirim Luar Kota (diskusi ongkir via WA)
                </option>
              </Select>
              <ChevronDown size={16} aria-hidden="true" />
            </SelectWrapper>
          </FormGroup>

          {product.variants && product.variants.length > 0 && (
            <FormGroup>
              <FieldLabel htmlFor="modal-order-variant">Varian</FieldLabel>
              <SelectWrapper>
                <Select
                  id="modal-order-variant"
                  value={variant}
                  onChange={(e) => setVariant(e.target.value)}
                >
                  {product.variants.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </Select>
                <ChevronDown size={16} aria-hidden="true" />
              </SelectWrapper>
            </FormGroup>
          )}

          <FormGroup>
            <FieldLabel as="span" id="modal-qty-label" style={{ marginBottom: 8 }}>
              Jumlah Kemasan
            </FieldLabel>
            <QtyRow role="group" aria-labelledby="modal-qty-label">
              <QtyButton
                type="button"
                onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                aria-label="Kurangi jumlah pesanan"
              >
                <Minus size={16} aria-hidden="true" />
              </QtyButton>
              <QtyValue>{qty}</QtyValue>
              <QtyButton
                type="button"
                onClick={() => setQty((prev) => prev + 1)}
                aria-label="Tambah jumlah pesanan"
              >
                <Plus size={16} aria-hidden="true" />
              </QtyButton>
            </QtyRow>
          </FormGroup>

          <FormGroup>
            <FieldLabel htmlFor="modal-order-note">Catatan Tambahan (opsional)</FieldLabel>
            <TextArea
              id="modal-order-note"
              placeholder="Contoh: diambil jam 4 sore"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </FormGroup>

          <TotalBar>
            <TotalLabel>Total Estimasi</TotalLabel>
            <TotalAmount>{formatRupiah(total)}</TotalAmount>
          </TotalBar>

          <SubmitButton type="submit">
            <ShoppingBag size={18} aria-hidden="true" />
            Kirim Pesanan via WhatsApp
          </SubmitButton>
        </form>
      </ModalCard>
    </Overlay>
  );
}
