import styles from "./page.module.css";

export default function Loading() {
  return (
    <main className={styles.page}>
      <div className={styles.skeletonTitle} />
      <div className={styles.grid}>
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className={styles.skeletonCard}>
            <div className={styles.skeletonImage} />
            <div className={styles.skeletonLine} />
            <div className={styles.skeletonLineShort} />
          </div>
        ))}
      </div>
    </main>
  );
}