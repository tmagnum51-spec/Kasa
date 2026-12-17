import Link from 'next/link';
import styles from './page.module.css';
import LoginForm from '@/app/components/LoginForm/LoginForm';

export default function LoginPage() {
  return (
    <div className={styles.pageContainer}>
      {/* Formulaire */}
      <div className={styles.headerSection}>
       
        <div className={styles.formContainer}>
          
          
          {/* Formulaire de connexion */}
          <LoginForm />

          
          </div>
        

        <div />
      </div>

    </div>
  );
}