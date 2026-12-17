import Image from "next/image";
import styles from "./page.module.css";
import { fetchAllProperties } from "@/app/service/propertyService";
import PropertyCard from "@/app/components/PropertyCard/PropertyCard";

export default async function Home() {
  const properties = await fetchAllProperties();
  const list = Array.isArray(properties) ? properties : [];

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.HeaderSection}>
          <div className={styles.introText}>
            <h1>Chez vous, partout et ailleurs</h1>
            <p>
              Avec Kasa, vivez des séjours uniques dans des hébergements
              chaleureux, sélectionnés avec soin par nos hôtes.
            </p>
          </div>
          <div className={styles.headerPicture}>
            <Image
              src="/assets/img/homeHeader.png"
              alt="Hébergement"
              width={1040}
              height={460}
            />
          </div>
        </div>

        <div className={styles.PropertyGrid}>
          {list.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </main>
    </div>
  );
}