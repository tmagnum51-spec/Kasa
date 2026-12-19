"use client";

import { useState } from "react";
import styles from "./PropertyGallery.module.css";
import Carousel from "../Carousel/Carousel";
import { toImageUrl } from "@/app/utils/imageHelper";

export default function PropertyGallery({
  coverUrl = "",
  pictures = [],
  title = "Logement",
  coverClassName = "",
  galleryClassName = "",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [startIndex, setStartIndex] = useState(0);

  const normalizedCover = toImageUrl(coverUrl);
  const normalizedPictures = Array.isArray(pictures)
    ? pictures.map(toImageUrl).filter(Boolean)
    : [];

  const secondaryPictures = normalizedCover
    ? normalizedPictures.filter((pic) => pic !== normalizedCover)
    : normalizedPictures;

  const allPictures = normalizedCover
    ? [normalizedCover, ...secondaryPictures]
    : secondaryPictures;

  if (allPictures.length === 0) return null;

  const openModal = (index) => {
    setStartIndex(index);
    setIsOpen(true);
  };

  return (
    <section className={styles.wrapper} aria-label={`Galerie photos - ${title}`}>
      {Boolean(normalizedCover) && (
        <button
          type="button"
          className={styles.coverButton}
          onClick={() => openModal(0)}
          aria-label={`Ouvrir la galerie sur la photo principale - ${title}`}
        >
          <img
            src={normalizedCover}
            alt=""
            className={`${styles.coverImage} ${coverClassName}`.trim()}
          />
        </button>
      )}

      {secondaryPictures.length > 0 && (
        <div className={`${styles.gallery} ${galleryClassName}`.trim()}>
          {secondaryPictures.slice(0, 4).map((pic, index) => {
            const targetIndex = normalizedCover ? index + 1 : index;
            return (
              <button
                key={`${pic}-${index}`}
                type="button"
                className={styles.thumbButton}
                onClick={() => openModal(targetIndex)}
                aria-label={`Voir la photo ${index + 1} sur ${allPictures.length} - ${title}`}
              >
                <img
                  src={pic}
                  alt=""
                  className={styles.thumbImage}
                />
              </button>
            );
          })}
        </div>
      )}

      {isOpen && (
        <Carousel
          pictures={allPictures}
          title={title}
          initialIndex={startIndex}
          onClose={() => setIsOpen(false)}
        />
      )}
    </section>
  );
}