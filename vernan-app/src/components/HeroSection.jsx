import React from 'react';
import styles from './HeroSection.module.css';
import actualLogo from '../assets/logo.png'; 

const HeroSection = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.logoContainer}>
        <img 
          src={actualLogo}
          alt="Varnan Films Logo" 
          className={styles.logoGraphic} 
        />
      </div>
      <div className={styles.textContainer}>
        <h1 className={styles.title}>
          Varnan is where stories find their voice and form
        </h1>
        <h3 className={styles.subtitle}>
          Films . Brands . Art
        </h3>
        <p className={styles.bodyText}>
          Since 2009, V've been telling stories - stories of people,
          their journeys, and the places that shape them.
          Some begin in polished boardrooms, others in humble
          village squares. But every story starts the same way - by
          listening with intention. V believes it takes trust, patience,
          and an eye for the unseen to capture what truly matters.
          V doesn't just tell stories - V honors them.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;