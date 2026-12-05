export type ProductCategory = 'all' | 'detergent' | 'dishwash' | 'floor';

export interface ProductVariant {
  id: string;
  label: string;
  volume: string;
  price: number;
  compareAtPrice?: number;
  washesLabel: string;
  image: string;
}

export interface Product {
  id: string;
  sku: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  name: string;
  shortDesc: string;
  scentNotes: string;
  image: string;
  backLabelImage: string;
  posterImage?: string;
  imageAlt: string;
  tag?: string;
  highlights: string[];
  ingredients: string;
  dosagePrimaryLabel: string;
  dosagePrimary: string;
  dosageSecondaryLabel: string;
  dosageSecondary: string;
  variants: ProductVariant[];
}

export interface PriceListRow {
  stt: number;
  productId: string;
  variantId: string;
  category: Exclude<ProductCategory, 'all'>;
  name: string;
  volume: string;
  packaging: string;
  shelfLife: string;
  retailListPrice: number;
  recommendedRetailPrice: number;
  nppUnitPrice: number;
  nppCasePrice: number | null;
  agentCasePrice: number;
  image: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  variantLabel: string;
  price: number;
  image: string;
  imageAlt: string;
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  productUsed: string;
  quote: string;
}

export const COMPANY_INFO = {
  name: 'CÔNG TY TNHH GIA DỤNG HNCOOK',
  address: 'Phố Bằng B, Hoàng Liệt, Hoàng Mai, Hà Nội',
  phone: '0969 109 675',
  phoneRaw: '0969109675',
};

export const FREE_SHIPPING_THRESHOLD = 380000;
export const STANDARD_SHIPPING_FEE = 30000;

export const ASSETS = {
  logo: '/assets/aistudio/1796494150939_9192109722442246739_9192109722442246739_0fd0b104f2c0860994400ee475ff9ebf_740a05e4.jpg',
  heroFeatured: '/assets/aistudio/1796494150813_9192109722442246739_9192109722442246739_3a56fc6518803ee7026eef0de29d70ef_ec0131dd.jpg',
  factoryVideo: '/assets/aistudio/Video_TikTok_b_ng_chuy_n_v__x_p_h_ng_hncook_23e5e6fd.mp4',
  giatXa2L: '/assets/aistudio/z5449851359973_4637f15f8058e923edcbe08e52b11e21_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy__4__-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_f3ce6210.jpg',
  giatXa38L: '/assets/aistudio/z5449851706480_a802d67ca67c825fca7d3ef43d023095_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy__3__2c1e7e1d.jpg',
  giatXa5L: '/assets/aistudio/z5449852427479_c22a4a07fe5e246605f1ae784dd0e8c3_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_62667319.jpg',
  giatXa5LAlt: '/assets/aistudio/z5449852145227_3ca874ae79c7718af78ac3bcfacf832b_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy__5__-_Copy_-_Copy_-_Copy_-_Copy_b2fea952.jpg',
  giatXa10L: '/assets/aistudio/z5449852891445_132c49b2f4c807f9349c4fbf11f47d96_93f38ec5.jpg',
  giatXaBack: '/assets/aistudio/z5449852188993_b794fc17d5424cfe2dfbedfa517cead6_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy__2__-_Copy_ab5f1c2f.jpg',
  giatXaPoster5L: '/assets/aistudio/z5449852145228_e36472b53008064a990b16fbf9083f56_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy__2__-_Copy_-_Copy_16312a99.jpg',
  giatXaPoster10L: '/assets/aistudio/z5449852935229_f3f27df876436933d35bd984d6314b90_29ae6650.jpg',
  ruaChen800ml: '/assets/aistudio/1796494150925_9192109722442246739_9192109722442246739_c8530002f541af94b65ce60d3dbb33ae_12d06df5.jpg',
  ruaChen38L: '/assets/aistudio/z5449856574017_28bc6cdd84bc53b5b7ac4bbd0d12466b_-_Copy_-_Copy_-_Copy__2__c09b0e8b.jpg',
  ruaChen5L: '/assets/aistudio/z5449856812099_795dca1cc463dd299a2aaee12ebb6e3c_-_Copy_-_Copy_-_Copy_-_Copy_0e135515.jpg',
  ruaChen10L: '/assets/aistudio/z5449857367757_72b23c34888b47fa2521f50942a787bb_5ace993f.jpg',
  ruaChenBack: '/assets/aistudio/z5449856828408_387cb5756506d3b64f636ebe78056bde_-_Copy__2__-_Copy_-_Copy_-_Copy_96db5e24.jpg',
  lauSan1L: '/assets/aistudio/z5449853142222_428d44f2532486589cd58d3a3907d783_-_Copy_-_Copy_-_Copy_9b4043f2.jpg',
  lauSan38L: '/assets/aistudio/z5449853418551_0a8508c3d280a1623d95582e81010615_-_Copy_-_Copy_-_Copy_-_Copy_-_Copy_f16a0289.jpg',
  lauSan5L: '/assets/aistudio/z5449853741660_09b40c0f7e558f22bef776966b9f27a6_034b9edb.jpg',
  lauSanBack: '/assets/aistudio/z5449853764260_a7b0c9ea211b666179755dfff2a2da59_-_Copy_5b0d4293.jpg',
  lauSanPoster5L: '/assets/aistudio/z5449853720010_f1f5523cdfa515df5f3d2ecb4025f8be_62c394af.jpg',
};

