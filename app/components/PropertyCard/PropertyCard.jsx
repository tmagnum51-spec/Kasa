import Link from 'next/link';
import styles from './PropertyCard.module.css';

export default function PropertyCard({ property }) {
  return (
    <Link href={`/home/${property.id}`} className={styles.PropertyCard}>
      <div className={styles.PropertyCardPicture}>
        <img src={property.cover} alt={property.title} />
      </div>
      <div className={styles.PropertyCardInfo}>
        <h3 className={styles.PropertyCardTitle}>{property.title}</h3>
        <p className={styles.PropertyCardLocation}>{property.location}</p>
        <p className={styles.PropertyPriceUnit}>
          <span className={styles.PropertyCardPrice}>{property.price_per_night} €</span> par nuit
        </p>
      </div>
    </Link>
  );
}