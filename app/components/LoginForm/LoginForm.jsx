"use client"
import { useState } from  'react'
import {useRouter}  from 'next/navigation'
import styles from './LoginForm.module.css';

export default function LoginForm() {
 

const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
const [loading, setLoading] = useState(false);
const router = useRouter();

const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try     {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });
        const data = await response.json();

        if (response.ok) {
            // Rediriger vers la page d'accueil après une connexion réussie
            router.push('/home');
        } else {
            setError(data.message || 'Une erreur est survenue. Veuillez réessayer.');
        }
    } catch (error) {
        setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
        setLoading(false);
    }
};

return (
    
<div className={styles.container}>
    
        <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formTitle}>
                <h1 className={styles.title}> Heureux de vous revoir</h1>
                <p className={styles.subtitle}>Connectez-vous pour retrouver vos réservations, vos annonces et tout ce qui rend vos séjours uniques.</p>
            </div>
            <div className={styles.inputGroup}>
                <label htmlFor="email">Adresse email</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={styles.input}
                />
            </div>
            <div className={styles.inputGroup}>
                <label htmlFor="password">Mot de passe</label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className={styles.input}
                />
            </div>
            {error && 
            <p className={styles.errorMessage}>{error}</p>}
            <button type="submit" disabled={loading} className={styles.submitButton}>
                {loading ? 'Connexion en cours...' : 'Connecter'}
            </button>
            <div className={styles.links}>
            <p>
            <a href="/forgot-password" className={styles.forgotPasswordLink}>
                Mot de passe oublié?
            </a>
            </p>
            <p> <a href="/register" className={styles.registerLink}>Pas encore de compte ? Inscrivez-vous</a></p>
            </div>
    </form>
    
</div>
);
}