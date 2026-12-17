"use client"
import { useState } from  'react'
import {useRouter}  from 'next/navigation'
import styles from './RegisterForm.module.css';

export default function RegisterForm() {
 

const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [name, setName] = useState('');
const [surname, setSurname] = useState('');
const [error, setError] = useState('');
const [loading, setLoading] = useState(false);
const [requirements, setRequirements] = useState(false);
const router = useRouter();

const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try     {
        const response = await fetch('/api/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, surname, email, password }),
        });
        const data = await response.json();

        if (response.ok) {
            // Rediriger vers la page d'accueil après une inscription réussie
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
            <div className={styles.inputGroup}>
                <label htmlFor="name">Nom</label>
                <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className={styles.input}
                />
            </div>
            <div className={styles.inputGroup}>
                <label htmlFor="surname">Prénom</label>
                <input
                    type="text"
                    id="surname"
                    value={surname}
                    onChange={(e) => setSurname(e.target.value)}
                    required
                    className={styles.input}
                />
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
                <div className={styles.requirementsCheck}>
                    
                    <input
                        type="checkbox"
                        id="requirements"
                        checked={requirements}
                        onChange={(e) => setRequirements(e.target.checked)}
                        required
                        className={styles.checkbox}
                    />
                    <label 
                    htmlFor="requirements"> J’accepte les conditions générales d’utilisation</label>
                    </div>

                
            </div>
            {error && 
            <p className={styles.errorMessage}>{error}</p>}
            <button type="submit" disabled={loading} className={styles.submitButton}>
                {loading ? 'Inscription en cours...' : 'S\'inscrire'}
            </button>
        
        <p> <a href="/login" className={styles.loginLink}>Déjà membre ? Se connecter</a></p>
    </form>
</div>
);
}