import { Maximize2, Share2 } from 'lucide-react';
import {
  Language,
  Product,
  UI_COPY,
  formatINR,
  getProductBadge,
  getProductCategory,
  getProductSpecLine,
  getProductTitle,
  getProductUrgencyTag,
} from '../data/catalogue';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  lang: Language;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onZoomImage: (src: string, alt: string) => void;
  onShare: (product: Product) => void;
}

export function ProductCard({
  product,
  lang,
  onSelect,
  onQuickAdd,
  onZoomImage,
  onShare,
}: ProductCardProps) {
  const copy = UI_COPY[lang];
  const title = getProductTitle(product, lang);
  const category = getProductCategory(product, lang);
  const badge = getProductBadge(product, lang);
  const urgencyTag = getProductUrgencyTag(product, lang);
  const specLine = getProductSpecLine(product, lang);

  return (
    <article className="bg-[#141414] border border-[#2A2A2A] rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3D3D3D]">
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
        className="relative group cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5E5E5]"
      >
        <ProductImage
          src={product.image}
          alt={title}
          aspectClass="aspect-[3/4]"
          className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />

        {/* Top-left Offer + Subtle Urgency Tag */}
        <div className="absolute top-2.5 left-2.5 right-12 flex flex-wrap items-center gap-1.5 pointer-events-none">
          <span className="px-2 py-0.5 rounded bg-[#0A0A0A]/85 backdrop-blur-sm border border-[#2A2A2A] text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#E5E5E5] uppercase">
            {badge}
          </span>
          {urgencyTag && (
            <span className="px-2 py-0.5 rounded bg-[#181818]/90 backdrop-blur-sm border border-[#3F3F46] text-[10px] sm:text-[11px] font-medium tracking-wide text-[#D4D4D8]">
              {urgencyTag}
            </span>
          )}
        </div>

        {/* Top-right Share Product Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onShare(product);
          }}
          aria-label={`${copy.shareProduct} — ${title}`}
          title={copy.shareProduct}
          className="absolute top-2 right-2 z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#0A0A0A]/80 backdrop-blur-sm border border-[#2A2A2A] text-[#E5E5E5] flex items-center justify-center hover:bg-[#1E1E1E] hover:border-[#444444] hover:text-white active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5E5E5]"
        >
          <Share2 className="w-3.5 h-3.5" />
        </button>

        {/* Bottom-right Zoom Affordance */}
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-[#0A0A0A]/75 backdrop-blur-sm border border-[#2A2A2A] text-[#E5E5E5] flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity pointer-events-none"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </span>
      </div>

      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between gap-3">
        <div className="space-y-1">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#9CA3AF] font-medium">
            {category}
          </p>
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="text-left w-full font-display text-sm sm:text-base font-semibold text-[#E5E5E5] leading-snug line-clamp-2 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
          >
            {title}
          </button>
          <div className="flex items-baseline gap-2 pt-0.5 tabular-nums">
            <span className="text-base sm:text-lg font-bold text-[#E5E5E5]">
              {formatINR(product.price)}
            </span>
            <span className="text-xs sm:text-sm text-[#9CA3AF] line-through">
              {formatINR(product.mrp)}
            </span>
          </div>
          <p className="text-[11px] sm:text-xs text-[#9CA3AF] leading-snug pt-0.5">
            {specLine}
          </p>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 pt-1">
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="flex-1 min-h-[40px] sm:min-h-[44px] px-2 sm:px-3 py-2 rounded-lg border border-[#2A2A2A] bg-[#0A0A0A] text-[#E5E5E5] text-[11px] sm:text-xs font-medium tracking-wide hover:bg-[#1E1E1E] hover:border-[#444444] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5E5E5]"
          >
            {copy.selectAndView}
          </button>
          <button
            type="button"
            onClick={() => onQuickAdd(product)}
            aria-label={`${copy.quickAdd} ${title}`}
            className="shrink-0 min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3.5 py-2 rounded-lg bg-[#E5E5E5] text-[#0A0A0A] text-[11px] sm:text-xs font-semibold tracking-wide hover:bg-white active:scale-[0.97] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {copy.quickAdd}
          </button>
        </div>
      </div>
    </article>
  );
}
