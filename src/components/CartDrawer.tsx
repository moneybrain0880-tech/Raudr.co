import { useEffect, useState } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, MessageCircle } from 'lucide-react';
import {
  CartItem,
  Language,
  UI_COPY,
  buildCartWhatsAppUrl,
  formatINR,
  getProductTitle,
  getVariantName,
} from '../data/catalogue';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  lang: Language;
  whatsappNumber: string;
  onClose: () => void;
  onUpdateQuantity: (productId: string, variantIndex: number, delta: number) => void;
  onRemoveItem: (productId: string, variantIndex: number) => void;
  onShopNow: () => void;
  onZoomImage: (src: string, alt: string) => void;
}

export function CartDrawer({
  isOpen,
  items,
  lang,
  whatsappNumber,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onShopNow,
  onZoomImage,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerLocation, setCustomerLocation] = useState('');

  const copy = UI_COPY[lang];

  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalMrp = items.reduce((sum, item) => sum + item.product.mrp * item.quantity, 0);
  const totalSavings = Math.max(0, totalMrp - subtotal);

  const checkoutUrl = buildCartWhatsAppUrl(
    whatsappNumber,
    items,
    customerName,
    customerLocation,
    lang
  );

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 transition-opacity duration-200 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={copy.yourBag}
        className={`fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#0E0E0E] border-l border-[#2A2A2A] flex flex-col shadow-2xl transition-transform duration-200 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="px-5 py-4 border-b border-[#2A2A2A] flex items-center justify-between">
          <div className="flex items-baseline gap-2.5">
            <h2 className="font-display text-lg font-semibold tracking-wide text-[#E5E5E5]">
              {copy.yourBag}
            </h2>
            <span className="text-xs text-[#9CA3AF] tabular-nums">
              ({itemCount} {itemCount === 1 ? copy.itemSingular : copy.itemPlural})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="w-11 h-11 -mr-2 rounded-full flex items-center justify-center text-[#9CA3AF] hover:text-[#E5E5E5] hover:bg-[#1A1A1A] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#141414] border border-[#2A2A2A] flex items-center justify-center text-[#9CA3AF]">
              <ShoppingBag className="w-6 h-6" strokeWidth={1.5} />
            </div>
            <div className="space-y-1">
              <p className="font-display text-base font-semibold text-[#E5E5E5]">
                {copy.emptyBagTitle}
              </p>
              <p className="text-sm text-[#9CA3AF]">{copy.emptyBagDesc}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onShopNow();
              }}
              className="mt-2 min-h-[44px] px-6 py-2.5 rounded-xl bg-[#E5E5E5] text-[#0A0A0A] text-sm font-semibold hover:bg-white transition-colors cursor-pointer"
            >
              {copy.browseDrop}
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {items.map((item) => {
                const key = `${item.product.id}-${item.variantIndex}`;
                const title = getProductTitle(item.product, lang);
                const variantText = getVariantName(item.product, item.variantIndex, lang);

                return (
                  <div
                    key={key}
                    className="flex gap-3.5 pb-4 border-b border-[#2A2A2A]/70 last:border-b-0"
                  >
                    <button
                      type="button"
                      onClick={() => onZoomImage(item.product.image, title)}
                      aria-label={`${title} — ${copy.tapToZoom}`}
                      className="w-20 shrink-0 rounded-lg overflow-hidden border border-[#2A2A2A] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5E5E5]"
                    >
                      <ProductImage src={item.product.image} alt={title} />
                    </button>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-display text-sm font-semibold text-[#E5E5E5] truncate">
                            {title}
                          </h3>
                          <p className="text-xs text-[#9CA3AF] mt-0.5 truncate">
                            {variantText}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id, item.variantIndex)}
                          aria-label={`Remove ${title}`}
                          className="w-9 h-9 -mt-1 -mr-1 rounded-lg flex items-center justify-center text-[#9CA3AF] hover:text-[#E5E5E5] hover:bg-[#1A1A1A] transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2">
                        <div className="inline-flex items-center border border-[#2A2A2A] rounded-lg bg-[#141414]">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.variantIndex, -1)
                            }
                            aria-label="Decrease quantity"
                            className="w-9 h-9 flex items-center justify-center text-[#E5E5E5] hover:bg-[#202020] rounded-l-lg transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums text-[#E5E5E5]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.variantIndex, 1)
                            }
                            aria-label="Increase quantity"
                            className="w-9 h-9 flex items-center justify-center text-[#E5E5E5] hover:bg-[#202020] rounded-r-lg transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right tabular-nums">
                          <p className="text-sm font-bold text-[#E5E5E5]">
                            {formatINR(item.product.price * item.quantity)}
                          </p>
                          {item.product.mrp > item.product.price && (
                            <p className="text-[11px] text-[#9CA3AF] line-through">
                              {formatINR(item.product.mrp * item.quantity)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="pt-2 space-y-2.5 border-t border-[#2A2A2A]">
                <p className="text-xs uppercase tracking-[0.12em] text-[#9CA3AF] font-medium">
                  {copy.deliveryDetails}
                </p>
                <div className="grid grid-cols-1 gap-2.5">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={copy.namePlaceholder}
                    aria-label={copy.namePlaceholder}
                    className="w-full min-h-[44px] bg-[#141414] border border-[#2A2A2A] rounded-lg px-3.5 py-2.5 text-sm text-[#E5E5E5] placeholder:text-[#9CA3AF]/60 focus:outline-none focus:border-[#E5E5E5] transition-colors"
                  />
                  <input
                    type="text"
                    value={customerLocation}
                    onChange={(e) => setCustomerLocation(e.target.value)}
                    placeholder={copy.locationPlaceholder}
                    aria-label={copy.locationPlaceholder}
                    className="w-full min-h-[44px] bg-[#141414] border border-[#2A2A2A] rounded-lg px-3.5 py-2.5 text-sm text-[#E5E5E5] placeholder:text-[#9CA3AF]/60 focus:outline-none focus:border-[#E5E5E5] transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-[#2A2A2A] bg-[#0A0A0A] space-y-3.5">
              <div className="space-y-1.5 tabular-nums">
                {totalSavings > 0 && (
                  <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
                    <span>{copy.totalMrpSavings}</span>
                    <span>−{formatINR(totalSavings)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#9CA3AF]">
                    {copy.subtotal}
                  </span>
                  <span className="text-xl font-bold text-[#E5E5E5]">
                    {formatINR(subtotal)}
                  </span>
                </div>
              </div>

              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#E5E5E5] text-[#0A0A0A] text-sm font-semibold tracking-wide flex items-center justify-center gap-2 hover:bg-white active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="w-4 h-4 text-[#0A0A0A]" />
                <span>{copy.checkoutWhatsApp}</span>
              </a>

              <p className="text-[11px] text-center text-[#9CA3AF]">
                {copy.whatsappNote}
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
