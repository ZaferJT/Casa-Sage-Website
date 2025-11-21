'use client';

import { useState, useEffect } from 'react';

interface ImageGalleryProps {
  images: string[];
  showAll?: boolean;
}

export default function ImageGallery({ images, showAll = false }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [displayImages, setDisplayImages] = useState<string[]>([]);

  useEffect(() => {
    if (showAll) {
      setDisplayImages(images);
    } else {
      // Show main image (25.jpg) first, then rest below
      setDisplayImages(images);
    }
  }, [images, showAll]);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const showPrev = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + images.length) % images.length);
    }
  };

  const showNext = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % images.length);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return;
      if (e.key === 'Escape') {
        setSelectedImage(null);
        document.body.style.overflow = 'auto';
      }
      if (e.key === 'ArrowLeft') {
        setSelectedImage((selectedImage - 1 + images.length) % images.length);
      }
      if (e.key === 'ArrowRight') {
        setSelectedImage((selectedImage + 1) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, images.length]);

  if (displayImages.length === 0) return null;

  // Hero section - main image (25.jpg) on top, rest below
  const mainImage = showAll ? null : images[0]; // 25.jpg
  const otherImages = showAll ? images : images.slice(1);

  return (
    <>
      {showAll ? (
        // Full gallery view - grid layout
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {displayImages.map((img, index) => {
            const actualIndex = images.indexOf(img);
            return (
              <div
                key={img}
                className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
                onClick={() => openLightbox(actualIndex)}
              >
                <img
                  src={`/images/etiwanda/${img}`}
                  alt={`Property image ${actualIndex + 1}`}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading={index < 8 ? 'eager' : 'lazy'}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2 h-[500px]">
          {/* Main large image on the left - takes full height */}
          {mainImage && (
            <div
              className="relative rounded-xl overflow-hidden cursor-pointer group"
              onClick={() => openLightbox(0)}
            >
              <img
                src={`/images/etiwanda/${mainImage}`}
                alt="Main property image"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="eager"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            </div>
          )}

          {/* Vertical stack of smaller images on the right */}
          {otherImages.length > 0 && (
            <div className="flex flex-col gap-2 h-full">
              {otherImages.slice(0, 4).map((img, index) => {
                const actualIndex = images.indexOf(img);
                const isLast = index === 3 && otherImages.length > 4;
                return (
                  <div
                    key={img}
                    className="relative flex-1 rounded-xl overflow-hidden cursor-pointer group"
                    onClick={() => isLast ? document.getElementById('full-gallery')?.scrollIntoView({ behavior: 'smooth' }) : openLightbox(actualIndex)}
                  >
                    <img
                      src={`/images/etiwanda/${img}`}
                      alt={`Property image ${actualIndex + 1}`}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading={index < 2 ? 'eager' : 'lazy'}
                    />
                    {isLast && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 group-hover:bg-black/50 transition-colors">
                        <svg className="w-6 h-6 mb-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                        </svg>
                        <p className="text-sm font-semibold text-white">Show all photos</p>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            className="absolute top-4 right-4 text-white text-4xl hover:scale-110 transition-transform z-10"
            aria-label="Close"
          >
            ×
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-4 text-white text-5xl hover:scale-110 transition-transform z-10"
            aria-label="Previous"
          >
            ‹
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-4 text-white text-5xl hover:scale-110 transition-transform z-10"
            aria-label="Next"
          >
            ›
          </button>
          <div
            className="relative max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={`/images/etiwanda/${images[selectedImage]}`}
              alt={`Property image ${selectedImage + 1}`}
              className="max-w-full max-h-[90vh] object-contain"
            />
          </div>
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white text-sm bg-black/50 px-4 py-2 rounded-full">
            {selectedImage + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}

