import Link from "next/link";
import { getPropertyById } from "@/app/service/propertyService";
import styles from "./page.module.css";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"
).replace(/\/+$/, "");

function toImageUrl(path) {
  if (!path) return "";
  return path.startsWith("http")
    ? path
    : `${API_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

export default async function PropertyPage({ params }) {
  const { id } = await params; // Next.js 15+ : params est une Promise
  const property = await getPropertyById(id);

  if (!property) {
    return (
      <main className={styles.page}>
        <Link href="/home" className={styles.backLink}>
          ← Retour aux annonces
        </Link>
        <p>Propriété introuvable.</p>
      </main>
    );
  }

  const host = property.host ?? {};
  const rawPictures = Array.isArray(property.pictures) ? property.pictures : [];
  // Évite de répéter la couverture dans la grille 2x2 et limite à 4 vignettes
  const pictures = rawPictures
    .filter((pic) => pic && pic !== property.cover)
    .slice(0, 4);

  const equipement = Array.isArray(property.equipments) ? property.equipments : [];
  const tags = Array.isArray(property.tags) ? property.tags : [];

  return (
    <main className={styles.page}>
      <header className={styles.topBar}>
        <div className={styles.topBarInner}>
          <Link href="/home" className={styles.backLink}>
            ← Retour aux annonces
          </Link>
        </div>
      </header>
      

      <div className={styles.PropertyHeader}>
        <div className={styles.topSection}>
          <div className={styles.topLeftSection}>
            {property.cover && (
              <img
                className={styles.coverPicture}
                src={toImageUrl(property.cover)}
                alt={property.title}
              />
            )}

            <div className={styles.gallery}>
              {pictures.map((pic, index) => (
                <img
                  key={`${pic}-${index}`}
                  src={toImageUrl(pic)}
                  alt={`${property.title} - photo ${index + 1}`}
                  width={200}
                  height={150}
                />
              ))}
            </div>
          </div>

          <aside className={styles.topRightSection}>
            <h1>Votre hôte</h1>
            <div className={styles.hostDetails}>
              <div className={styles.hostHeaderRow}>
                {host.picture && (
                  <img
                    className={styles.hostPicture}
                    src={toImageUrl(host.picture)}
                    alt={host.name || "Hôte"}
                  />
                )}
                <p className={styles.hostName}>{host.name}</p>
                <span className={styles.ratingBadge}>
                    <svg width="15" height="17" viewBox="0 0 15 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6.41993 0.740832C6.68503 -0.246854 8.08645 -0.246854 8.35156 0.740831L9.3198 4.34812C9.43709 4.7851 9.83316 5.08888 10.2856 5.08888H13.7696C14.6917 5.08888 15.1224 6.23081 14.43 6.83978L11.3032 9.58975C11.0176 9.84097 10.8992 10.2325 10.9978 10.5999L12.1123 14.7517C12.3689 15.7077 11.2293 16.4156 10.486 15.7619L8.04616 13.616C7.66852 13.2839 7.10297 13.2839 6.72533 13.616L4.28546 15.7619C3.5422 16.4156 2.40263 15.7077 2.65923 14.7517L3.77364 10.5999C3.87225 10.2325 3.75388 9.84097 3.46824 9.58975L0.341498 6.83978C-0.350916 6.23081 0.0798023 5.08888 1.00191 5.08888H4.48588C4.93832 5.08888 5.3344 4.7851 5.45169 4.34812L6.41993 0.740832Z" fill="#99331A"/>
                    </svg>
                {property.ratings_count ?? 0}
                </span>
              </div>

              <div className={styles.hostActions}>
                <button type="button" className={styles.emailButton}>
                  Contacter l&apos;hôte
                </button>
                <button type="button" className={styles.messageButton}>
                  Envoyer un message
                </button>
              </div>
            </div>
          </aside>
        </div>

        <div className={styles.bottomSection}>
          <div className={styles.bottomCard}>
            <div className={styles.bottomDetailsSection}>
              <h1>{property.title}</h1>
              <p className={styles.locationText}>{property.location}</p>
              <p className={styles.descriptionText}>{property.description}</p>
            </div>

            {equipement.length > 0 && (
              <div className={styles.equipementSection}>
                <h2 className={styles.sectionTitle}>Équipements</h2>
                <div className={styles.equipementList}>
                  {equipement.map((eq, index) => (
                    <span
                      className={styles.equipementBadge}
                      key={`${eq}-${index}`}
                    >
                      {eq}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {tags.length > 0 && (
              <div>
                <h2 className={styles.sectionTitle}>Catégorie</h2>
                <div className={styles.tagsList}>
                  {tags.map((tag, index) => (
                    <span
                      className={styles.tagsBadge}
                      key={`${tag}-${index}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}