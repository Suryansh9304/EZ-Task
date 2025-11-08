import React, { useState } from 'react';
import styles from './Header.module.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.navContainer}>
        <div className={styles.logo}>Varnan</div> 

        <div className={styles.rightNavWrapper}>
          <nav className={`${styles.navMenu} ${isMenuOpen ? styles.navMenuOpen : ''}`}>
            <a href="#services" className={styles.navLink}>Services</a>
            <a href="#stories" className={styles.navLink}>Their Stories</a>
            <a href="#our-story" className={styles.navLink}>Our Story</a>
            <a href="#varnan" className={styles.navLink}>Varnan</a>
          </nav>

          <div className={styles.navRight}>
            <button className={styles.ctaButton}>Let's Talk</button>
            <div className={styles.hamburger} onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <div></div>
              <div></div>
              <div></div>
            </div>
          </div>
        </div> 
      </div>
    </header>
  );
};

export default Header;