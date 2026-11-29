"use client";

import { useRef, useState, type ReactNode } from "react";
import { cloudinaryThumb } from "@/lib/cloudinary";

type Props = {
  src: string; // URL Cloudinary d'origine
  alt: string;
  children: ReactNode; // la vignette cliquable
  className?: string;
};

/**
 * Vignette cliquable qui ouvre la photo en grand dans un overlay.
 * <dialog> natif : focus piégé, Échap, retour du focus sur la vignette à la fermeture.
 */
export function ImageLightbox({ src, alt, children, className }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);

  function open() {
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          open();
        }}
        className={`cursor-zoom-in ${className ?? ""}`}
        aria-label={`Agrandir : ${alt}`}
      >
        {children}
      </button>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={alt}
        onClick={(e) => {
          // Clic sur le fond (le <dialog> lui-même, pas son contenu) → fermer
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="lightbox-inner" onClick={(e) => e.target === e.currentTarget && close()}>
          {!loaded ? <div className="lightbox-spinner" aria-hidden /> : null}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cloudinaryThumb(src, 1600)}
            alt={alt}
            decoding="async"
            onLoad={() => setLoaded(true)}
            className="lightbox-img"
            style={{ opacity: loaded ? 1 : 0 }}
          />
          <div className="lightbox-bar">
            <a href={src} target="_blank" rel="noreferrer" className="lightbox-btn">
              Original ↗
            </a>
            <button type="button" onClick={close} className="lightbox-btn" aria-label="Fermer" autoFocus>
              ✕
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
