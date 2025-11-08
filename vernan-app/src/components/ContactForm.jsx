import React, { useState } from 'react';
import styles from './ContactForm.module.css';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  const API_URL = 'https://vernanbackend.ezlab.in/api/contact-us/';

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return; 
    }

    setStatus('Submitting...');
    setErrors({});
    
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) { 
        setStatus('Form Submitted'); 
        setFormData({ name: '', email: '', phone: '', message: '' }); 
      } else {
      
        const errorData = await response.json();
        console.error('Server error:', errorData);
        setStatus('Submission failed. Please try again.');
      }
      
    } catch (error) {
      
      console.error('Network error:', error);
      setStatus('Network error. Please check your connection.');
    }
  };

  return (
    <section className={styles.formSection}>
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        
        <div className={styles.formGroup}>
          <label htmlFor="name">Name</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? styles.inputError : ''}
          />
          {errors.name && <span className={styles.errorText}>{errors.name}</span>}
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="email">Email</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? styles.inputError : ''}
          />
          {errors.email && <span className={styles.errorText}>{errors.errorText}</span>}
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="phone">Phone</label>
          <input 
            type="tel" 
            id="phone" 
            name="phone" 
            value={formData.phone}
            onChange={handleChange}
            className={errors.phone ? styles.inputError : ''}
          />
          {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="message">Message</label>
          <textarea 
            id="message" 
            name="message" 
            rows="5"
            value={formData.message}
            onChange={handleChange}
            className={errors.message ? styles.inputError : ''}
          ></textarea>
          {errors.message && <span className={styles.errorText}>{errors.message}</span>}
        </div>
        
        <button type="submit" className={styles.submitButton}>
          Submit
        </button>
        {status && (
          <p className={
            status === 'Form Submitted' 
              ? styles.statusSuccess 
              : styles.statusError
          }>
            {status}
          </p>
        )}
        
      </form>
    </section>
  );
};

export default ContactForm;