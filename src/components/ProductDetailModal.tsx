import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, Check, ShoppingBag } from 'lucide-react';
import { Product, ProductVariant, formatVND } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [viewMode, setViewMode] = useState<'bottle' | 'label'>('bottle');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      const defaultVar = product.variants[0];
      setSelectedVariantId(defaultVar.id);
      setViewMode('bottle');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (product) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const displayedImage = viewMode === 'label' ? product.backLabelImage : selectedVariant.image;

  const handleAdd = () => {
    onAddToCart(product, selectedVariant, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-zinc-200 shadow-2xl grid md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng chi tiết sản phẩm"
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-lg bg-white/95 text-zinc-700 hover:text-zinc-950 border border-zinc-200 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Product Image + Label Toggle + Dosage */}
        <div className="bg-[#F4F2EE] p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="aspect-square w-full overflow-hidden rounded-lg bg-white border border-zinc-200/70 p-4 flex items-center justify-center">
              <ResilientImage
                src={displayedImage}
                alt={
                  viewMode === 'label'
                    ? `Tem nhãn hướng dẫn sử dụng ${product.name}`
                    : `${product.name} - ${selectedVariant.label}`
                }
                fallbackTitle={product.name}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-white rounded-lg border border-zinc-200">
              <button
                type="button"
                onClick={() => setViewMode('bottle')}
                className={`flex-1 py-1.5 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  viewMode === 'bottle'
                    ? 'bg-[#1B4D3E] text-white'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                Ảnh sản phẩm ({selectedVariant.volume})
              </button>
              <button
                type="button"
                onClick={() => setViewMode('label')}
                className={`flex-1 py-1.5 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  viewMode === 'label'
                    ? 'bg-[#1B4D3E] text-white'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                Tem thành phần & HDSD
              </button>
            </div>
          </div>

          <div className="space-y-3 border-t border-zinc-200/80 pt-4 text-xs text-zinc-600">
            <div>
              <p className="font-semibold text-zinc-900 mb-0.5">Thành phần chính in trên nhãn</p>
              <p className="leading-relaxed">{product.ingredients}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <p className="font-semibold text-zinc-900 mb-0.5">{product.dosagePrimaryLabel}</p>
                <p className="leading-relaxed">{product.dosagePrimary}</p>
              </div>
              <div>
                <p className="font-semibold text-zinc-900 mb-0.5">{product.dosageSecondaryLabel}</p>
                <p className="leading-relaxed">{product.dosageSecondary}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
                <span>{product.sku}</span>
                <span aria-hidden="true">·</span>
                <span>{product.categoryLabel}</span>
                {product.tag && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#1B4D3E] font-medium">{product.tag}</span>
                  </>
                )}
              </div>
              <h2
                id="pdp-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-zinc-900 leading-snug"
              >
                {product.name}
              </h2>
              <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{product.shortDesc}</p>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-semibold text-zinc-900 tabular-nums">
                {formatVND(selectedVariant.price)}
              </span>
              {selectedVariant.compareAtPrice && (
                <span className="text-sm text-zinc-400 line-through tabular-nums">
                  {formatVND(selectedVariant.compareAtPrice)}
                </span>
              )}
              <span className="text-xs text-zinc-500 tabular-nums">
                · {selectedVariant.washesLabel}
              </span>
            </div>

            {/* Variant Selector */}
            <div>
              <p className="text-xs font-semibold text-zinc-800 mb-2.5">
                Chọn dung tích / quy cách
              </p>
              <div className="grid grid-cols-1 gap-2">
                {product.variants.map((variant) => {
                  const isActive = variant.id === selectedVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => {
                        setSelectedVariantId(variant.id);
                        setViewMode('bottle');
                      }}
                      className={`flex items-center justify-between px-4 py-3 rounded-lg border text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#1B4D3E] bg-[#1B4D3E]/5 text-zinc-950'
                          : 'border-zinc-200 hover:border-zinc-300 text-zinc-700'
                      }`}
                    >
                      <div>
                        <span className="text-sm font-semibold block">{variant.label}</span>
                        <span className="text-xs text-zinc-500 tabular-nums">
                          {variant.volume} · {variant.washesLabel}
                        </span>
                      </div>
                      <span className="text-sm font-semibold tabular-nums text-zinc-900">
                        {formatVND(variant.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Highlights */}
            <ul className="space-y-2 pt-2 border-t border-zinc-100">
              {product.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs text-zinc-600 leading-relaxed"
                >
                  <Check className="w-4 h-4 text-[#1B4D3E] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quantity + Add to Cart CTA */}
          <div className="pt-4 border-t border-zinc-200 flex items-center gap-3">
            <div className="flex items-center border border-zinc-200 rounded-lg h-11">
              <button
                type="button"
                aria-label="Giảm số lượng"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-full flex items-center justify-center text-zinc-600 hover:text-zinc-950 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-9 text-center text-sm font-semibold tabular-nums">{quantity}</span>
              <button
                type="button"
                aria-label="Tăng số lượng"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-full flex items-center justify-center text-zinc-600 hover:text-zinc-950 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 h-11 px-5 bg-[#1B4D3E] hover:bg-[#143A2F] text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>Thêm vào giỏ · {formatVND(selectedVariant.price * quantity)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
