import { useEffect, useState } from 'react';
import { X, Minus, Plus, ShoppingBag, MessageCircle, Maximize2, Share2 } from 'lucide-react';
import {
  Language,
  Product,
  UI_COPY,
  buildSingleItemWhatsAppUrl,
  formatINR,
  getProductBadge,
  getProductCategory,
  getProductDescription,
  getProductTitle,
  getVariantLabel,
} from '../data/catalogue';
import { ProductImage } from './ProductImage';

interface QuickViewModalProps {
  product: Product | null;
  lang: Language;
  whatsappNumber: string;
  onClose: () => void;
  onAddToBag: (product: Product, variantIndex: number, quantity: number) => void;
  onZoomImage: (src: string, alt: string) => void;
  onShare: (product: Product) => void;
}

export function QuickViewModal({
  product,
  lang,
  whatsappNumber,
  onClose,
  onAddToBag,
  onZoomImage,
  onShare,
}: QuickViewModalProps) {
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const copy = UI_COPY[lang];

  useEffect(() => {
    if (product) {
      setSelectedVariantIndex(0);
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [product, onClose]);

  if (!product) return null;

  const title = getProductTitle(product, lang);
  const category = getProductCategory(product, lang);
  const badge = getProductBadge(product, lang);
  const description = getProductDescription(product, lang);
  const variantLabel = getVariantLabel(product, lang);
  const variants = lang === 'hi' ? product.variantsHi : product.variants;

  const savings = Math.max(0, (product.mrp - product.price) * quantity);
  const whatsappUrl = buildSingleItemWhatsAppUrl(
    whatsappNumber,
    product,
    selectedVariantIndex,
    quantity,
    lang
  );

  const handleAdd = () => {
    onAddToBag(product, selectedVariantIndex, quantity);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-200"
      />

      <div className="relative z-10 w-full max-w-3xl max-h-[92vh] sm:max-h-[88vh] overflow-y-auto bg-[#121212] border-t sm:border border-[#2A2A2A] rounded-t-2xl sm:rounded-2xl shadow-2xl transition-transform duration-200">
        <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onShare(product)}
            aria-label={`${copy.shareProduct} — ${title}`}
            title={copy.shareProduct}
            className="w-11 h-11 rounded-full bg-[#0A0A0A]/85 border border-[#2A2A2A] text-[#E5E5E5] flex items-center justify-center hover:bg-[#1E1E1E] hover:border-[#444444] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5E5E5]"
          >
            <Share2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="w-11 h-11 rounded-full bg-[#0A0A0A]/85 border border-[#2A2A2A] text-[#E5E5E5] flex items-center justify-center hover:bg-[#1E1E1E] hover:border-[#444444] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5E5E5]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div
            role="button"
            tabIndex={0}
            onClick={() => onZoomImage(product.image, title)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onZoomImage(product.image, title);
              }
            }}
            aria-label={`${title} — ${copy.tapToZoom}`}
            className="relative group bg-[#0A0A0A] sm:border-r border-[#2A2A2A] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5E5E5]"
          >
            <ProductImage src={product.image} alt={title} />
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#0A0A0A]/85 backdrop-blur-sm border border-[#2A2A2A] text-[11px] font-semibold tracking-wider text-[#E5E5E5] uppercase">
              {badge}
            </span>
            <span className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-full bg-[#0A0A0A]/85 backdrop-blur-sm border border-[#2A2A2A] text-[11px] text-[#E5E5E5] inline-flex items-center gap-1.5">
              <Maximize2 className="w-3.5 h-3.5" />
              <span>{copy.tapToZoom}</span>
            </span>
          </div>

          <div className="p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="space-y-1.5 pr-8">
                <p className="text-xs uppercase tracking-[0.16em] text-[#9CA3AF] font-medium tabular-nums">
                  {category} <span aria-hidden="true">·</span> {product.sku}
                </p>
                <h2
                  id="quick-view-title"
                  className="font-display text-xl sm:text-2xl font-semibold text-[#E5E5E5] leading-snug"
                >
                  {title}
                </h2>
              </div>

              <div className="flex flex-wrap items-baseline gap-2.5 tabular-nums">
                <span className="text-2xl font-bold text-[#E5E5E5]">
                  {formatINR(product.price * quantity)}
                </span>
                <span className="text-sm text-[#9CA3AF] line-through">
                  {formatINR(product.mrp * quantity)}
                </span>
                {savings > 0 && (
                  <span className="text-xs text-[#9CA3AF] font-medium">
                    · {copy.savePrefix} {formatINR(savings)}
                  </span>
                )}
              </div>

              <p className="text-sm text-[#9CA3AF] leading-relaxed">{description}</p>

              <div className="space-y-2 pt-1">
                <p className="text-xs uppercase tracking-[0.12em] text-[#9CA3AF] font-medium">
                  {variantLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {variants.map((variant, index) => {
                    const isSelected = selectedVariantIndex === index;
                    return (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => setSelectedVariantIndex(index)}
                        className={`min-h-[42px] px-3.5 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5E5E5] ${
                          isSelected
                            ? 'bg-[#E5E5E5] text-[#0A0A0A] border border-[#E5E5E5] font-semibold'
                            : 'bg-[#0A0A0A] text-[#E5E5E5] border border-[#2A2A2A] hover:border-[#555555]'
                        }`}
                      >
                        {variant}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs uppercase tracking-[0.12em] text-[#9CA3AF] font-medium">
                  {copy.quantity}
                </span>
                <div className="inline-flex items-center border border-[#2A2A2A] rounded-lg bg-[#0A0A0A]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-11 flex items-center justify-center text-[#E5E5E5] hover:bg-[#1A1A1A] rounded-l-lg transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold tabular-nums text-[#E5E5E5]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="w-11 h-11 flex items-center justify-center text-[#E5E5E5] hover:bg-[#1A1A1A] rounded-r-lg transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-2 border-t border-[#2A2A2A]">
              <button
                type="button"
                onClick={handleAdd}
                className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#E5E5E5] text-[#0A0A0A] text-sm font-semibold tracking-wide flex items-center justify-center gap-2 hover:bg-white active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{copy.addToBag}</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#141414] border border-[#2A2A2A] text-[#E5E5E5] text-sm font-medium tracking-wide flex items-center justify-center gap-2 hover:bg-[#1B1B1B] hover:border-[#25D366]/60 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5E5E5]"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>{copy.orderWhatsAppNow}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
