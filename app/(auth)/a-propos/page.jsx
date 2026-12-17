import styles from './page.module.css';

export default function AboutPage() {
  return (
    <div className={styles.pageContainer}>
        <div className={styles.container}>
            <div className={styles.introTextContainer}>
                <h1>À propos</h1>
                <p>Chez Kasa, nous croyons que chaque voyage mérite un lieu unique où se sentir bien.</p>
                <p>Depuis notre création, nous mettons en relation des voyageurs en quête d’authenticité avec des 
                    hôtes passionnés qui aiment partager leur région et leurs bonnes adresses.</p>
            </div>
            <div className={styles.introPictureContainer}>
                <img src="/assets/img/about.png" 
                alt="Image illustrative de la page à propos" 
                className={styles.introPicture} 
                aria-label="Image illustrative de la page à propos" />
            </div>
            <div className={styles.missionContainer}>
                <div className={styles.leftSection}>
                    <h2>Notre mission est simple :</h2>
                    <ul>
                        <li>Offrir une plateforme fiable et simple d’utilisation</li>
                        <li>Proposer des hébergements variés et de qualité</li>
                        <li>Favoriser des échanges humains et chaleureux entre hôtes et voyageurs</li>
                    </ul>
                    <p>Que vous cherchiez un appartement cosy en centre-ville, une maison en bord de mer ou un chalet à la montagne, 
                        Kasa vous accompagne pour que chaque séjour devienne un souvenir inoubliable.</p>

                </div>
                <div className={styles.rightSection}>
                    <img src="/assets/img/mission.png" 
                    alt="Image illustrative de la mission de Kasa" 
                    className={styles.missionPicture} 
                    aria-label="Image illustrative de la mission de Kasa" />
                </div>
            </div>
        </div>
    </div>
  );
}