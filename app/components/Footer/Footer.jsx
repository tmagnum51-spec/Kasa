import Link from 'next/link'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Link href="/" className={styles.logo} aria-label="Kasa Logo">
        <svg width="47" height="54" viewBox="0 0 47 54" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<path d="M44.2764 39.3624L23.7764 51.8624V33.3624L31.2764 17.3624L34.7764 16.3624L44.2764 21.8624V39.3624Z" fill="url(#paint0_linear_8312_482)"/>
<path d="M31.8006 34.9141C31.4957 35.094 31.3086 35.4215 31.3086 35.7755V46.053C31.3086 46.827 32.15 47.3076 32.8166 46.9144L36.1575 44.9441C36.4624 44.7642 36.6495 44.4367 36.6495 44.0827V33.8052C36.6495 33.0312 35.8081 32.5507 35.1415 32.9438L31.8006 34.9141Z" fill="#E64631"/>
<use href="#stroke0_8312_482" fill="url(#paint1_linear_8312_482)"/>
<use href="#stroke0_8312_482" fill="url(#paint2_linear_8312_482)" fillOpacity="0.7"/>
<defs>
<linearGradient id="paint0_linear_8312_482" x1="19.7764" y1="-51.1376" x2="30.7764" y2="32.3624" gradientUnits="userSpaceOnUse">
<stop stopColor="#995236"/>
<stop offset="1" stopColor="#FFE7E4"/>
</linearGradient>
<linearGradient id="paint1_linear_8312_482" x1="25.2766" y1="7.86243" x2="9.27661" y2="45.8624" gradientUnits="userSpaceOnUse">
<stop stopColor="#FF6060"/>
<stop offset="0.112606" stopColor="#F45C5C"/>
<stop offset="0.519027" stopColor="#E65757"/>
<stop offset="0.581214" stopColor="#E96262"/>
<stop offset="0.641094" stopColor="#EE6C6C"/>
<stop offset="1" stopColor="#ED5959"/>
</linearGradient>
<linearGradient id="paint2_linear_8312_482" x1="23.2766" y1="6.36243" x2="12.7766" y2="21.8624" gradientUnits="userSpaceOnUse">
<stop stopColor="#FF7F50"/>
<stop offset="1" stopColor="#E53A1C"/>
</linearGradient>
<path id="stroke0_8312_482" d="M46.0424 22.1231C46.0424 20.7004 45.2867 19.3848 44.0579 18.668L24.1262 7.04087L15.4518 2.01624C13.5326 0.904543 11.0753 1.56665 9.9744 3.49209L0.537493 19.9973C0.185499 20.6129 0.00350426 21.311 0.0101537 22.0202L0.178862 40.012C0.182153 40.363 0.369226 40.6865 0.671762 40.8645L21.4097 53.0645C21.7224 53.2484 22.1101 53.2486 22.4229 53.065L24.1262 52.0654V33.5368L31.8991 19.8148C32.9944 17.8813 35.4557 17.2111 37.3801 18.3225L43.3325 21.7603C43.6418 21.939 43.8323 22.2691 43.8323 22.6263V38.8313C43.8323 39.6043 44.6718 40.085 45.3385 39.6937L45.5485 39.5705C45.8545 39.3909 46.0424 39.0628 46.0424 38.708V22.1231Z"/>
</defs>
</svg>

   

      </Link>
      
      <Link href="/a-propos" className={styles.copyright}>
        © 2025 Kasa. All rights reserved
      </Link>
    </footer>
  );
}