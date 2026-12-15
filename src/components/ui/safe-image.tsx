"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/cn";

interface SafeImageProps {
  /** Path inside /public, e.g. "/images/nit/computer-lab-01.jpg" */
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** "cover" crops to fill (default), "contain" shows the whole image */
  fit?: "cover" | "contain";
  /** Text shown inside the placeholder (defaults to the image path) */
  label?: string;
}

/**
 * Fills its (relative, sized) parent. If the file is missing, shows a clean
 * placeholder with the expected path, so the site never looks broken.
 */
export function SafeImage({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority,
  fit = "cover",
  label,
}: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn("placeholder-pattern absolute inset-0 grid place-items-center", className)}
      >
        <div className="flex max-w-[85%] flex-col items-center gap-2 text-center text-subtle">
          <ImageIcon className="size-6" aria-hidden />
          <span className="break-all text-xs">{label ?? src}</span>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailedSrc(src)}
      className={cn(fit === "contain" ? "object-contain" : "object-cover", className)}
    />
  );
}