export const WAREHOUSE_GALLERY = [
  {
    id: 'wh-1',
    title: 'Giao hàng tận nơi cho đại lý gia dụng',
    caption: 'Bàn giao Nước Giặt Xả 5L & Nước Rửa Chén HNCOOK cùng kiện hàng đại lý',
    image: '/assets/aistudio/1796494150667_9192109722442246739_9192109722442246739_f779cf9239f573cd691fda4a1a77de96_49dcffe5.jpg',
  },
  {
    id: 'wh-2',
    title: 'Chuyến giao hàng tuyến phố Hà Nội',
    caption: 'Phân phối trực tiếp tới các cửa hàng tạp hóa và đại lý khu vực',
    image: '/assets/aistudio/1796494150855_9192109722442246739_9192109722442246739_fed1d51c2f4968ecdd7a3d6fa69bb665_6dd8fc23.jpg',
  },
  {
    id: 'wh-3',
    title: 'Xe tải 24H & xe giao vận xuất bến',
    caption: 'Đáp ứng nhanh đơn sỉ can 10L cho đại lý nội thành và các tỉnh',
    image: '/assets/aistudio/1796494150841_9192109722442246739_9192109722442246739_3582b5ecd0b81d0cb471e8f8668db1eb_bc7dadb1.jpg',
  },
  {
    id: 'wh-4',
    title: 'Giao đơn sỉ Nước Giặt Xả can hồng & tím',
    caption: 'Đóng gói nguyên can 10L chắc chắn, giao tận cửa hàng đại lý',
    image: '/assets/aistudio/1796494150869_9192109722442246739_9192109722442246739_d2264bc35e1e1aa768e300487d4dc855_5d104c64.jpg',
  },
  {
    id: 'wh-5',
    title: 'Tập kết đơn hàng can 10L tại bãi xuất',
    caption: 'Kiểm đếm đủ số lượng trước khi bàn giao sang xe vận chuyển',
    image: '/assets/aistudio/1796494150711_9192109722442246739_9192109722442246739_eca17bcc81b18609609262d925e334cf_202e1478.jpg',
  },
  {
    id: 'wh-6',
    title: 'Kho tổng sẵn hàng trăm can 10 Lít',
    caption: 'Đầy đủ can trắng & can tím, tem nhãn mã QR truy xuất nguồn gốc',
    image: '/assets/aistudio/1796494151008_9192109722442246739_9192109722442246739_a525b4c5858ab9ce6f3ef2992f7c1ac1_da8c0115.jpg',
  },
  {
    id: 'wh-7',
    title: 'Kệ hàng Nước Rửa Chén Hương Chanh 3.8L',
    caption: 'Luôn sẵn số lượng lớn tại kho Phố Bằng B, Hoàng Mai, Hà Nội',
    image: '/assets/aistudio/1796494150784_9192109722442246739_9192109722442246739_aa0557c363d4947aa8ec050b60585706_c684c664.jpg',
  },
  {
    id: 'wh-8',
    title: 'Lô Nước Giặt Xả 5 Lít sẵn sàng xuất kho',
    caption: 'Quy cách 4 can/thùng phục vụ đồng thời khách lẻ và nhà phân phối',
    image: '/assets/aistudio/1796494150884_9192109722442246739_9192109722442246739_7a08bb0ea8f38c76bb7b3f356296ed84_78b28610.jpg',
  },
];

