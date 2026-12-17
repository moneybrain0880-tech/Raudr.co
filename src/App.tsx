// ============================================================================
// WHATSAPP CHECKOUT NUMBER
// Indian country code (91) + 9318372204
// ============================================================================
export const WHATSAPP_NUMBER = '919318372204';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  ShoppingBag,
  X,
  ArrowDown,
  Instagram,
  Check,
  MapPin,
  Truck,
  ShieldCheck,
  Star,
  MessageCircle,
  Award,
  ArrowUp,
} from 'lucide-react';
import {
  CATEGORIES,
  CATEGORY_LABELS,
  Category,
  CartItem,
  Language,
  PRODUCTS,
  Product,
  REVIEWS,
  UI_COPY,
  buildWhatsAppHelpUrl,
  getProductShareText,
  getProductShareUrl,
  getProductTitle,
  getVariantName,
} from './data/catalogue';
import { BrandLogo } from './components/BrandLogo';
import { ProductCard } from './components/ProductCard';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { ImageLightbox } from './components/ImageLightbox';
import { ShareModal } from './components/ShareModal';

const HERO_IMAGE = PRODUCTS[0].image;
const STORAGE_KEY = 'raudr_bag_v1';
const LANG_STORAGE_KEY = 'raudr_lang_v1';

type ToastState =
  | {
      id: number;
      type: 'bag';
      productId: string;
      variantIndex: number;
    }
  | {
      id: number;
      type: 'copied';
    };

