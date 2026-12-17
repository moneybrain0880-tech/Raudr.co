import { useEffect, useState } from 'react';
import {
  X,
  MessageCircle,
  Send,
  Share2,
  Mail,
  MessageSquare,
  Copy,
  Check,
  Globe,
} from 'lucide-react';
import {
  Language,
  Product,
  UI_COPY,
  formatINR,
  getProductShareText,
  getProductShareUrl,
  getProductTitle,
} from '../data/catalogue';
import { ProductImage } from './ProductImage';

interface ShareModalProps {
  product: Product | null;
  lang: Language;
  onClose: () => void;
  onCopied: () => void;
}

export function ShareModal({ product, lang, onClose, onCopied }: ShareModalProps) {
  const [copiedInline, setCopiedInline] = useState(false);
  const copy = UI_COPY[lang];

  useEffect(() => {
    setCopiedInline(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [product, onClose]);

  if (!product) return null;

  const title = getProductTitle(product, lang);
  const shareUrl = getProductShareUrl(product);
  const shareText = getProductShareText(product, lang);

  const shareChannels = [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      href: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`,
      icon: <MessageCircle className="w-4 h-4 text-[#25D366]" />,
      external: true,
    },
    {
      id: 'telegram',
      label: 'Telegram',
      href: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`,
      icon: <Send className="w-4 h-4 text-[#E5E5E5]" />,
      external: true,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      icon: <Globe className="w-4 h-4 text-[#E5E5E5]" />,
      external: true,
    },
    {
      id: 'twitter',
      label: 'X / Twitter',
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
      icon: <Share2 className="w-4 h-4 text-[#E5E5E5]" />,
      external: true,
    },
    {
      id: 'email',
      label: copy.emailLabel,
      href: `mailto:?subject=${encodeURIComponent(`${title} — RAUDR`)}&body=${encodeURIComponent(`${shareText}\n\n${shareUrl}`)}`,
      icon: <Mail className="w-4 h-4 text-[#E5E5E5]" />,
      external: false,
    },
    {
      id: 'sms',
      label: copy.smsLabel,
      href: `sms:?body=${encodeURIComponent(`${shareText} ${shareUrl}`)}`,
      icon: <MessageSquare className="w-4 h-4 text-[#E5E5E5]" />,
      external: false,
    },
  ];

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = shareUrl;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedInline(true);
      onCopied();
      window.setTimeout(() => setCopiedInline(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-200"
      />

      <div className="relative z-10 w-full max-w-md bg-[#121212] border-t sm:border border-[#2A2A2A] rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#2A2A2A] flex items-center justify-between">
          <h2
            id="share-modal-title"
            className="font-display text-base sm:text-lg font-semibold tracking-wide text-[#E5E5E5]"
          >
            {copy.shareProduct}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="w-10 h-10 -mr-2 rounded-full flex items-center justify-center text-[#9CA3AF] hover:text-[#E5E5E5] hover:bg-[#1A1A1A] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Product Thumbnail + Name + Price */}
          <div className="flex items-center gap-3.5 p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
            <div className="w-14 shrink-0 rounded-lg overflow-hidden border border-[#2A2A2A]">
              <ProductImage
                src={product.image}
                alt={title}
                aspectClass="aspect-[3/4]"
              />
            </div>
            <div className="min-w-0 flex-1 space-y-0.5">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#9CA3AF] tabular-nums">
                {product.sku}
              </p>
              <p className="font-display text-sm font-semibold text-[#E5E5E5] truncate">
                {title}
              </p>
              <p className="text-sm font-bold text-[#E5E5E5] tabular-nums">
                {formatINR(product.price)}
              </p>
            </div>
          </div>

          {/* Share Channel Options */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {shareChannels.map((channel) => (
              <a
                key={channel.id}
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noopener noreferrer' : undefined}
                className="min-h-[46px] px-3 py-2.5 rounded-xl bg-[#141414] border border-[#2A2A2A] hover:bg-[#1B1B1B] hover:border-[#444444] text-xs font-medium text-[#E5E5E5] flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                {channel.icon}
                <span>{channel.label}</span>
              </a>
            ))}
          </div>

          {/* Copy Link Action */}
          <button
            type="button"
            onClick={handleCopyLink}
            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#E5E5E5] text-[#0A0A0A] text-sm font-semibold flex items-center justify-center gap-2 hover:bg-white active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {copiedInline ? (
              <>
                <Check className="w-4 h-4" strokeWidth={2.5} />
                <span>{copy.linkCopied}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>{copy.copyLink}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
