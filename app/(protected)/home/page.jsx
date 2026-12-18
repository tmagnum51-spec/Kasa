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

        <section className={styles.howItWorks}>
          <div className={styles.howItWorksHeader}>
            <h2>Comment ça marche ?</h2>
            <p>
              Que vous partiez pour un week-end improvisé, des vacances en
              famille ou un voyage professionnel, Kasa vous aide à trouver un
              lieu qui vous ressemble.
            </p>
          </div>

          <div className={styles.stepsGrid}>
            <article className={styles.stepCard}>
              <h3>Recherchez</h3>
              <p>
                Entrez votre destination, vos dates et laissez Kasa faire le
                reste
              </p>
            </article>

            <article className={styles.stepCard}>
              <h3>Réservez</h3>
              <p>
                Profitez d’une plateforme sécurisée et de profils d’hôtes
                vérifiés.
              </p>
            </article>

            <article className={styles.stepCard}>
              <h3>Vivez l’expérience</h3>
              <p>
                Installez-vous, profitez de votre séjour, et sentez-vous chez
                vous, partout.
              </p>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}