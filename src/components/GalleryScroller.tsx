import { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, X } from "lucide-react";

type GalleryItem = { type: "image" | "video"; src: string };

// Loads every gallery-* / community-* file, whatever its extension.
const modules = import.meta.glob("../assets/{gallery,community}-*", {
  eager: true,
  import: "default",
}) as Record<string, string>;

// Display order (file names without extension). Missing files are skipped.
const ORDER = [
  "gallery-1",
  "gallery-2",
  "gallery-3",
  "community-1",
  "community-2",
  "gallery-video",
  "community-4",
  "community-8",
  "community-10",
  "gallery-5",
  "gallery-7",
  "gallery-8",
  "gallery-9",
  "gallery-11",
  "gallery-12",
  "gallery-15",
  "gallery-16",
  "gallery-17",
  "gallery-18",
  "gallery-19",
  "gallery-20",
  "gallery-21",
  "gallery-22",
];

const baseName = (path: string) =>
  (path.split("/").pop() || "").replace(/\.[^.]+$/, "");

const byName: Record<string, GalleryItem> = {};
Object.entries(modules).forEach(([path, src]) => {
  byName[baseName(path)] = {
    type: /\.(mp4|webm|mov)$/i.test(path) ? "video" : "image",
    src,
  };
});

const items: GalleryItem[] = ORDER.map((n) => byName[n]).filter(Boolean);

const SPEED = 60; // pixels per second (auto-scroll speed)

const GalleryScroller = () => {
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const pos = useRef(0); // precise scroll position
  const hovered = useRef(false);
  const dragging = useRef(false);
  const moved = useRef(false);
  const startX = useRef(0);
  const startPos = useRef(0);
  const selectedRef = useRef<GalleryItem | null>(null);

  selectedRef.current = selected;

  // Duplicate for a seamless loop
  const doubled = useMemo(() => [...items, ...items], []);

  // ---------- AUTO SCROLL ----------
  useEffect(() => {
    let raf: number;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const el = scrollRef.current;

      if (el && items.length) {
        const half = el.scrollWidth / 2;
        if (!hovered.current && !dragging.current && !selectedRef.current) {
          pos.current += SPEED * dt;
          if (pos.current >= half) pos.current -= half;
          el.scrollLeft = pos.current;
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Close lightbox with Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // ---------- MANUAL DRAG (mouse + touch) ----------
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const el = scrollRef.current;
    if (!el) return;
    dragging.current = true;
    moved.current = false;
    startX.current = e.clientX;
    startPos.current = el.scrollLeft;
    pos.current = el.scrollLeft;
    setIsDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const el = scrollRef.current;
    if (!dragging.current || !el) return;

    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 5) moved.current = true;

    const half = el.scrollWidth / 2;
    let next = startPos.current - dx;

    // wrap in both directions so it works forward and backward
    if (next >= half) {
      next -= half;
      startPos.current -= half;
    } else if (next < 0) {
      next += half;
      startPos.current += half;
    }

    pos.current = next;
    el.scrollLeft = next;
  };

  const endDrag = () => {
    if (!dragging.current) return;
    dragging.current = false;
    setIsDragging(false);
    // auto-scroll resumes from the new position
    if (scrollRef.current) pos.current = scrollRef.current.scrollLeft;
  };

  const handleItemClick = (item: GalleryItem) => {
    if (!moved.current) setSelected(item); // only a real click opens the photo
  };

  return (
    <>
      <section className="py-12 overflow-hidden">
        <div className="container mx-auto px-4 mb-6">
          <p className="font-mono text-xs text-primary/70 tracking-widest flex items-center gap-2">
            <Camera className="w-3 h-3" /> GALLERY // MOMENTS_CAPTURED
          </p>
        </div>

        <div
          className="relative"
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") hovered.current = true;
          }}
          onPointerLeave={() => {
            hovered.current = false;
            endDrag();
          }}
        >
          {/* Gradient overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          {/* Scroller */}
          <div
            ref={scrollRef}
            className={`flex overflow-x-hidden select-none ${isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
            style={{ touchAction: "pan-y", scrollBehavior: "auto" }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            {doubled.map((item, i) => (
              <div
                key={i}
                className="shrink-0 w-72 h-48 mr-4 rounded-xl overflow-hidden border border-border/50 glass relative group"
                onClick={() => handleItemClick(item)}
              >
                {item.type === "video" ? (
                  <video
                    src={item.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover pointer-events-none"
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={`Gallery ${(i % items.length) + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                    loading="lazy"
                    draggable={false}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox: click outside / X / Esc closes it and the gallery resumes */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-[101]"
              onClick={(e) => {
                e.stopPropagation();
                setSelected(null);
              }}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              className="max-w-[90vw] max-h-[85vh] rounded-2xl overflow-hidden border border-border/30"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              {selected.type === "video" ? (
                <video
                  src={selected.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="max-w-[90vw] max-h-[85vh] object-contain"
                />
              ) : (
                <img
                  src={selected.src}
                  alt="Gallery preview"
                  className="max-w-[90vw] max-h-[85vh] object-contain"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default GalleryScroller;