interface LightboxState {
  src: string;
  alt: string;
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });

  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [shareProduct, setShareProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as Array<{
        product: Product;
        variantIndex?: number;
        variant?: string;
        quantity: number;
      }>;
      if (!Array.isArray(parsed)) return [];
      return parsed
        .map((item) => {
          const freshProduct = PRODUCTS.find((p) => p.id === item.product?.id);
          if (!freshProduct) return null;
          let resolvedIndex = typeof item.variantIndex === 'number' ? item.variantIndex : 0;
          if (typeof item.variantIndex !== 'number' && item.variant) {
            const foundIdx = freshProduct.variants.indexOf(item.variant);
            resolvedIndex = foundIdx >= 0 ? foundIdx : 0;
          }
          return {
            product: freshProduct,
            variantIndex: resolvedIndex,
            quantity: Math.max(1, Number(item.quantity) || 1),
          };
        })
        .filter((item): item is CartItem => item !== null);
    } catch {
      return [];
    }
  });

  const searchInputRef = useRef<HTMLInputElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const copy = UI_COPY[lang];

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY >= 400);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      const t = window.setTimeout(() => searchInputRef.current?.focus(), 60);
      return () => window.clearTimeout(t);
    }
  }, [searchOpen]);

  useEffect(() => {
    const syncProductFromHash = () => {
      const hash = window.location.hash;
      if (!hash.startsWith('#product-')) return;
      const sku = hash.replace('#product-', '').trim().toUpperCase();
      const matched = PRODUCTS.find((p) => p.sku.toUpperCase() === sku);
      if (matched) {
        setActiveProduct(matched);
      }
    };

    syncProductFromHash();
    window.addEventListener('hashchange', syncProductFromHash);
    return () => window.removeEventListener('hashchange', syncProductFromHash);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.nameHi.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.categoryHi.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.descriptionHi.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, searchQuery]);

  const showToast = (productId: string, variantIndex: number) => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), type: 'bag', productId, variantIndex });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  const showCopiedToast = () => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), type: 'copied' });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  };

  const handleShareProduct = async (product: Product) => {
    const url = getProductShareUrl(product);
    const title = `${getProductTitle(product, lang)} — RAUDR`;
    const text = getProductShareText(product, lang);

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        // Fallback to ShareModal if native share is unavailable/blocked
      }
    }

    setShareProduct(product);
  };

  const handleAddToBag = (product: Product, variantIndex: number, quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.variantIndex === variantIndex
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { product, variantIndex, quantity }];
    });
    showToast(product.id, variantIndex);
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToBag(product, 0, 1);
  };

  const handleUpdateQuantity = (
    productId: string,
    variantIndex: number,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.variantIndex === variantIndex) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantIndex: number) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.variantIndex === variantIndex)
      )
    );
  };

  const scrollToCatalogue = () => {
    const el = document.getElementById('catalogue');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openLightbox = (src: string, alt: string) => {
    setLightbox({ src, alt });
  };

  const toastProduct =
    toast && toast.type === 'bag'
      ? PRODUCTS.find((p) => p.id === toast.productId) ?? null
      : null;

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5] flex flex-col">
      {/* Sticky Minimal Header */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/92 backdrop-blur-md border-b border-[#2A2A2A]">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-4">
          <a
            href="#top"
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5E5E5] rounded-full pr-1"
          >
            <BrandLogo sizeClass="w-8 h-8 sm:w-9 sm:h-9" />
            <span className="font-display text-base sm:text-xl font-bold tracking-[0.14em] sm:tracking-[0.18em] text-[#E5E5E5] whitespace-nowrap">
              {copy.brandWordmark}
            </span>
          </a>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Bilingual EN / हिंदी Toggle */}
            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex items-center p-0.5 rounded-lg bg-[#141414] border border-[#2A2A2A]"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`min-h-[34px] px-2 sm:px-2.5 rounded-md text-[11px] font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-[#E5E5E5] text-[#0A0A0A]'
                    : 'text-[#9CA3AF] hover:text-[#E5E5E5]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                aria-pressed={lang === 'hi'}
                className={`min-h-[34px] px-2 sm:px-2.5 rounded-md text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'hi'
                    ? 'bg-[#E5E5E5] text-[#0A0A0A]'
                    : 'text-[#9CA3AF] hover:text-[#E5E5E5]'
                }`}
              >
                हिंदी
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setSearchOpen((prev) => {
                  const next = !prev;
                  if (!next) setSearchQuery('');
                  return next;
                });
              }}
              aria-label={searchOpen ? copy.close : copy.searchPlaceholder}
              aria-expanded={searchOpen}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#E5E5E5] hover:bg-[#141414] active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5E5E5]"
            >
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`${copy.yourBag} (${totalItems})`}
              className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#E5E5E5] hover:bg-[#141414] active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5E5E5]"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E5E5E5] text-[#0A0A0A] text-[10px] font-bold flex items-center justify-center tabular-nums leading-none">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Collapsible Live Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#2A2A2A] bg-[#0A0A0A]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2.5">
              <Search className="w-4 h-4 text-[#9CA3AF] shrink-0" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchPlaceholder}
                className="w-full bg-transparent text-sm text-[#E5E5E5] placeholder:text-[#9CA3AF]/70 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-[#9CA3AF] hover:text-[#E5E5E5] px-2 py-1 cursor-pointer whitespace-nowrap"
                >
                  {copy.clear}
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Compact Editorial Hero Banner */}
        <section className="relative overflow-hidden border-b border-[#2A2A2A]">
          <div
            role="button"
            tabIndex={0}
            onClick={() => openLightbox(HERO_IMAGE, getProductTitle(PRODUCTS[0], lang))}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(HERO_IMAGE, getProductTitle(PRODUCTS[0], lang));
              }
            }}
            aria-label={`${getProductTitle(PRODUCTS[0], lang)} — ${copy.tapToZoom}`}
            className="absolute inset-0 cursor-zoom-in"
          >
            <img
              src={HERO_IMAGE}
              alt={getProductTitle(PRODUCTS[0], lang)}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center scale-105 opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/55" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/70 to-transparent" />
          </div>

          <div className="relative pointer-events-none max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
            <div className="max-w-xl space-y-4 sm:space-y-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#9CA3AF] font-medium">
                {copy.heroKicker}
              </p>

              <h1
                className="font-display text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-[0.06em] text-[#E5E5E5] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {copy.heroHeadline}
              </h1>

              <p className="text-sm sm:text-base text-[#E5E5E5]/85 leading-relaxed max-w-md">
                {copy.heroSubheadline}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-4 pointer-events-auto">
                <button
                  type="button"
                  onClick={scrollToCatalogue}
                  className="min-h-[46px] px-6 py-3 rounded-xl bg-[#E5E5E5] text-[#0A0A0A] text-sm font-semibold tracking-wide inline-flex items-center gap-2 hover:bg-white active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>{copy.shopTheDrop}</span>
                  <ArrowDown className="w-4 h-4" />
                </button>
              </div>

              <p className="pt-1 text-xs text-[#9CA3AF] tracking-wide">
                {copy.trustLine}
              </p>
            </div>
          </div>
        </section>

        {/* Shop Trust Bar */}
        <section
          aria-label="Store trust assurances"
          className="border-b border-[#2A2A2A] bg-[#0D0D0D]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-center sm:justify-between gap-x-6 gap-y-2 text-xs text-[#9CA3AF]">
            <a
              href="https://maps.google.com/?q=Chandigarh,India"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#E5E5E5] hover:underline whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
              <span>{copy.trustLocation}</span>
            </a>

            <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Truck className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
              <span>{copy.trustShipping}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <ShieldCheck className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
              <span>{copy.trustPayments}</span>
            </div>
          </div>
        </section>

        {/* Sticky Category Filter Bar */}
        <div
          id="catalogue"
          className="sticky top-14 z-30 bg-[#0A0A0A]/92 backdrop-blur-md border-b border-[#2A2A2A]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Product categories"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full sm:w-auto"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5E5E5] ${
                      isActive
                        ? 'bg-[#E5E5E5] text-[#0A0A0A] font-semibold'
                        : 'bg-[#141414] text-[#9CA3AF] border border-[#2A2A2A] hover:text-[#E5E5E5] hover:border-[#444444]'
                    }`}
                  >
                    {CATEGORY_LABELS[category][lang]}
                  </button>
                );
              })}
            </div>

            <span className="hidden sm:inline-block text-xs text-[#9CA3AF] tabular-nums whitespace-nowrap shrink-0">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? copy.pieceSingular : copy.piecePlural}
            </span>
          </div>
        </div>

        {/* Product Catalogue Grid */}
        <section className="max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-7">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  lang={lang}
                  onSelect={(p) => setActiveProduct(p)}
                  onQuickAdd={handleQuickAdd}
                  onZoomImage={openLightbox}
                  onShare={handleShareProduct}
                />
              ))}
            </div>
          ) : (
            <div className="py-16 px-4 text-center border border-[#2A2A2A] rounded-2xl bg-[#141414] space-y-3">
              <p className="font-display text-lg font-semibold text-[#E5E5E5]">
                {copy.noResultsTitle}
              </p>
              <p className="text-sm text-[#9CA3AF]">{copy.noResultsDesc}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-2 min-h-[42px] px-5 py-2 rounded-lg bg-[#E5E5E5] text-[#0A0A0A] text-xs font-semibold hover:bg-white transition-colors cursor-pointer"
              >
                {copy.resetFilters}
              </button>
            </div>
          )}
        </section>

        {/* Social Proof Strip */}
        <section
          aria-label={copy.reviewsHeading}
          className="border-t border-[#2A2A2A] bg-[#0D0D0D]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="font-display text-lg sm:text-xl font-semibold tracking-wide text-[#E5E5E5]">
                {copy.reviewsHeading}
              </h2>

              <div className="inline-flex items-center gap-2 self-start sm:self-auto px-3 py-1.5 rounded-lg bg-[#141414] border border-[#2A2A2A] text-xs font-medium text-[#E5E5E5]">
                <Award className="w-3.5 h-3.5 text-[#E5E5E5] shrink-0" />
                <span>{copy.qualityGuaranteeBadge}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="bg-[#141414] border border-[#2A2A2A] rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                      {[0, 1, 2, 3, 4].map((starIndex) => (
                        <Star
                          key={starIndex}
                          className="w-3.5 h-3.5 fill-[#E5E5E5] text-[#E5E5E5]"
                        />
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-[#E5E5E5]/90 leading-relaxed">
                      &ldquo;{lang === 'hi' ? review.quoteHi : review.quoteEn}&rdquo;
                    </p>
                  </div>
                  <p className="text-xs font-medium text-[#9CA3AF] tracking-wide pt-1">
                    {lang === 'hi' ? review.authorHi : review.authorEn}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-[#2A2A2A] bg-[#0A0A0A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col items-center text-center gap-3.5">
          <BrandLogo sizeClass="w-12 h-12" />
          <p className="font-display text-sm sm:text-base font-semibold tracking-[0.18em] text-[#E5E5E5]">
            {copy.footerTagline}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#9CA3AF]">
            <a
              href="https://instagram.com/raudr.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#E5E5E5] hover:underline"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>@raudr.in</span>
            </a>
            <span aria-hidden="true">·</span>
            <span>{copy.footerLocation}</span>
            <span aria-hidden="true">·</span>
            <span>{copy.footerDirectOrders}</span>
          </div>
        </div>
      </footer>

      {/* Quick-View Product Modal */}
      <QuickViewModal
        product={activeProduct}
        lang={lang}
        whatsappNumber={WHATSAPP_NUMBER}
        onClose={() => setActiveProduct(null)}
        onAddToBag={handleAddToBag}
        onZoomImage={openLightbox}
        onShare={handleShareProduct}
      />

      {/* Slide-Out Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        lang={lang}
        whatsappNumber={WHATSAPP_NUMBER}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onShopNow={scrollToCatalogue}
        onZoomImage={openLightbox}
      />

      {/* Fallback Share Modal (desktop / browsers without Web Share API) */}
      <ShareModal
        product={shareProduct}
        lang={lang}
        onClose={() => setShareProduct(null)}
        onCopied={showCopiedToast}
      />

      {/* Full-Screen Zoomable Image Lightbox */}
      <ImageLightbox
        src={lightbox?.src ?? null}
        alt={lightbox?.alt ?? ''}
        lang={lang}
        onClose={() => setLightbox(null)}
      />

      {/* Sticky Back-to-Top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={lang === 'hi' ? 'ऊपर जाएँ' : 'Back to top'}
        title={lang === 'hi' ? 'ऊपर जाएँ' : 'Back to top'}
        className={`fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-30 w-11 h-11 rounded-full bg-[#141414]/95 backdrop-blur-md border border-[#2A2A2A] hover:border-[#E5E5E5]/60 text-[#E5E5E5] shadow-2xl flex items-center justify-center active:scale-95 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5E5E5] ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" />
      </button>

      {/* Floating WhatsApp Help Button */}
      <a
        href={buildWhatsAppHelpUrl(WHATSAPP_NUMBER, lang)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={copy.helpWhatsAppLabel}
        title={copy.helpWhatsAppLabel}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 w-12 h-12 rounded-full bg-[#141414]/95 backdrop-blur-md border border-[#2A2A2A] hover:border-[#25D366]/70 text-[#E5E5E5] shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5E5E5]"
      >
        <MessageCircle className="w-5 h-5 text-[#25D366]" />
      </a>

      {/* Toast Notification (positioned clear of Floating Help Button) */}
      {toast && (toast.type === 'copied' || toastProduct) && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-22 z-[65] sm:max-w-sm bg-[#141414] border border-[#2A2A2A] rounded-xl px-4 py-3 shadow-2xl flex items-center justify-between gap-3"
        >
          {toast.type === 'copied' ? (
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-6 h-6 rounded-full bg-[#E5E5E5] text-[#0A0A0A] flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
              </span>
              <p className="text-xs font-semibold text-[#E5E5E5] truncate">
                {copy.linkCopied}
              </p>
            </div>
          ) : (
            toastProduct && (
              <>
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-6 h-6 rounded-full bg-[#E5E5E5] text-[#0A0A0A] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#E5E5E5] truncate">
                      {copy.addedPrefix} {getProductTitle(toastProduct, lang)}
                    </p>
                    <p className="text-[11px] text-[#9CA3AF] truncate">
                      {getVariantName(toastProduct, toast.variantIndex, lang)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setToast(null);
                    setIsCartOpen(true);
                  }}
                  className="shrink-0 px-3 py-1.5 rounded-lg bg-[#E5E5E5] text-[#0A0A0A] text-xs font-semibold hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copy.viewBag}
                </button>
              </>
            )
          )}
        </div>
      )}
    </div>
  );
}
