import Link from 'next/link';
import styles from './page.module.css';
import RegisterForm from '@/app/components/RegisterForm/RegisterForm';

export default function RegisterPage() {
  return (
    <div className={styles.pageContainer}>
      {/* Formulaire */}
      <div className={styles.headerSection}>
       
        <div className={styles.formContainer}>
          <div className={styles.formWrapper}>
          <h1 className={styles.title}>Rejoignez la communauté Kasa </h1>
          <p>Créez votre compte et commencez à voyager autrement : 
            réservez des logements uniques, découvrez de nouvelles destinations 
            et partagez vos propres lieux avec d’autres voyageurs.
          </p>
          {/* Formulaire d'inscription */}
          <RegisterForm />

         
          </div>
        </div>

        <div />
      </div>
      
    </div>
  );
}