export const UNIFORM_GALLERY = [
  {
    id: 'uni-red',
    label: 'Đỏ Thương Hiệu',
    image: '/assets/aistudio/1796494150954_9192109722442246739_9192109722442246739_414f1dc4e398f0f1b95f0cfe7a2d93db_2d9affcf.jpg',
  },
  {
    id: 'uni-navy',
    label: 'Xanh Navy',
    image: '/assets/aistudio/1796494150754_9192109722442246739_9192109722442246739_5c7bf9d636b2b93b0f4ad7c86dd3a88b_78fe9949.jpg',
  },
  {
    id: 'uni-blue',
    label: 'Xanh Dương',
    image: '/assets/aistudio/1796494150968_9192109722442246739_9192109722442246739_06587c9970b9331f95dccb532cc2d93c_1fe123e0.jpg',
  },
  {
    id: 'uni-black',
    label: 'Đen Thương Hiệu',
    image: '/assets/aistudio/1796494150980_9192109722442246739_9192109722442246739_fdb413b882b656d26d2004d3ee94b59b_3fb3ce83.jpg',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'hncook-giat-xa-5l',
    sku: 'HNC-GX5L',
    category: 'detergent',
    categoryLabel: 'Nước giặt xả',
    name: 'Nước Giặt Xả HNCOOK Ngát Hương Hoa (2L · 3.8L · 5L)',
    shortDesc: 'Sạch nhanh, mềm vải, có Nano bạc kháng khuẩn & ngăn vi khuẩn quay trở lại, an toàn cho da bé.',
    scentNotes: 'Ngát hương hoa · 96% nguồn gốc tự nhiên · Công thức cải tiến mới',
    image: ASSETS.giatXa5L,
    backLabelImage: ASSETS.giatXaBack,
    posterImage: ASSETS.giatXaPoster5L,
    imageAlt: 'Can Nước Giặt Xả HNCOOK Ngát Hương Hoa 5 Lít chính hãng',
    tag: 'Bán chạy nhất',
    highlights: [
      'Có Nano bạc kháng khuẩn, ngăn vi khuẩn quay trở lại sau khi giặt',
      'Công thức đậm đặc hơn gấp 3 lần, thân thiện với da tay và an toàn cho da bé',
      'HSD: 36 tháng · Đóng gói chuẩn thùng 6 chai (2L) hoặc 4 can/thùng (3.8L, 5L)',
    ],
    ingredients: 'LAS, Dehydol LS9, Lauzil, Nano bạc kháng khuẩn, hương thơm tự nhiên, chất bảo quản, nước.',
    dosagePrimaryLabel: 'Giặt máy',
    dosagePrimary: '30–60ml nước giặt cho mỗi mẻ máy giặt 7kg',
    dosageSecondaryLabel: 'Giặt tay',
    dosageSecondary: '15–30ml nước giặt hòa tan cho 5–10 bộ quần áo',
    variants: [
      {
        id: 'gx-2l',
        label: 'Chai 2 Lít',
        volume: '2L',
        price: 105000,
        compareAtPrice: 115000,
        washesLabel: 'Thùng 6 chai · HSD 36 tháng',
        image: ASSETS.giatXa2L,
      },
      {
        id: 'gx-38l',
        label: 'Can 3.8 Lít',
        volume: '3.8L',
        price: 150000,
        compareAtPrice: 175000,
        washesLabel: 'Thùng 4 can · HSD 36 tháng',
        image: ASSETS.giatXa38L,
      },
      {
        id: 'gx-5l-single',
        label: 'Can 5 Lít',
        volume: '5L',
        price: 175000,
        compareAtPrice: 205000,
        washesLabel: 'Thùng 4 can · HSD 36 tháng',
        image: ASSETS.giatXa5L,
      },
    ],
  },
  {
    id: 'hncook-giat-xa-10l',
    sku: 'HNC-GX10L',
    category: 'detergent',
    categoryLabel: 'Nước giặt xả cỡ lớn',
    name: 'Nước Giặt Xả HNCOOK Ngát Hương Hoa (Can 10L)',
    shortDesc: 'Can đại 10 Lít siêu tiết kiệm với Nano bạc kháng khuẩn, lưu hương bền lâu, an toàn cho da bé.',
    scentNotes: 'Ngát hương hoa · Lưu hương bền lâu · Nano bạc kháng khuẩn',
    image: ASSETS.giatXa10L,
    backLabelImage: ASSETS.giatXaBack,
    posterImage: ASSETS.giatXaPoster10L,
    imageAlt: 'Can Nước Giặt Xả HNCOOK Ngát Hương Hoa dung tích 10 Lít',
    tag: 'Tiết kiệm tối đa',
    highlights: [
      'Giá bán lẻ khuyến khích chỉ 285.000₫/can 10L (tiết kiệm 50.000₫ so với giá niêm yết)',
      'Tích hợp giặt và xả giúp sạch nhanh, mềm vải, bảo vệ màu sắc quần áo',
      'HSD: 36 tháng · Phù hợp gia đình đông người, homestay và tiệm giặt là',
    ],
    ingredients: 'LAS, Dehydol LS9, Lauzil, Nano bạc kháng khuẩn, hương thơm tự nhiên, chất bảo quản, nước.',
    dosagePrimaryLabel: 'Giặt máy',
    dosagePrimary: '30–60ml cho máy giặt 7kg (hòa tan hoặc đổ vào ngăn chứa)',
    dosageSecondaryLabel: 'Giặt tay',
    dosageSecondary: '15–30ml hòa vào nước, ngâm 5 phút trước khi vò nhẹ',
    variants: [
      {
        id: 'gx-10l-single',
        label: 'Can 10 Lít',
        volume: '10L',
        price: 285000,
        compareAtPrice: 335000,
        washesLabel: 'Can 10L · HSD 36 tháng',
        image: ASSETS.giatXa10L,
      },
      {
        id: 'gx-10l-combo2',
        label: 'Combo 2 Can 10 Lít',
        volume: '20L',
        price: 570000,
        compareAtPrice: 670000,
        washesLabel: 'Miễn phí vận chuyển toàn quốc',
        image: ASSETS.giatXa10L,
      },
    ],
  },
  {
    id: 'hncook-rua-chen',
    sku: 'HNC-RC',
    category: 'dishwash',
    categoryLabel: 'Nước rửa chén',
    name: 'Nước Rửa Chén HNCOOK Hương Chanh & Hương Quế',
    shortDesc: 'Thân thiện với da tay và an toàn, sạch nhanh, tiết kiệm, bổ sung Nano bạc kháng khuẩn.',
    scentNotes: 'Tinh chất chanh tự nhiên / Hương quế · Khử mùi tanh hiệu quả',
    image: ASSETS.ruaChen5L,
    backLabelImage: ASSETS.ruaChenBack,
    imageAlt: 'Can Nước Rửa Chén HNCOOK Hương Chanh Tự Nhiên',
    highlights: [
      'Đánh bay dầu mỡ nhanh chóng chỉ trong một lần rửa, có Nano bạc kháng khuẩn',
      'Thân thiện với da tay, an toàn, tiết kiệm · Hạn sử dụng 36 tháng',
      'Đầy đủ dung tích: Chai 800ml (thùng 21), Can 3.8L (4 can/thùng), 5L (4 can/thùng), 10L',
    ],
    ingredients:
      'Nước, Sodium Linear Alkylbenzene Sulfonate, Sodium Laureth Sulfate, DMDM Hydantoin, Tetrasodium EDTA, Cocamide CDE, Nano bạc.',
    dosagePrimaryLabel: 'Cách pha loãng',
    dosagePrimary: 'Hòa 5–10ml nước rửa chén với 70ml nước (dùng cho ~50 bộ chén bát, đũa)',
    dosageSecondaryLabel: 'Quy cách thùng',
    dosageSecondary: '800ml: 21 chai/thùng · 3.8L & 5L: 4 can/thùng · 10L: can lẻ',
    variants: [
      {
        id: 'rc-800ml',
        label: 'Chai 800ml',
        volume: '800ml',
        price: 27000,
        compareAtPrice: 30500,
        washesLabel: 'Thùng 21 chai · HSD 36 tháng',
        image: ASSETS.ruaChen800ml,
      },
      {
        id: 'rc-38l',
        label: 'Can 3.8 Lít',
        volume: '3.8L',
        price: 97000,
        compareAtPrice: 118000,
        washesLabel: 'Thùng 4 can · HSD 36 tháng',
        image: ASSETS.ruaChen38L,
      },
      {
        id: 'rc-5l',
        label: 'Can 5 Lít',
        volume: '5L',
        price: 130000,
        compareAtPrice: 150000,
        washesLabel: 'Thùng 4 can · HSD 36 tháng',
        image: ASSETS.ruaChen5L,
      },
      {
        id: 'rc-10l',
        label: 'Can 10 Lít',
        volume: '10L',
        price: 240000,
        compareAtPrice: 265000,
        washesLabel: 'Can 10L · HSD 36 tháng',
        image: ASSETS.ruaChen10L,
      },
    ],
  },
  {
    id: 'hncook-lau-san',
    sku: 'HNC-LS',
    category: 'floor',
    categoryLabel: 'Nước lau sàn',
    name: 'Nước Lau Sàn HNCOOK Hương Hoa Ly & Hương Quế',
    shortDesc: 'Sạch nhanh không trơn trượt, xua đuổi côn trùng, bảo vệ da nhạy cảm và có Nano bạc kháng khuẩn.',
    scentNotes: 'Hương hoa ly / Hương quế · Diệt khuẩn 99% · Công nghệ bọt treo',
    image: ASSETS.lauSan38L,
    backLabelImage: ASSETS.lauSanBack,
    posterImage: ASSETS.lauSanPoster5L,
    imageAlt: 'Nước Lau Sàn HNCOOK Hương Hoa Ly diệt khuẩn 99%',
    highlights: [
      'Làm sạch nhanh vết bẩn cứng đầu, dầu mỡ động thực vật, giúp sàn luôn trắng sáng',
      'Công nghệ bọt treo không trơn trượt, có Nano bạc kháng khuẩn, xua đuổi côn trùng',
      'HSD: 36 tháng · Đầy đủ cỡ Chai 1L (18 chai/thùng), Can 3.8L, 5L và 10L',
    ],
    ingredients: 'Dehydol LS 9, Carbomer, Ethanol, Nano bạc kháng khuẩn, Nước, hương hoa ly / quế.',
    dosagePrimaryLabel: 'Cách pha lau sàn',
    dosagePrimary: 'Đổ 50ml nước lau sàn vào 1/2 xô nước (loại 5 lít) rồi lau sạch',
    dosageSecondaryLabel: 'Quy cách thùng',
    dosageSecondary: '1L: 18 chai/thùng · 3.8L & 5L: 4 can/thùng · 10L: can lẻ',
    variants: [
      {
        id: 'ls-1l',
        label: 'Chai 1 Lít',
        volume: '1L',
        price: 27000,
        compareAtPrice: 30000,
        washesLabel: 'Thùng 18 chai · HSD 36 tháng',
        image: ASSETS.lauSan1L,
      },
      {
        id: 'ls-38l',
        label: 'Can 3.8 Lít',
        volume: '3.8L',
        price: 95000,
        compareAtPrice: 110000,
        washesLabel: 'Thùng 4 can · HSD 36 tháng',
        image: ASSETS.lauSan38L,
      },
      {
        id: 'ls-5l',
        label: 'Can 5 Lít',
        volume: '5L',
        price: 115000,
        compareAtPrice: 145000,
        washesLabel: 'Thùng 4 can · HSD 36 tháng',
        image: ASSETS.lauSan5L,
      },
      {
        id: 'ls-10l',
        label: 'Can 10 Lít',
        volume: '10L',
        price: 240000,
        compareAtPrice: 265000,
        washesLabel: 'Can 10L · HSD 36 tháng',
        image: ASSETS.lauSan5L,
      },
    ],
  },
];

