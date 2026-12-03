"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { MediaItemRecord } from "@/db/schema";

export function GalleryShowcase({ items }: { items: MediaItemRecord[] }) {
  const imageItems = items.filter((i) => i.type === "image");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % imageItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + imageItems.length) % imageItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, imageItems.length]);

  const activePhoto = activeIndex !== null ? imageItems[activeIndex] : null;

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const imgIdx =
            item.type === "image"
              ? imageItems.findIndex((x) => x.id === item.id)
              : -1;

          return (
            <div
              key={item.id}
              className="rose-glass-card group overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:border-[#be185d]/30"
            >
              {item.type === "video" ? (
                <div className="aspect-video w-full bg-[#360717]">
                  <iframe
                    src={item.url}
                    title={item.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveIndex(imgIdx)}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-[#fce7f3] text-left"
                >
                  <Image
                    src={item.url}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#6b1031]/80 text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>
              )}

              <div className="p-5">
                <h3 className="font-semibold text-[#470a22]">{item.title}</h3>
                {item.caption && (
                  <p className="mt-1 text-xs text-[#7c485c]">{item.caption}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Frosted Velvet Photo Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#320515]/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#f9a8d4]/30 bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#520b23]/80 text-white backdrop-blur-sm transition hover:bg-[#6b1031]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-[#240410]">
              <Image
                src={activePhoto.url}
                alt={activePhoto.title}
                fill
                className="object-contain"
              />
            </div>

            <div className="flex flex-col items-start justify-between gap-3 bg-[#fff8fb] px-4 py-4 sm:flex-row sm:items-center sm:px-6">
              <div className="min-w-0">
                <p className="break-words font-semibold text-[#4b0920]">
                  {activePhoto.title}
                </p>
                {activePhoto.caption && (
                  <p className="break-words text-xs text-[#7c485c]">
                    {activePhoto.caption}
                  </p>
                )}
              </div>

              {imageItems.length > 1 && (
                <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + imageItems.length) % imageItems.length
                      )
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#9d174d]/20 bg-white text-[#6b1031] transition hover:bg-[#fce7f3]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % imageItems.length
                      )
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#9d174d]/20 bg-white text-[#6b1031] transition hover:bg-[#fce7f3]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
