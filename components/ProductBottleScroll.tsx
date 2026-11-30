'use client';

import { useEffect, useRef, useState } from 'react';
import { useScroll } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { tharaProduct } from '@/data/products';
import ProductTextOverlays from './ProductTextOverlays';

gsap.registerPlugin(ScrollTrigger);

export default function ProductBottleScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef<number>(0);
  const targetFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);

  const [hasSequenceError, setHasSequenceError] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);

  const totalFrames = tharaProduct.frameCount;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Preload image sequence
  useEffect(() => {
    let isMounted = true;
    const loadedImages: (HTMLImageElement | null)[] = new Array(totalFrames).fill(null);
    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      const frameNum = i + 1;
      img.src = `${tharaProduct.folderPath}/${frameNum}.${tharaProduct.frameExtension}`;

      img.onload = () => {
        if (!isMounted) return;
        loadedImages[i] = img;
        imagesRef.current[i] = img;
        lastDrawnFrameRef.current = -1;
        successCount += 1;
        setLoadedCount(successCount);
      };

      img.onerror = () => {
        if (!isMounted) return;
        errorCount += 1;
        if (errorCount === totalFrames) {
          setHasSequenceError(true);
        }
      };
    }

    return () => {
      isMounted = false;
    };
  }, [totalFrames]);

  // Scrub 360° frame sequence via GSAP ScrollTrigger
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
        onUpdate: (self) => {
          const clamped = Math.max(0, Math.min(1, self.progress));
          targetFrameRef.current = clamped * (totalFrames - 1);
        },
      });
    }, container);

    return () => ctx.revert();
  }, [totalFrames]);

  // Canvas resize + smooth rAF render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawnFrameRef.current = -1;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const drawFrame = (frameIndex: number) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      // Find nearest loaded image if current frame isn't ready yet
      let img = imagesRef.current[frameIndex];
      if (!img) {
        for (let offset = 1; offset < totalFrames; offset++) {
          const prev = imagesRef.current[frameIndex - offset];
          if (prev) {
            img = prev;
            break;
          }
          const next = imagesRef.current[frameIndex + offset];
          if (next) {
            img = next;
            break;
          }
        }
      }

      if (!img) return;

      // Contain scaling while keeping T-shirt visually dominant across mobile, tablet, and desktop
      const imgAspect = img.naturalWidth / img.naturalHeight || 16 / 9;
      const canvasAspect = width / height;
      const isPortrait = canvasAspect < 1;

      let drawWidth = width;
      let drawHeight = height;

      if (canvasAspect > imgAspect) {
        drawHeight = height;
        drawWidth = height * imgAspect;
      } else if (isPortrait) {
        // On mobile/tablet portrait, zoom slightly so the centered T-shirt fills the frame nicely
        drawWidth = width * 1.35;
        drawHeight = drawWidth / imgAspect;
      } else {
        drawWidth = width;
        drawHeight = width / imgAspect;
      }

      const x = (width - drawWidth) / 2;
      const y = isPortrait ? (height - drawHeight) * 0.38 : (height - drawHeight) / 2;

      ctx.drawImage(img, x, y, drawWidth, drawHeight);
    };

    const render = () => {
      // Smoothly interpolate toward target frame
      const diff = targetFrameRef.current - currentFrameRef.current;
      currentFrameRef.current += diff * 0.16;

      const frameIdx = Math.max(
        0,
        Math.min(totalFrames - 1, Math.round(currentFrameRef.current))
      );
      if (frameIdx !== lastDrawnFrameRef.current) {
        drawFrame(frameIdx);
        lastDrawnFrameRef.current = frameIdx;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [totalFrames]);

  return (
    <section
      id="scrollytelling"
      ref={containerRef}
      className="relative h-[360vh] w-full bg-luxury-black md:h-[440vh] lg:h-[500vh]"
      aria-label="THARA TEX 360-degree product scrollytelling"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-luxury-black">
        {/* Ambient Studio Glow */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(169, 67, 25, 0.2) 0%, rgba(5, 5, 5, 0.96) 72%)',
          }}
        />

        {/* Canvas or Graceful Fallback */}
        {!hasSequenceError ? (
          <canvas
            ref={canvasRef}
            className="relative z-10 block h-full w-full"
            aria-label="Rotating 3D showcase of THARA TEX burnt-orange 100% cotton T-shirt"
          />
        ) : (
          <div className="relative z-10 flex h-full w-full items-center justify-center p-6">
            <img
              src={tharaProduct.heroImage}
              alt="THARA TEX 200 GSM 100% Pure Cotton T-Shirt"
              className="max-h-[82vh] w-auto rounded-none object-contain shadow-2xl"
            />
          </div>
        )}

        {/* Subtle Sequence Progress Indicator */}
        {loadedCount > 0 && loadedCount < totalFrames && (
          <div className="pointer-events-none absolute bottom-4 right-6 z-30 text-[10px] uppercase tracking-[0.25em] text-cream/40">
            360° Frame Buffer {Math.round((loadedCount / totalFrames) * 100)}%
          </div>
        )}

        {/* Seamless Top & Bottom Gradient Bridges */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-20 bg-gradient-to-b from-luxury-black/80 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-luxury-black/80 to-transparent" />

        {/* Cinematic Scroll-Controlled Overlays */}
        <ProductTextOverlays scrollYProgress={scrollYProgress} />
      </div>
    </section>
  );
}