export const PRICE_LIST_ROWS: PriceListRow[] = [
  {
    stt: 1,
    productId: 'hncook-rua-chen',
    variantId: 'rc-800ml',
    category: 'dishwash',
    name: 'Nước rửa chén hương quế, hương chanh 800ml',
    volume: '800ml',
    packaging: 'Thùng 21 chai',
    shelfLife: '36 tháng',
    retailListPrice: 30500,
    recommendedRetailPrice: 27000,
    nppUnitPrice: 16190,
    nppCasePrice: 340000,
    agentCasePrice: 440000,
    image: ASSETS.ruaChen800ml,
  },
  {
    stt: 2,
    productId: 'hncook-rua-chen',
    variantId: 'rc-38l',
    category: 'dishwash',
    name: 'Nước rửa chén hương quế, hương chanh 3.8L',
    volume: '3.8L',
    packaging: '4 can/thùng',
    shelfLife: '36 tháng',
    retailListPrice: 118000,
    recommendedRetailPrice: 97000,
    nppUnitPrice: 67500,
    nppCasePrice: 270000,
    agentCasePrice: 318000,
    image: ASSETS.ruaChen38L,
  },
  {
    stt: 3,
    productId: 'hncook-rua-chen',
    variantId: 'rc-5l',
    category: 'dishwash',
    name: 'Nước rửa chén hương quế, hương chanh 5L',
    volume: '5L',
    packaging: '4 can/thùng',
    shelfLife: '36 tháng',
    retailListPrice: 150000,
    recommendedRetailPrice: 130000,
    nppUnitPrice: 85000,
    nppCasePrice: 340000,
    agentCasePrice: 400000,
    image: ASSETS.ruaChen5L,
  },
  {
    stt: 4,
    productId: 'hncook-rua-chen',
    variantId: 'rc-10l',
    category: 'dishwash',
    name: 'Nước rửa chén hương quế, hương chanh 10L',
    volume: '10L',
    packaging: 'Can',
    shelfLife: '36 tháng',
    retailListPrice: 265000,
    recommendedRetailPrice: 240000,
    nppUnitPrice: 165000,
    nppCasePrice: null,
    agentCasePrice: 210000,
    image: ASSETS.ruaChen10L,
  },
  {
    stt: 5,
    productId: 'hncook-lau-san',
    variantId: 'ls-1l',
    category: 'floor',
    name: 'Nước lau sàn hương quế, hương hoa ly 1L',
    volume: '1L',
    packaging: 'Thùng 18 chai',
    shelfLife: '36 tháng',
    retailListPrice: 30000,
    recommendedRetailPrice: 27000,
    nppUnitPrice: 18333,
    nppCasePrice: 330000,
    agentCasePrice: 400000,
    image: ASSETS.lauSan1L,
  },
  {
    stt: 6,
    productId: 'hncook-lau-san',
    variantId: 'ls-38l',
    category: 'floor',
    name: 'Nước lau sàn hương quế, hương hoa ly 3.8L',
    volume: '3.8L',
    packaging: '4 can/thùng',
    shelfLife: '36 tháng',
    retailListPrice: 110000,
    recommendedRetailPrice: 95000,
    nppUnitPrice: 65000,
    nppCasePrice: 260000,
    agentCasePrice: 305000,
    image: ASSETS.lauSan38L,
  },
  {
    stt: 7,
    productId: 'hncook-lau-san',
    variantId: 'ls-5l',
    category: 'floor',
    name: 'Nước lau sàn hương quế, hương hoa ly 5L',
    volume: '5L',
    packaging: '4 can/thùng',
    shelfLife: '36 tháng',
    retailListPrice: 145000,
    recommendedRetailPrice: 115000,
    nppUnitPrice: 85000,
    nppCasePrice: 340000,
    agentCasePrice: 400000,
    image: ASSETS.lauSan5L,
  },
  {
    stt: 8,
    productId: 'hncook-lau-san',
    variantId: 'ls-10l',
    category: 'floor',
    name: 'Nước lau sàn hương quế, hương hoa ly 10L',
    volume: '10L',
    packaging: 'Can',
    shelfLife: '36 tháng',
    retailListPrice: 265000,
    recommendedRetailPrice: 240000,
    nppUnitPrice: 165000,
    nppCasePrice: null,
    agentCasePrice: 210000,
    image: ASSETS.lauSan5L,
  },
  {
    stt: 9,
    productId: 'hncook-giat-xa-5l',
    variantId: 'gx-2l',
    category: 'detergent',
    name: 'Nước giặt xả 2L',
    volume: '2L',
    packaging: '6 chai/thùng',
    shelfLife: '36 tháng',
    retailListPrice: 115000,
    recommendedRetailPrice: 105000,
    nppUnitPrice: 70000,
    nppCasePrice: 420000,
    agentCasePrice: 480000,
    image: ASSETS.giatXa2L,
  },
  {
    stt: 10,
    productId: 'hncook-giat-xa-5l',
    variantId: 'gx-38l',
    category: 'detergent',
    name: 'Nước giặt xả 3.8L',
    volume: '3.8L',
    packaging: '4 can/thùng',
    shelfLife: '36 tháng',
    retailListPrice: 175000,
    recommendedRetailPrice: 150000,
    nppUnitPrice: 95000,
    nppCasePrice: 380000,
    agentCasePrice: 475000,
    image: ASSETS.giatXa38L,
  },
  {
    stt: 11,
    productId: 'hncook-giat-xa-5l',
    variantId: 'gx-5l-single',
    category: 'detergent',
    name: 'Nước giặt xả 5L',
    volume: '5L',
    packaging: '4 can/thùng',
    shelfLife: '36 tháng',
    retailListPrice: 205000,
    recommendedRetailPrice: 175000,
    nppUnitPrice: 115000,
    nppCasePrice: 460000,
    agentCasePrice: 575000,
    image: ASSETS.giatXa5L,
  },
  {
    stt: 12,
    productId: 'hncook-giat-xa-10l',
    variantId: 'gx-10l-single',
    category: 'detergent',
    name: 'Nước giặt xả 10L',
    volume: '10L',
    packaging: 'Can',
    shelfLife: '36 tháng',
    retailListPrice: 335000,
    recommendedRetailPrice: 285000,
    nppUnitPrice: 220000,
    nppCasePrice: null,
    agentCasePrice: 262000,
    image: ASSETS.giatXa10L,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Nguyễn Minh Thu',
    role: 'Nội trợ gia đình 4 người',
    city: 'Quận 7, TP.HCM',
    productUsed: 'Nước Giặt Xả HNCOOK 5L',
    quote: 'Can 5 Lít dùng rất dôi vì nước giặt đậm đặc. Quần áo đi làm và đồ trẻ nhỏ giặt xong thơm dịu mùi hoa, không bị nhớt hay để lại cặn trắng trên vải tối màu.',
  },
  {
    id: 'rev-2',
    name: 'Trần Hoàng Nam',
    role: 'Chủ cơ sở căn hộ dịch vụ',
    city: 'Cầu Giấy, Hà Nội',
    productUsed: 'Nước Giặt Xả 10L & Lau Sàn 5L',
    quote: 'Bên mình lấy định kỳ can 10 Lít nước giặt xả và can 5 Lít lau sàn HNCOOK. Giặt ga gối số lượng lớn rất tiết kiệm, còn nước lau sàn thì khô nhanh và không bị trơn.',
  },
  {
    id: 'rev-3',
    name: 'Lê Thảo Vy',
    role: 'Chủ bếp ăn gia đình',
    city: 'Hải Châu, Đà Nẵng',
    productUsed: 'Nước Rửa Chén HNCOOK 3.8L',
    quote: 'Mình chọn HNCOOK vì rửa xoong nồi dính dầu mỡ rất nhanh sạch mà da tay không bị khô rát. Hương chanh thoang thoảng dễ chịu chứ không bị hắc.',
  },
];

export function formatVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN').format(amount) + '₫';
}
