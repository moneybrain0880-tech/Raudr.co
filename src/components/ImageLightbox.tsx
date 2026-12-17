import { useEffect, useRef, useState, type PointerEvent, type TouchEvent, type WheelEvent } from 'react';
import { X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { Language, UI_COPY } from '../data/catalogue';

interface ImageLightboxProps {
  src: string | null;
  alt: string;
  lang: Language;
  onClose: () => void;
}

const MIN_SCALE = 1;
const MAX_SCALE = 3.5;

export function ImageLightbox({ src, alt, lang, onClose }: ImageLightboxProps) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number; originX: number; originY: number } | null>(
    null
  );
  const pinchStartRef = useRef<{ distance: number; initialScale: number } | null>(null);
  const lastTapRef = useRef<number>(0);

  const copy = UI_COPY[lang];

  useEffect(() => {
    if (src) {
      setScale(1);
      setOffset({ x: 0, y: 0 });
    }
  }, [src]);

  useEffect(() => {
    if (!src) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === '+' || e.key === '=') {
        setScale((s) => Math.min(MAX_SCALE, Number((s + 0.5).toFixed(2))));
      }
      if (e.key === '-') {
        setScale((s) => {
          const next = Math.max(MIN_SCALE, Number((s - 0.5).toFixed(2)));
          if (next === 1) setOffset({ x: 0, y: 0 });
          return next;
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [src, onClose]);

  if (!src) return null;

  const clampScale = (next: number) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, next));

  const updateZoom = (nextScale: number) => {
    const clamped = clampScale(Number(nextScale.toFixed(2)));
    setScale(clamped);
    if (clamped <= 1) {
      setOffset({ x: 0, y: 0 });
    }
  };

  const resetView = () => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  };

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    updateZoom(scale + delta);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return; // Handled via touch events for pinch + pan
    if (scale <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      originX: offset.x,
      originY: offset.y,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current || scale <= 1) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setOffset({
      x: dragStartRef.current.originX + dx,
      y: dragStartRef.current.originY + dy,
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleDoubleClick = () => {
    if (scale > 1) {
      resetView();
    } else {
      updateZoom(2.2);
    }
  };

  const getTouchDistance = (touches: React.TouchList) => {
    const [t1, t2] = [touches[0], touches[1]];
    return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      pinchStartRef.current = {
        distance: getTouchDistance(e.touches),
        initialScale: scale,
      };
      dragStartRef.current = null;
      return;
    }

    if (e.touches.length === 1) {
      const now = Date.now();
      if (now - lastTapRef.current < 280) {
        if (scale > 1) {
          resetView();
        } else {
          updateZoom(2.2);
        }
        lastTapRef.current = 0;
        return;
      }
      lastTapRef.current = now;

      if (scale > 1) {
        setIsDragging(true);
        dragStartRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          originX: offset.x,
          originY: offset.y,
        };
      }
    }
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchStartRef.current) {
      const dist = getTouchDistance(e.touches);
      const ratio = dist / pinchStartRef.current.distance;
      updateZoom(pinchStartRef.current.initialScale * ratio);
      return;
    }

    if (e.touches.length === 1 && dragStartRef.current && scale > 1) {
      const dx = e.touches[0].clientX - dragStartRef.current.x;
      const dy = e.touches[0].clientY - dragStartRef.current.y;
      setOffset({
        x: dragStartRef.current.originX + dx,
        y: dragStartRef.current.originY + dy,
      });
    }
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length < 2) {
      pinchStartRef.current = null;
    }
    if (e.touches.length === 0) {
      setIsDragging(false);
      dragStartRef.current = null;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-[70] bg-black/95 backdrop-blur-md flex flex-col select-none"
    >
      {/* Top Toolbar */}
      <div className="relative z-20 flex items-center justify-between gap-3 px-4 py-3 border-b border-[#2A2A2A]/80 bg-[#0A0A0A]/80">
        <p className="font-display text-sm sm:text-base font-semibold text-[#E5E5E5] truncate">
          {alt}
        </p>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => updateZoom(scale - 0.5)}
            disabled={scale <= MIN_SCALE}
            aria-label={copy.zoomOut}
            className="w-10 h-10 rounded-lg border border-[#2A2A2A] bg-[#141414] text-[#E5E5E5] flex items-center justify-center hover:bg-[#1E1E1E] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <span className="min-w-[48px] text-center text-xs font-semibold tabular-nums text-[#E5E5E5]">
            {Math.round(scale * 100)}%
          </span>

          <button
            type="button"
            onClick={() => updateZoom(scale + 0.5)}
            disabled={scale >= MAX_SCALE}
            aria-label={copy.zoomIn}
            className="w-10 h-10 rounded-lg border border-[#2A2A2A] bg-[#141414] text-[#E5E5E5] flex items-center justify-center hover:bg-[#1E1E1E] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          {scale > 1 && (
            <button
              type="button"
              onClick={resetView}
              aria-label={copy.resetZoom}
              className="h-10 px-2.5 rounded-lg border border-[#2A2A2A] bg-[#141414] text-[#E5E5E5] text-xs font-medium flex items-center gap-1 hover:bg-[#1E1E1E] cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{copy.resetZoom}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="w-10 h-10 ml-1 rounded-lg border border-[#2A2A2A] bg-[#141414] text-[#E5E5E5] flex items-center justify-center hover:bg-[#E5E5E5] hover:text-[#0A0A0A] cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Interactive Zoom Viewport */}
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget && scale <= 1) onClose();
        }}
        onWheel={handleWheel}
        onDoubleClick={handleDoubleClick}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={`flex-1 relative overflow-hidden flex items-center justify-center touch-none ${
          scale > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
        }`}
      >
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          draggable={false}
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
            transition: isDragging ? 'none' : 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="max-w-[94vw] max-h-[82vh] w-auto h-auto object-contain rounded-lg shadow-2xl pointer-events-none"
        />
      </div>

      {/* Bottom Hint */}
      <div className="relative z-20 px-4 py-2.5 text-center border-t border-[#2A2A2A]/60 bg-[#0A0A0A]/80">
        <p className="text-[11px] sm:text-xs text-[#9CA3AF]">{copy.zoomHint}</p>
      </div>
    </div>
  );
}
