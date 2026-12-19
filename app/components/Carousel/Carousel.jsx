"use client";

import { useEffect, useState } from "react";
import styles from "./Carousel.module.css";

export default function Carousel({
  pictures = [],
  title = "Logement",
  initialIndex = 0,
  onClose,
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    if (!onClose) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => (prev === 0 ? pictures.length - 1 : prev - 1));
      }
      if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev === pictures.length - 1 ? 0 : prev + 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, pictures.length]);

  if (!Array.isArray(pictures) || pictures.length === 0) return null;

  const total = pictures.length;
  const hasMultiple = total > 1;

  const goPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  return (
    <div
      className={onClose ? styles.backdrop : styles.carousel}
      onClick={onClose ? onClose : undefined}
      role={onClose ? "dialog" : undefined}
      aria-modal={onClose ? "true" : undefined}
    >
      <div
        className={styles.carousel}
        onClick={(e) => e.stopPropagation()}
      >
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className={styles.closeButton}
            aria-label="Fermer le carrousel"
          >
            ×
          </button>
        )}

        {hasMultiple && (
          <button
            type="button"
            onClick={goPrev}
            className={`${styles.arrow} ${styles.arrowLeft}`}
            aria-label="Image précédente"
          >
            ‹
          </button>
        )}

        <img
          src={pictures[currentIndex]}
          alt={`${title} - photo ${currentIndex + 1}`}
          className={styles.image}
        />

        {hasMultiple && (
          <button
            type="button"
            onClick={goNext}
            className={`${styles.arrow} ${styles.arrowRight}`}
            aria-label="Image suivante"
          >
            ›
          </button>
        )}

        {hasMultiple && (
          <span className={styles.counter}>
            {currentIndex + 1} / {total}
          </span>
        )}
      </div>
    </div>
  );
}