import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Minus, Plus, Trash2, Truck, ShieldCheck } from 'lucide-react';
import {
  CartItem,
  PRODUCTS,
  COMPANY_INFO,
  Product,
  ProductVariant,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  formatVND,
} from '../data/products';

interface CheckoutSectionProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onAddQuickItem: (product: Product, variant: ProductVariant, quantity: number) => void;
  onClearCart: () => void;
}

interface ConfirmedOrder {
  orderCode: string;
  customerName: string;
  phone: string;
  address: string;
  note: string;
  paymentMethod: 'cod' | 'bank';
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
}

export const CheckoutSection: React.FC<CheckoutSectionProps> = ({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onAddQuickItem,
  onClearCart,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bank'>('cod');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee =
    items.length === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingFee;

  const validatePhone = (raw: string) => {
    const cleaned = raw.replace(/[\s.-]/g, '');
    return /^(0|\+84)[35789][0-9]{8}$/.test(cleaned);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (items.length === 0) {
      setErrorMsg('Vui lòng chọn ít nhất một sản phẩm HNCOOK trước khi gửi đơn hàng.');
      return;
    }

    if (customerName.trim().length < 2) {
      setErrorMsg('Vui lòng nhập đầy đủ họ tên người nhận hàng.');
      return;
    }

    if (!validatePhone(phone.trim())) {
      setErrorMsg('Số điện thoại chưa đúng định dạng Việt Nam (ví dụ: 0912 345 678).');
      return;
    }

    if (address.trim().length < 8) {
      setErrorMsg('Vui lòng nhập địa chỉ nhận hàng cụ thể (số nhà, đường, phường/xã, quận/huyện).');
      return;
    }

    const randomCode = `HN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    setConfirmedOrder({
      orderCode: randomCode,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      note: note.trim(),
      paymentMethod,
      items: [...items],
      subtotal,
      shippingFee,
      total,
    });

    onClearCart();
  };

  const [copied, setCopied] = useState(false);

  const buildOrderText = (order: ConfirmedOrder) => {
    const lines = [
      `ĐƠN HÀNG HNCOOK #${order.orderCode}`,
      `Người nhận: ${order.customerName}`,
      `SĐT: ${order.phone}`,
      `Địa chỉ: ${order.address}`,
      ...order.items.map(
        (i) => `- ${i.name} (${i.variantLabel}) x${i.quantity} = ${formatVND(i.price * i.quantity)}`,
      ),
      `Phí ship: ${order.shippingFee === 0 ? 'Miễn phí' : formatVND(order.shippingFee)}`,
      `Tổng: ${formatVND(order.total)}`,
      `Thanh toán: ${order.paymentMethod === 'cod' ? 'COD' : 'Chuyển khoản'}`,
    ];
    if (order.note) lines.push(`Ghi chú: ${order.note}`);
    return lines.join('\n');
  };

  const handleSendZalo = async (order: ConfirmedOrder) => {
    try {
      await navigator.clipboard.writeText(buildOrderText(order));
      setCopied(true);
    } catch {
      setCopied(false);
    }
    window.open(`https://zalo.me/${COMPANY_INFO.phoneRaw}`, '_blank', 'noopener');
  };

  const handleNewOrder = () => {
    setCopied(false);
    setConfirmedOrder(null);
    setCustomerName('');
    setPhone('');
    setAddress('');
    setNote('');
    setErrorMsg(null);
  };

  return (
    <section id="checkout" className="py-20 lg:py-24 bg-[#F4F2EE] border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#1B4D3E] mb-2">
            {COMPANY_INFO.name} · Hotline hỗ trợ: <span className="tabular-nums">{COMPANY_INFO.phone}</span>
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-zinc-900 text-balance">
            Đặt hàng trực tiếp từ kho HNCOOK
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
            Giao hàng từ kho {COMPANY_INFO.address}. Miễn phí vận chuyển cho đơn từ {formatVND(FREE_SHIPPING_THRESHOLD)}. Khách hàng được kiểm tra tem nhãn và dung tích trước khi thanh toán.
          </p>
        </div>

        {confirmedOrder ? (
          <div className="bg-white rounded-xl border border-zinc-200 p-6 sm:p-10 max-w-3xl">
            <div className="flex items-start gap-4 pb-6 border-b border-zinc-200">
              <div className="w-11 h-11 rounded-lg bg-[#1B4D3E]/10 text-[#1B4D3E] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#1B4D3E] tabular-nums">
                  Đơn hàng #{confirmedOrder.orderCode} · Bước cuối: gửi đơn cho HNCOOK
                </p>
                <h3 className="font-display text-2xl font-semibold text-zinc-900 mt-1">
                  Cảm ơn {confirmedOrder.customerName} đã tin dùng HNCOOK
                </h3>
                <p className="text-sm text-zinc-600 mt-1">
                  Vui lòng bấm <strong>Gửi đơn qua tin nhắn</strong> hoặc <strong>Gửi đơn qua Zalo</strong> bên dưới để HNCOOK nhận đơn. Bộ phận kho vận sẽ liên hệ qua số <strong className="tabular-nums">{confirmedOrder.phone}</strong> để xác nhận lịch giao.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 py-6 border-b border-zinc-200 text-sm">
              <div>
                <p className="text-xs text-zinc-500 mb-1">Thông tin nhận hàng</p>
                <p className="font-semibold text-zinc-900">{confirmedOrder.customerName}</p>
                <p className="text-zinc-600 tabular-nums mt-0.5">{confirmedOrder.phone}</p>
                <p className="text-zinc-600 mt-0.5">{confirmedOrder.address}</p>
                {confirmedOrder.note && (
                  <p className="text-zinc-500 text-xs mt-2">Ghi chú: {confirmedOrder.note}</p>
                )}
              </div>
              <div>
                <p className="text-xs text-zinc-500 mb-1">Phương thức thanh toán</p>
                <p className="font-semibold text-zinc-900">
                  {confirmedOrder.paymentMethod === 'cod'
                    ? 'Thanh toán khi nhận hàng (COD)'
                    : 'Chuyển khoản ngân hàng (QR / STK)'}
                </p>
                <p className="text-zinc-600 mt-1">
                  Dự kiến giao: 1–2 ngày (nội thành) · 3–4 ngày (toàn quốc)
                </p>
              </div>
            </div>

            <div className="py-6 space-y-3">
              <p className="text-xs font-semibold text-zinc-500">Chi tiết đơn hàng</p>
              {confirmedOrder.items.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-zinc-700">
                    {item.name} ({item.variantLabel}) ×{' '}
                    <span className="tabular-nums font-medium">{item.quantity}</span>
                  </span>
                  <span className="font-semibold text-zinc-900 tabular-nums">
                    {formatVND(item.price * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="pt-3 border-t border-zinc-100 flex justify-between text-sm text-zinc-600">
                <span>Phí vận chuyển</span>
                <span className="tabular-nums">
                  {confirmedOrder.shippingFee === 0
                    ? 'Miễn phí'
                    : formatVND(confirmedOrder.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-zinc-900">
                <span>Tổng thanh toán</span>
                <span className="tabular-nums text-[#1B4D3E]">{formatVND(confirmedOrder.total)}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <a
                href={`sms:${COMPANY_INFO.phoneRaw}?&body=${encodeURIComponent(buildOrderText(confirmedOrder))}`}
                className="px-6 py-3 bg-[#1B4D3E] hover:bg-[#143A2F] text-white text-sm font-semibold rounded-lg transition-colors text-center"
              >
                Gửi đơn qua tin nhắn
              </a>
              <button
                type="button"
                onClick={() => handleSendZalo(confirmedOrder)}
                className="px-6 py-3 bg-[#0068FF] hover:bg-[#0057D6] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Gửi đơn qua Zalo
              </button>
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="px-6 py-3 border border-zinc-300 text-zinc-800 text-sm font-semibold rounded-lg text-center hover:border-[#1B4D3E]"
              >
                Gọi {COMPANY_INFO.phone}
              </a>
              <button
                type="button"
                onClick={handleNewOrder}
                className="px-6 py-3 text-zinc-600 hover:text-zinc-900 text-sm font-semibold rounded-lg cursor-pointer"
              >
                Đặt thêm đơn hàng khác
              </button>
            </div>
            {copied && (
              <p className="mt-3 text-xs text-[#1B4D3E]">
                Đã sao chép nội dung đơn. Trong Zalo, nhấn giữ ô chat và chọn Dán để gửi cho HNCOOK.
              </p>
            )}
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Order Summary / Quick Pick */}
            <div className="lg:col-span-5 bg-white rounded-xl border border-zinc-200 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                <h3 className="font-display text-xl font-semibold text-zinc-900">
                  Tóm tắt đơn hàng
                </h3>
                <span className="text-xs text-zinc-500 tabular-nums">
                  {items.reduce((acc, i) => acc + i.quantity, 0)} sản phẩm
                </span>
              </div>

              {items.length === 0 ? (
                <div className="space-y-4">
                  <p className="text-sm text-zinc-600">
                    Bạn chưa chọn sản phẩm nào vào giỏ. Chọn nhanh combo phổ biến bên dưới hoặc chọn từ danh mục phía trên:
                  </p>
                  <div className="space-y-2.5">
                    {PRODUCTS.slice(0, 3).map((prod) => {
                      const defaultVar =
                        prod.id === 'hncook-giat-xa-5l' || prod.id === 'hncook-rua-chen'
                          ? prod.variants[2]
                          : prod.variants[0];
                      return (
                        <div
                          key={prod.id}
                          className="flex items-center justify-between gap-3 p-3 rounded-lg border border-zinc-200 bg-[#F9F8F6]"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-zinc-900 truncate">
                              {prod.name}
                            </p>
                            <p className="text-xs text-zinc-500 tabular-nums">
                              {defaultVar.label} · {formatVND(defaultVar.price)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onAddQuickItem(prod, defaultVar, 1)}
                            className="px-3 py-1.5 text-xs font-semibold text-[#1B4D3E] bg-white border border-[#1B4D3E]/30 hover:bg-[#1B4D3E] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            + Chọn
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-zinc-100">
                  {items.map((item) => (
                    <div key={`${item.productId}-${item.variantId}`} className="py-3.5 flex items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-zinc-900 truncate">{item.name}</p>
                        <p className="text-xs text-zinc-500 mt-0.5">
                          {item.variantLabel} · {formatVND(item.price)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="flex items-center border border-zinc-200 rounded-md h-8">
                          <button
                            type="button"
                            aria-label="Giảm số lượng"
                            onClick={() => onUpdateQuantity(item.productId, item.variantId, -1)}
                            className="w-7 h-full flex items-center justify-center text-zinc-600 hover:text-zinc-950 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Tăng số lượng"
                            onClick={() => onUpdateQuantity(item.productId, item.variantId, 1)}
                            className="w-7 h-full flex items-center justify-center text-zinc-600 hover:text-zinc-950 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          aria-label={`Xóa ${item.name}`}
                          onClick={() => onRemoveItem(item.productId, item.variantId)}
                          className="p-1.5 text-zinc-400 hover:text-red-600 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-4 border-t border-zinc-200 space-y-2 text-sm">
                <div className="flex justify-between text-zinc-600">
                  <span>Tạm tính</span>
                  <span className="tabular-nums font-medium text-zinc-900">{formatVND(subtotal)}</span>
                </div>
                <div className="flex justify-between text-zinc-600">
                  <span>Phí giao hàng</span>
                  <span className="tabular-nums font-medium text-zinc-900">
                    {items.length === 0
                      ? '0₫'
                      : shippingFee === 0
                      ? 'Miễn phí'
                      : formatVND(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-zinc-100 text-base font-semibold text-zinc-900">
                  <span>Tổng cộng</span>
                  <span className="tabular-nums text-[#1B4D3E]">{formatVND(total)}</span>
                </div>
              </div>

              <div className="pt-2 space-y-2 text-xs text-zinc-500">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#1B4D3E] shrink-0" />
                  <span>Miễn phí vận chuyển cho đơn từ {formatVND(FREE_SHIPPING_THRESHOLD)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#1B4D3E] shrink-0" />
                  <span>Đổi trả trong 7 ngày nếu bao bì móp méo hoặc rò rỉ khi vận chuyển</span>
                </div>
              </div>
            </div>

            {/* Right: Customer Verification Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 bg-white rounded-xl border border-zinc-200 p-6 sm:p-8 space-y-5"
            >
              <h3 className="font-display text-xl font-semibold text-zinc-900 border-b border-zinc-100 pb-4">
                Thông tin giao hàng
              </h3>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="checkout-name" className="block text-xs font-semibold text-zinc-700 mb-1.5">
                    Họ và tên người nhận
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    placeholder="Ví dụ: Nguyễn Minh Thu"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg border border-zinc-200 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-[#1B4D3E]/15 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-phone" className="block text-xs font-semibold text-zinc-700 mb-1.5">
                    Số điện thoại liên hệ
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    placeholder="Ví dụ: 0912 345 678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg border border-zinc-200 text-sm text-zinc-900 placeholder:text-zinc-400 tabular-nums focus:outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-[#1B4D3E]/15 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Địa chỉ nhận hàng
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành phố"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-zinc-200 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-[#1B4D3E]/15 transition-colors"
                />
              </div>

              <div>
                <p className="block text-xs font-semibold text-zinc-700 mb-2">
                  Phương thức thanh toán
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`px-4 py-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-[#1B4D3E] bg-[#1B4D3E]/5 text-zinc-900'
                        : 'border-zinc-200 text-zinc-600 hover:border-zinc-300'
                    }`}
                  >
                    <span className="block text-sm font-semibold">Thanh toán khi nhận hàng (COD)</span>
                    <span className="block text-xs text-zinc-500 mt-0.5">Kiểm tra hàng rồi trả tiền mặt</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bank')}
                    className={`px-4 py-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'bank'
                        ? 'border-[#1B4D3E] bg-[#1B4D3E]/5 text-zinc-900'
                        : 'border-zinc-200 text-zinc-600 hover:border-zinc-300'
                    }`}
                  >
                    <span className="block text-sm font-semibold">Chuyển khoản trước</span>
                    <span className="block text-xs text-zinc-500 mt-0.5">Nhân viên gửi mã QR khi xác nhận đơn</span>
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="checkout-note" className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Ghi chú giao hàng (không bắt buộc)
                </label>
                <textarea
                  id="checkout-note"
                  rows={2}
                  placeholder="Ví dụ: Giao giờ hành chính hoặc gọi trước khi đến..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-200 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-[#1B4D3E]/15 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 px-6 bg-[#1B4D3E] hover:bg-[#143A2F] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                {items.length > 0
                  ? `Xác nhận đặt hàng · ${formatVND(total)}`
                  : 'Xác nhận đặt hàng'}
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};
