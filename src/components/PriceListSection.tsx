import React, { useState } from 'react';
import { Plus, Phone } from 'lucide-react';
import {
  PRICE_LIST_ROWS,
  PRODUCTS,
  COMPANY_INFO,
  UNIFORM_GALLERY,
  Product,
  ProductCategory,
  ProductVariant,
  formatVND,
} from '../data/products';
import { ResilientImage } from './ResilientImage';

interface PriceListSectionProps {
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
}

const FILTER_OPTIONS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả (12 mã)' },
  { id: 'detergent', label: 'Nước giặt xả' },
  { id: 'dishwash', label: 'Nước rửa chén' },
  { id: 'floor', label: 'Nước lau sàn' },
];

export const PriceListSection: React.FC<PriceListSectionProps> = ({ onAddToCart }) => {
  const [viewMode, setViewMode] = useState<'retail' | 'wholesale'>('retail');
  const [categoryFilter, setCategoryFilter] = useState<ProductCategory>('all');

  const rows =
    categoryFilter === 'all'
      ? PRICE_LIST_ROWS
      : PRICE_LIST_ROWS.filter((r) => r.category === categoryFilter);

  const handleQuickAddRow = (productId: string, variantId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    const variant = product?.variants.find((v) => v.id === variantId);
    if (product && variant) {
      onAddToCart(product, variant, 1);
    }
  };

  return (
    <section id="pricelist" className="py-20 lg:py-24 bg-white border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#1B4D3E] mb-2">
              {COMPANY_INFO.name} · Bảng báo giá chính thức
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-zinc-900 text-balance">
              Bảng giá bán lẻ & chính sách đại lý HNCOOK
            </h2>
            <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed">
              Tất cả sản phẩm có hạn sử dụng 36 tháng, bổ sung Nano bạc kháng khuẩn. Khách mua sỉ theo thùng hoặc đăng ký Nhà phân phối liên hệ trực tiếp{' '}
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="font-semibold text-[#1B4D3E] hover:underline tabular-nums"
              >
                {COMPANY_INFO.phone}
              </a>
              .
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            {/* Retail vs Wholesale View Switch */}
            <div
              role="group"
              aria-label="Chế độ xem bảng giá"
              className="flex items-center gap-1 p-1 bg-[#F4F2EE] rounded-lg"
            >
              <button
                type="button"
                onClick={() => setViewMode('retail')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  viewMode === 'retail'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                Giá bán lẻ
              </button>
              <button
                type="button"
                onClick={() => setViewMode('wholesale')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  viewMode === 'wholesale'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                Giá Đại lý & NPP
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F2EE] rounded-lg">
            {FILTER_OPTIONS.map((opt) => {
              const isActive = categoryFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCategoryFilter(opt.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-white text-zinc-950 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-zinc-500">
            Địa chỉ kho: {COMPANY_INFO.address}
          </p>
        </div>

        {/* Clean Responsive Price Table */}
        <div className="overflow-x-auto rounded-xl border border-zinc-200">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="bg-[#F9F8F6] border-b border-zinc-200 text-xs font-semibold text-zinc-700">
                <th className="py-3.5 px-4 w-12 text-center">STT</th>
                <th className="py-3.5 px-4">Sản phẩm</th>
                <th className="py-3.5 px-4">Quy cách đóng gói</th>
                <th className="py-3.5 px-4 text-right">Giá niêm yết</th>
                <th className="py-3.5 px-4 text-right text-[#1B4D3E]">Giá bán lẻ ưu đãi</th>
                {viewMode === 'wholesale' ? (
                  <>
                    <th className="py-3.5 px-4 text-right">Giá đại lý / thùng</th>
                    <th className="py-3.5 px-4 text-right">Giá NPP / chai-can</th>
                    <th className="py-3.5 px-4 text-right">Giá NPP / thùng</th>
                  </>
                ) : (
                  <th className="py-3.5 px-4 text-right w-40">Đặt mua</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200/80 text-sm">
              {rows.map((row) => (
                <tr key={row.stt} className="hover:bg-[#F9F8F6]/70 transition-colors">
                  <td className="py-3.5 px-4 text-center text-xs text-zinc-500 tabular-nums">
                    {row.stt}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-md bg-white border border-zinc-200 p-1 shrink-0 flex items-center justify-center">
                        <ResilientImage
                          src={row.image}
                          alt={row.name}
                          fallbackTitle={row.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-zinc-900 leading-snug">{row.name}</p>
                        <p className="text-xs text-zinc-500 mt-0.5">
                          Dung tích {row.volume} · HSD {row.shelfLife}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-zinc-600">{row.packaging}</td>
                  <td className="py-3.5 px-4 text-right text-xs text-zinc-400 line-through tabular-nums">
                    {formatVND(row.retailListPrice)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-semibold text-[#1B4D3E] tabular-nums">
                    {formatVND(row.recommendedRetailPrice)}
                  </td>

                  {viewMode === 'wholesale' ? (
                    <>
                      <td className="py-3.5 px-4 text-right font-medium text-zinc-900 tabular-nums">
                        {formatVND(row.agentCasePrice)}
                      </td>
                      <td className="py-3.5 px-4 text-right text-zinc-700 tabular-nums">
                        {formatVND(row.nppUnitPrice)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-medium text-zinc-900 tabular-nums">
                        {row.nppCasePrice !== null ? formatVND(row.nppCasePrice) : 'Theo can 10L'}
                      </td>
                    </>
                  ) : (
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleQuickAddRow(row.productId, row.variantId)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1B4D3E] hover:bg-[#143A2F] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 shrink-0" />
                        <span>Thêm vào giỏ</span>
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {viewMode === 'wholesale' && (
          <div className="mt-6 p-6 rounded-xl bg-[#F9F8F6] border border-zinc-200 space-y-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-zinc-900">
                  Đăng ký làm Đại lý hoặc Nhà phân phối HNCOOK khu vực
                </p>
                <p className="text-xs text-zinc-600 mt-1">
                  Hỗ trợ bảng giá chiết khấu theo thùng, hàng có sẵn tại kho {COMPANY_INFO.address} và tặng áo khoác thương hiệu HNCOOK khi đạt đủ số lượng nhập hàng.
                </p>
              </div>
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1B4D3E] hover:bg-[#143A2F] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span className="tabular-nums">Liên hệ sỉ: {COMPANY_INFO.phone}</span>
              </a>
            </div>

            <div className="pt-5 border-t border-zinc-200/80">
              <p className="text-xs font-semibold text-zinc-700 mb-3">
                Quà tặng Đại lý &amp; NPP đạt đủ số lượng: Áo khoác thương hiệu HNCOOK (4 màu)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {UNIFORM_GALLERY.map((uni) => (
                  <div
                    key={uni.id}
                    className="bg-white rounded-lg border border-zinc-200/80 p-3 flex flex-col items-center"
                  >
                    <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
                      <ResilientImage
                        src={uni.image}
                        alt={`Áo khoác đồng phục HNCOOK màu ${uni.label}`}
                        fallbackTitle={uni.label}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="mt-2 text-xs font-medium text-zinc-600">{uni.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
