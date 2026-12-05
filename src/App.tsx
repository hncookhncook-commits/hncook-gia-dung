/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { ShoppingBag, ArrowRight, Check, Plus, Play, Pause } from 'lucide-react';
import {
  PRODUCTS,
  TESTIMONIALS,
  ASSETS,
  COMPANY_INFO,
  WAREHOUSE_GALLERY,
  UNIFORM_GALLERY,
  Product,
  ProductCategory,
  ProductVariant,
  CartItem,
  formatVND,
} from './data/products';
import { ResilientImage } from './components/ResilientImage';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutSection } from './components/CheckoutSection';
import { PriceListSection } from './components/PriceListSection';

const CATEGORY_FILTERS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả sản phẩm' },
  { id: 'detergent', label: 'Nước giặt xả' },
  { id: 'dishwash', label: 'Nước rửa chén' },
  { id: 'floor', label: 'Nước lau sàn' },
];

const LABEL_INSPECTOR_TABS: {
  id: 'giatxa' | 'ruachen' | 'lausan';
  label: string;
  image: string;
  alt: string;
  title: string;
  summary: string;
}[] = [
  {
    id: 'giatxa',
    label: 'Nước Giặt Xả',
    image: ASSETS.giatXaBack,
    alt: 'Tem thông tin thành phần và hướng dẫn sử dụng Nước Giặt Xả HNCOOK',
    title: 'Đậm đặc gấp 3 lần · 96% nguồn gốc tự nhiên',
    summary:
      'Giặt máy 30–60ml cho 7kg quần áo; giặt tay 15–30ml cho 5–10 bộ. Giữ quần áo trắng sáng, duy trì màu sắc và bảo vệ da tay.',
  },
  {
    id: 'ruachen',
    label: 'Nước Rửa Chén',
    image: ASSETS.ruaChenBack,
    alt: 'Tem thông tin thành phần và hướng dẫn sử dụng Nước Rửa Chén HNCOOK Hương Chanh',
    title: 'Tinh chất chanh tự nhiên · Dưỡng da tay, sát khuẩn',
    summary:
      'Loại bỏ dầu mỡ xoong nồi chỉ trong một lần rửa. Hòa 5–10ml với 70ml nước cho khoảng 50 bộ chén bát, đũa.',
  },
  {
    id: 'lausan',
    label: 'Nước Lau Sàn',
    image: ASSETS.lauSanBack,
    alt: 'Tem thông tin thành phần và hướng dẫn sử dụng Nước Lau Sàn HNCOOK Hương Hoa Ly',
    title: 'Công thức diệt khuẩn 99% · Công nghệ bọt treo không trơn',
    summary:
      'pH trung tính, xua đuổi côn trùng, an toàn cho da nhạy cảm. Pha 50ml vào 1/2 xô nước 5 lít và không cần lau lại bằng nước.',
  },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [activeLabelTab, setActiveLabelTab] = useState<'giatxa' | 'ruachen' | 'lausan'>('giatxa');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const factoryVideoRef = useRef<HTMLVideoElement>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      productId: PRODUCTS[0].id,
      variantId: PRODUCTS[0].variants[2].id,
      name: PRODUCTS[0].name,
      variantLabel: PRODUCTS[0].variants[2].label,
      price: PRODUCTS[0].variants[2].price,
      image: PRODUCTS[0].variants[2].image,
      imageAlt: PRODUCTS[0].imageAlt,
      quantity: 1,
    },
  ]);
  const [recentAddedName, setRecentAddedName] = useState<string | null>(null);

  const filteredProducts =
    selectedCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const currentLabelInfo =
    LABEL_INSPECTOR_TABS.find((t) => t.id === activeLabelTab) ?? LABEL_INSPECTOR_TABS[0];

  const handleAddToCart = (product: Product, variant: ProductVariant, quantity: number) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.variantId === variant.id,
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId: variant.id,
          name: product.name,
          variantLabel: variant.label,
          price: variant.price,
          image: variant.image,
          imageAlt: product.imageAlt,
          quantity,
        },
      ];
    });

    setRecentAddedName(`${product.name} (${variant.label})`);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, variantId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.variantId === variantId) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId)),
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    const checkoutEl = document.getElementById('checkout');
    if (checkoutEl) {
      checkoutEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleFactoryVideo = () => {
    const videoEl = factoryVideoRef.current;
    if (!videoEl) return;
    if (videoEl.paused) {
      void videoEl.play();
    } else {
      videoEl.pause();
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F9F8F6] text-zinc-900">
      {/* Top Bar Contract: 3 zones (Brand mark — 4 single-line links — 1 primary Cart action) */}
      <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-md border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto h-full px-6 lg:px-10 flex items-center justify-between gap-8">
          <a
            href="#top"
            aria-label="HNCOOK Trang chủ"
            className="flex items-center shrink-0 whitespace-nowrap"
          >
            <img
              src={ASSETS.logo}
              alt="HNCOOK"
              referrerPolicy="no-referrer"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </a>

          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
          >
            <a
              href="#products"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Sản phẩm
            </a>
            <a
              href="#pricelist"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Bảng giá
            </a>
            <a
              href="#dealers"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Đại lý &amp; Quà tặng
            </a>
            <a
              href="#checkout"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Đặt hàng
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#1B4D3E] hover:bg-[#143A2F] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>Giỏ hàng</span>
            <span className="tabular-nums">({totalCartCount})</span>
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* Section 1: Welcoming Brand Flagship Hero */}
        <section className="py-10 sm:py-14 lg:py-16 bg-gradient-to-b from-white via-[#F9F8F6] to-[#F9F8F6] border-b border-zinc-200/80">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left: Editorial Brand Message & Primary CTA */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-semibold text-[#1B4D3E] tracking-wide mb-4">
                  {COMPANY_INFO.name} · Chăm sóc tổ ấm Việt
                </p>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-zinc-900 leading-[1.12] tracking-tight text-balance">
                  Nước giặt xả HNCOOK sạch sâu dịu nhẹ, ngát hương hoa mỗi ngày
                </h1>

                <p className="mt-5 text-base text-zinc-600 leading-relaxed max-w-xl">
                  Với 96% thành phần nguồn gốc tự nhiên và công thức đậm đặc gấp 3 lần bổ sung Nano bạc kháng khuẩn, HNCOOK giữ quần áo trắng sáng mềm mại và bảo vệ làn da cả gia đình — cùng bộ nước rửa chén hương chanh và nước lau sàn hương hoa ly chính hãng.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href="#products"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1B4D3E] hover:bg-[#143A2F] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Khám phá sản phẩm</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>
                  <a
                    href="#pricelist"
                    className="text-sm font-semibold text-zinc-700 hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
                  >
                    Bảng giá &amp; Quà tặng đại lý
                  </a>
                </div>

                <div className="mt-8 pt-6 border-t border-zinc-200/80 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-zinc-600">
                  <span>Giao hàng toàn quốc</span>
                  <span aria-hidden="true">·</span>
                  <span>Kiểm tra hàng trước khi thanh toán (COD)</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="font-semibold text-[#1B4D3E] hover:underline tabular-nums"
                  >
                    Hotline {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Right: Single Prominent Featured Hero Image */}
              <div className="lg:col-span-6">
                <button
                  type="button"
                  onClick={() => setActiveProduct(PRODUCTS[1])}
                  aria-label="Xem chi tiết Nước Giặt Xả HNCOOK Can 10 Lít"
                  className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px] lg:min-h-[440px] rounded-2xl overflow-hidden shadow-sm group cursor-pointer block text-left"
                >
                  <ResilientImage
                    src={ASSETS.heroFeatured}
                    alt="Kho hàng Nước Giặt Xả HNCOOK chính hãng can 10 Lít trắng và tím sẵn sàng xuất kho"
                    fallbackTitle="Nước Giặt Xả HNCOOK chính hãng"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-white/90">
                        Hàng chính hãng xuất kho · Can 2L · 3.8L · 5L · 10L
                      </p>
                      <p className="font-display text-xl sm:text-2xl font-semibold text-white mt-1">
                        Nước Giặt Xả HNCOOK Ngát Hương Hoa
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white text-zinc-900 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0">
                      <span>Xem Can 10L</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* 4-Column Brand Commitments below Hero Split */}
            <div className="mt-12 pt-8 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              <div>
                <p className="font-display text-2xl font-semibold text-zinc-900 tabular-nums">96%</p>
                <p className="text-xs text-zinc-600 mt-1">
                  Thành phần có nguồn gốc tự nhiên, dịu nhẹ cho da tay và đồ trẻ nhỏ
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-zinc-900 tabular-nums">3× Đậm đặc</p>
                <p className="text-xs text-zinc-600 mt-1">
                  Nano bạc kháng khuẩn, sạch sâu vết bẩn cho cả giặt máy và giặt tay
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-zinc-900 tabular-nums">
                  {formatVND(380000)}
                </p>
                <p className="text-xs text-zinc-600 mt-1">
                  Miễn phí vận chuyển toàn quốc cho đơn hàng gia đình từ ngưỡng này
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-zinc-900 tabular-nums">36 tháng</p>
                <p className="text-xs text-zinc-600 mt-1">
                  Hạn sử dụng dài · Kiểm tra tem nhãn mã QR nguyên vẹn khi nhận COD
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Featured Product Collection */}
        <section id="products" className="py-20 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-xl">
                <p className="text-xs font-medium text-[#1B4D3E] mb-2">
                  Danh mục chính hãng HNCOOK · Đầy đủ dung tích 1L – 10L
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-zinc-900 text-balance">
                  Nước giặt xả & chăm sóc nhà cửa HNCOOK
                </h2>
              </div>

              {/* Functional Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Lọc theo dòng sản phẩm"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F2EE] rounded-lg self-start md:self-auto"
              >
                {CATEGORY_FILTERS.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-white text-zinc-950 shadow-xs'
                          : 'text-zinc-600 hover:text-zinc-950'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {recentAddedName && (
              <div className="mb-8 px-4 py-3 rounded-lg bg-[#E8EFEA] text-[#1B4D3E] text-sm flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>
                    Đã thêm <strong>{recentAddedName}</strong> vào giỏ hàng.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  className="text-xs font-semibold underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Mở giỏ hàng
                </button>
              </div>
            )}

            {/* Uniform Product Grid with real product studio images */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
              {filteredProducts.map((product) => {
                const defaultVariant =
                  product.id === 'hncook-giat-xa-5l'
                    ? product.variants[2]
                    : product.id === 'hncook-rua-chen'
                    ? product.variants[2]
                    : product.id === 'hncook-lau-san'
                    ? product.variants[1]
                    : product.variants[0];
                return (
                  <article
                    key={product.id}
                    className="group flex flex-col justify-between bg-[#F9F8F6] rounded-xl border border-zinc-200/80 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="w-full aspect-square bg-white p-4 overflow-hidden cursor-pointer flex items-center justify-center border-b border-zinc-100"
                      >
                        <ResilientImage
                          src={defaultVariant.image}
                          alt={product.imageAlt}
                          fallbackTitle={product.name}
                          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </button>

                      <div className="p-5 pb-4">
                        <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
                          <span>{product.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{defaultVariant.volume}</span>
                        </div>

                        <h3 className="text-base font-semibold text-zinc-900 leading-snug">
                          <button
                            type="button"
                            onClick={() => setActiveProduct(product)}
                            className="text-left hover:text-[#1B4D3E] transition-colors cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </h3>

                        <p className="mt-2 text-xs text-zinc-600 leading-relaxed line-clamp-2">
                          {product.shortDesc}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-2">
                      <div className="flex items-baseline gap-2.5 mb-4">
                        <span className="text-base font-semibold text-zinc-900 tabular-nums">
                          {formatVND(defaultVariant.price)}
                        </span>
                        {defaultVariant.compareAtPrice && (
                          <span className="text-xs text-zinc-400 line-through tabular-nums">
                            {formatVND(defaultVariant.compareAtPrice)}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleAddToCart(product, defaultVariant, 1)}
                          className="flex-1 h-10 px-3 bg-[#1B4D3E] hover:bg-[#143A2F] text-white text-xs font-semibold rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5 shrink-0" />
                          <span>Thêm vào giỏ</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="h-10 px-3.5 border border-zinc-300 hover:border-zinc-900 text-zinc-800 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Chọn dung tích
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Authentic Back-Label Spec Inspector & Customer Proof */}
        <section id="story" className="py-20 lg:py-24 bg-[#F9F8F6] border-t border-zinc-200/80">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-20">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-6 bg-white rounded-xl border border-zinc-200/80 p-5 flex items-center justify-center">
                <div className="w-full max-h-[520px] aspect-[3/4] overflow-hidden rounded-lg flex items-center justify-center">
                  <ResilientImage
                    src={currentLabelInfo.image}
                    alt={currentLabelInfo.alt}
                    fallbackTitle={currentLabelInfo.label}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-medium text-[#1B4D3E] mb-3">
                  Minh bạch thông tin in trên bao bì HNCOOK
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-zinc-900 leading-tight text-balance">
                  01. Kiểm tra trực tiếp tem thành phần và định lượng sử dụng
                </h2>

                <div className="mt-6 flex flex-wrap items-center gap-1 p-1 bg-[#EFECE6] rounded-lg self-start">
                  {LABEL_INSPECTOR_TABS.map((tab) => {
                    const isActive = activeLabelTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveLabelTab(tab.id)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          isActive
                            ? 'bg-white text-zinc-950 shadow-xs'
                            : 'text-zinc-600 hover:text-zinc-950'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 pt-6 border-t border-zinc-200 space-y-4">
                  <h3 className="text-lg font-semibold text-zinc-900">{currentLabelInfo.title}</h3>
                  <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                    {currentLabelInfo.summary}
                  </p>
                </div>

                <div className="mt-8 grid sm:grid-cols-2 gap-6 pt-6 border-t border-zinc-200">
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-900">
                      Thông số định lượng rõ ràng
                    </h4>
                    <p className="mt-1.5 text-xs text-zinc-600 leading-relaxed">
                      Mỗi can đều in rõ liều lượng cho giặt tay (15–30ml) và giặt máy (30–60ml / 7kg) giúp tiết kiệm tối đa.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-900">
                      Bảo quản & an toàn gia đình
                    </h4>
                    <p className="mt-1.5 text-xs text-zinc-600 leading-relaxed">
                      Nắp vặn chắc chắn kèm tay cầm chịu lực, thuận tiện cho dung tích lớn 3.8L, 5L và 10L.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Real Factory Production Video & Dealer Delivery Gallery */}
            <div id="dealers" className="pt-14 border-t border-zinc-200 space-y-14">
              {/* Featured Video Showcase: Dây chuyền sản xuất, đóng gói & xếp hàng lên xe tải */}
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <div className="lg:col-span-7 bg-zinc-950 rounded-2xl overflow-hidden shadow-sm flex items-center justify-center">
                  <video
                    ref={factoryVideoRef}
                    src={ASSETS.factoryVideo}
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={() => setIsVideoPlaying(true)}
                    onPause={() => setIsVideoPlaying(false)}
                    onEnded={() => setIsVideoPlaying(false)}
                    aria-label="Video dây chuyền sản xuất, đóng gói và xếp hàng Nước Giặt HNCOOK lên xe tải giao toàn quốc"
                    className="w-full h-full aspect-video object-contain bg-zinc-950"
                  />
                </div>

                <div className="lg:col-span-5 flex flex-col justify-center">
                  <p className="text-xs font-medium text-[#1B4D3E] mb-3">
                    Video thực tế dây chuyền &amp; xuất hàng HNCOOK
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-zinc-900 leading-tight text-balance">
                    02. Từ dây chuyền kiểm định 5S đến xe tải giao hàng toàn quốc
                  </h2>
                  <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
                    Theo dõi quy trình đóng can, kiểm tra tem nhãn trên băng chuyền, xếp thùng carton và bốc xếp hàng trăm can Nước Giặt HNCOOK lên xe tải xuất bến phục vụ khách hàng và đại lý trên toàn quốc.
                  </p>

                  <div className="mt-6 pt-5 border-t border-zinc-200 space-y-3 text-xs text-zinc-700">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-semibold text-zinc-900">01. Dây chuyền kiểm định</span>
                      <span className="text-zinc-500 text-right">Kiểm tra dung tích &amp; tem nhãn 5S</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-zinc-200/70">
                      <span className="font-semibold text-zinc-900">02. Đóng gói quy chuẩn</span>
                      <span className="text-zinc-500 text-right">Thùng carton 4 can/thùng chắc chắn</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-zinc-200/70">
                      <span className="font-semibold text-zinc-900">03. Xuất xe đi toàn quốc</span>
                      <span className="text-zinc-500 text-right">Giao sỉ đại lý &amp; NPP đúng tiến độ</span>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleToggleFactoryVideo}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#1B4D3E] hover:bg-[#143A2F] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isVideoPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5 shrink-0" />
                          <span>Tạm dừng video</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 shrink-0" />
                          <span>Phát video dây chuyền</span>
                        </>
                      )}
                    </button>
                    <a
                      href="#pricelist"
                      className="text-xs font-semibold text-zinc-700 hover:text-zinc-950 hover:underline underline-offset-4 whitespace-nowrap shrink-0 py-2"
                    >
                      Xem chính sách đại lý
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-12 border-t border-zinc-200">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
                  <div className="max-w-2xl">
                    <p className="text-xs font-medium text-[#1B4D3E] mb-2">
                      Ảnh chụp thực tế giao hàng các đại lý &amp; kho vận HNCOOK
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-zinc-900 text-balance">
                      Giao hàng sỉ &amp; lẻ tới tận tay các đại lý từ kho {COMPANY_INFO.address}
                    </h2>
                  </div>
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="text-xs font-semibold text-[#1B4D3E] hover:underline whitespace-nowrap shrink-0 tabular-nums"
                  >
                    Liên hệ nhập sỉ &amp; giao đại lý: {COMPANY_INFO.phone}
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
                  {WAREHOUSE_GALLERY.map((item) => (
                    <figure
                      key={item.id}
                      className="bg-white rounded-xl border border-zinc-200/80 overflow-hidden flex flex-col"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE6]">
                        <ResilientImage
                          src={item.image}
                          alt={item.title}
                          fallbackTitle={item.title}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                        />
                      </div>
                      <figcaption className="p-4">
                        <p className="text-sm font-semibold text-zinc-900 leading-snug">
                          {item.title}
                        </p>
                        <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                          {item.caption}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              {/* Chương trình Đại lý đạt đủ số lượng được tặng áo thương hiệu HNCOOK */}
              <div className="pt-12 border-t border-zinc-200">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                  <div className="max-w-2xl">
                    <p className="text-xs font-medium text-[#1B4D3E] mb-2">
                      Chương trình tri ân Nhà phân phối &amp; Đại lý HNCOOK
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-zinc-900 text-balance">
                      Đạt đủ số lượng đơn hàng — Tặng ngay áo khoác thương hiệu HNCOOK
                    </h3>
                    <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed">
                      Các đại lý và điểm bán đạt đủ chỉ tiêu số lượng nhập hàng được tặng áo khoác đồng phục cao cấp in logo HNCOOK trước ngực và sau lưng, đầy đủ 4 phối màu chính hãng phục vụ bán hàng và giao vận.
                    </p>
                  </div>
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="inline-flex items-center justify-center px-5 py-3 bg-[#1B4D3E] hover:bg-[#143A2F] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums"
                  >
                    Đăng ký chương trình đại lý: {COMPANY_INFO.phone}
                  </a>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
                  {UNIFORM_GALLERY.map((uni) => (
                    <figure
                      key={uni.id}
                      className="bg-white rounded-xl border border-zinc-200/80 p-4 flex flex-col items-center text-center"
                    >
                      <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
                        <ResilientImage
                          src={uni.image}
                          alt={`Áo khoác thương hiệu HNCOOK màu ${uni.label}`}
                          fallbackTitle={uni.label}
                          className="w-full h-full object-contain transition-transform duration-300 hover:scale-[1.03]"
                        />
                      </div>
                      <figcaption className="mt-3 pt-3 w-full border-t border-zinc-100">
                        <p className="text-sm font-semibold text-zinc-900">{uni.label}</p>
                        <p className="text-xs text-zinc-500 mt-0.5">
                          Quà tặng đại lý đạt số lượng
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>

            {/* Adjacent Verified Customer Testimonials */}
            <div id="reviews" className="pt-14 border-t border-zinc-200">
              <div className="max-w-xl mb-10">
                <p className="text-xs font-medium text-[#1B4D3E] mb-2">
                  Phản hồi thực tế từ khách hàng sử dụng
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-zinc-900 text-balance">
                  Trải nghiệm sau khi chuyển sang bộ sản phẩm HNCOOK
                </h2>
              </div>

              <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                {TESTIMONIALS.map((review) => (
                  <blockquote
                    key={review.id}
                    className="bg-white rounded-xl border border-zinc-200/80 p-6 flex flex-col justify-between"
                  >
                    <p className="text-sm text-zinc-700 leading-relaxed">“{review.quote}”</p>
                    <footer className="mt-6 pt-4 border-t border-zinc-100">
                      <p className="text-sm font-semibold text-zinc-900">{review.name}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {review.role} · {review.city}
                      </p>
                      <p className="text-xs text-[#1B4D3E] mt-1 font-medium">
                        Đã dùng: {review.productUsed}
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2.5: Official 12-SKU Retail & Wholesale Price List */}
        <PriceListSection onAddToCart={handleAddToCart} />

        {/* Section 4: COD Order Checkout */}
        <CheckoutSection
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onAddQuickItem={handleAddToCart}
          onClearCart={handleClearCart}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-zinc-200 py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <img
              src={ASSETS.logo}
              alt="HNCOOK"
              referrerPolicy="no-referrer"
              className="h-8 w-auto object-contain mb-2"
            />
            <span className="font-display text-sm font-bold tracking-tight text-zinc-900 block">
              {COMPANY_INFO.name}
            </span>
            <p className="text-xs text-zinc-500 mt-1">
              {COMPANY_INFO.address} · Hotline: <span className="tabular-nums font-medium text-zinc-700">{COMPANY_INFO.phone}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-600">
            <a href="#products" className="hover:text-zinc-950 transition-colors">
              Sản phẩm
            </a>
            <a href="#pricelist" className="hover:text-zinc-950 transition-colors">
              Bảng giá
            </a>
            <a href="#story" className="hover:text-zinc-950 transition-colors">
              Tem nhãn
            </a>
            <a href="#checkout" className="hover:text-zinc-950 transition-colors">
              Đặt hàng COD
            </a>
          </div>

          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} HNCOOK. Bản quyền đã được bảo hộ.
          </p>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />
    </div>
  );
}
