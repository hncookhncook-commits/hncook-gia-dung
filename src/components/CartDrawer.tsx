import React, { useEffect } from 'react';
import { X, Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import {
  CartItem,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  formatVND,
} from '../data/products';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingFee = items.length === 0 ? 0 : isFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingFee;
  const progressPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng HNCOOK"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col border-l border-zinc-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-zinc-900">Giỏ hàng của bạn</h2>
            <p className="text-xs text-zinc-500 tabular-nums mt-0.5">
              {items.reduce((acc, i) => acc + i.quantity, 0)} sản phẩm đã chọn
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng giỏ hàng"
            className="w-10 h-10 flex items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {items.length > 0 && (
          <div className="px-6 py-3.5 bg-[#F9F8F6] border-b border-zinc-200">
            <p className="text-xs text-zinc-700 mb-2 tabular-nums">
              {isFreeShipping ? (
                <span className="font-semibold text-[#1B4D3E]">
                  Đơn hàng của bạn đã đủ điều kiện miễn phí vận chuyển toàn quốc.
                </span>
              ) : (
                <span>
                  Mua thêm <strong className="text-zinc-900">{formatVND(remainingForFreeShipping)}</strong> để được miễn phí vận chuyển.
                </span>
              )}
            </p>
            <div className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1B4D3E] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Items List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-zinc-100">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-xl bg-[#F4F2EE] flex items-center justify-center text-zinc-500 mb-4">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <p className="font-display text-lg font-semibold text-zinc-900 mb-1">
                Giỏ hàng đang trống
              </p>
              <p className="text-sm text-zinc-500 max-w-xs mb-6">
                Hãy chọn dòng nước giặt hoặc nước xả HNCOOK phù hợp với nhu cầu gia đình bạn.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 bg-[#1B4D3E] hover:bg-[#143A2F] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Xem sản phẩm
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.productId}-${item.variantId}`} className="py-4 flex gap-4">
                <div className="w-20 h-20 rounded-lg bg-white border border-zinc-200 p-1.5 overflow-hidden shrink-0 flex items-center justify-center">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-zinc-900 leading-snug line-clamp-2">
                        {item.name}
                      </h3>
                      <p className="text-xs text-zinc-500 mt-0.5">{item.variantLabel}</p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Xóa ${item.name}`}
                      onClick={() => onRemoveItem(item.productId, item.variantId)}
                      className="text-zinc-400 hover:text-red-600 p-1 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-zinc-200 rounded-md h-8">
                      <button
                        type="button"
                        aria-label="Giảm số lượng"
                        onClick={() => onUpdateQuantity(item.productId, item.variantId, -1)}
                        className="w-7 h-full flex items-center justify-center text-zinc-600 hover:text-zinc-950 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Tăng số lượng"
                        onClick={() => onUpdateQuantity(item.productId, item.variantId, 1)}
                        className="w-7 h-full flex items-center justify-center text-zinc-600 hover:text-zinc-950 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-semibold text-zinc-900 tabular-nums">
                      {formatVND(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-zinc-200 bg-[#F9F8F6] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-zinc-600">
                <span>Tạm tính</span>
                <span className="tabular-nums font-medium text-zinc-900">{formatVND(subtotal)}</span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>Phí vận chuyển</span>
                <span className="tabular-nums font-medium text-zinc-900">
                  {shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-zinc-200 text-base font-semibold text-zinc-900">
                <span>Tổng thanh toán</span>
                <span className="tabular-nums">{formatVND(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full py-3.5 px-5 bg-[#1B4D3E] hover:bg-[#143A2F] text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Tiến hành đặt hàng (COD)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
