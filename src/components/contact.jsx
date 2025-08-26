//   import React, { useState, useEffect, useRef } from 'react';

// const ContactPage = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     subject: '',
//     message: ''
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitStatus, setSubmitStatus] = useState('');
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
//   const [activeCard, setActiveCard] = useState(null);

//   // Refs for scroll reveal
//   const titleRef = useRef(null);
//   const subtitleRef = useRef(null);
//   const cardsRef = useRef(null);
//   const emailButtonRef = useRef(null);
//   const formRef = useRef(null);

//   // Mouse tracking for interactive elements
//   useEffect(() => {
//     const handleMouseMove = (e) => {
//       setMousePosition({ x: e.clientX, y: e.clientY });
//     };

//     window.addEventListener('mousemove', handleMouseMove);
//     return () => window.removeEventListener('mousemove', handleMouseMove);
//   }, []);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = async () => {
//     if (!formData.name || !formData.email || !formData.message) {
//       setSubmitStatus('Please fill in all required fields.');
//       return;
//     }
    
//     setIsSubmitting(true);
    
//     try {
//       const subject = encodeURIComponent(formData.subject || 'Portfolio Contact Form');
//       const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
//       const mailtoLink = `mailto:jyothimamidipalli22@gmail.com?subject=${subject}&body=${body}`;
      
//       window.location.href = mailtoLink;
      
//       setSubmitStatus('Opening your email client...');
//       setFormData({ name: '', email: '', subject: '', message: '' });
      
//       setTimeout(() => setSubmitStatus(''), 3000);
//     } catch (error) {
//       setSubmitStatus('Error opening email client. Please try again.');
//     }
    
//     setIsSubmitting(false);
//   };

//   // Scroll reveal effect
//   useEffect(() => {
//     const observerOptions = {
//       threshold: 0.1,
//       rootMargin: '0px 0px -50px 0px'
//     };

//     const observer = new IntersectionObserver((entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add('reveal-active');
//         }
//       });
//     }, observerOptions);

//     const elements = [titleRef.current, subtitleRef.current, cardsRef.current, emailButtonRef.current, formRef.current];
//     elements.forEach(el => {
//       if (el) observer.observe(el);
//     });

//     return () => observer.disconnect();
//   }, []);

//   const contactMethods = [
//     {
//       icon: '💼',
//       title: 'Professional Projects',
//       description: 'Ready to collaborate on your next big project?',
//       action: 'Let\'s Build Together'
//     },
//     {
//       icon: '🚀',
//       title: 'Startup Ventures',
//       description: 'Looking for a tech co-founder or developer?',
//       action: 'Join the Journey'
//     },
//     {
//       icon: '💡',
//       title: 'Consulting & Advice',
//       description: 'Need technical guidance or mentorship?',
//       action: 'Get Expert Help'
//     },
//     {
//       icon: '🎯',
//       title: 'Freelance Work',
//       description: 'Have a specific project in mind?',
//       action: 'Hire Me Now'
//     }
//   ];

//   const styles = {
//     container: {
//       fontFamily: '"Inter", "Segoe UI", sans-serif',
//       background: 'linear-gradient(135deg, #0f1419 0%, #1e2a3a 30%, #2a3f5f 70%, #3b5998 100%)',
//       color: '#ffffff',
//       minHeight: '100vh',
//       overflowX: 'hidden',
//       position: 'relative'
//     },

//     // Animated background
//     backgroundOverlay: {
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       bottom: 0,
//       background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 89, 152, 0.1) 0%, transparent 50%)`,
//       pointerEvents: 'none',
//       transition: 'background 0.3s ease'
//     },

//     // Main content
//     main: {
//       paddingTop: '40px',
//       paddingBottom: '60px',
//       position: 'relative',
//       zIndex: 2
//     },

//     heroSection: {
//       textAlign: 'center',
//       marginBottom: '40px',
//       padding: '0 15px'
//     },

//     title: {
//       fontSize: '4.5rem',
//       fontWeight: '800',
//       marginBottom: '15px',
//       background: 'linear-gradient(135deg, #64b5f6, #42a5f5, #2196f3)',
//       WebkitBackgroundClip: 'text',
//       WebkitTextFillColor: 'transparent',
//       backgroundClip: 'text',
//       opacity: 0,
//       transform: 'translateY(50px)',
//       transition: 'all 1s ease',
//       letterSpacing: '-2px',
//       lineHeight: '1.1'
//     },

//     subtitle: {
//       fontSize: '1.3rem',
//       color: '#90caf9',
//       marginBottom: '12px',
//       fontWeight: '600',
//       opacity: 0,
//       transform: 'translateY(30px)',
//       transition: 'all 0.8s ease 0.2s'
//     },

//     description: {
//       fontSize: '1.1rem',
//       color: '#b3d9ff',
//       maxWidth: '600px',
//       margin: '0 auto',
//       lineHeight: '1.6',
//       opacity: 0,
//       transform: 'translateY(30px)',
//       transition: 'all 0.8s ease 0.4s'
//     },

//     // Contact method cards
//     cardsSection: {
//       maxWidth: '1200px',
//       margin: '0 auto 50px',
//       padding: '0 15px',
//       opacity: 0,
//       transform: 'translateY(50px)',
//       transition: 'all 0.8s ease 0.6s'
//     },

//     cardsGrid: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
//       gap: '20px',
//       marginBottom: '40px'
//     },

//     card: {
//       background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.1), rgba(25, 118, 210, 0.05))',
//       border: '1px solid rgba(100, 181, 246, 0.2)',
//       borderRadius: '20px',
//       padding: '25px 20px',
//       textAlign: 'center',
//       cursor: 'pointer',
//       transition: 'all 0.3s ease',
//       backdropFilter: 'blur(10px)',
//       position: 'relative',
//       overflow: 'hidden'
//     },

//     cardIcon: {
//       fontSize: '2.5rem',
//       marginBottom: '15px',
//       display: 'block'
//     },

//     cardTitle: {
//       fontSize: '1.2rem',
//       fontWeight: '700',
//       color: '#64b5f6',
//       marginBottom: '12px'
//     },

//     cardDescription: {
//       fontSize: '0.95rem',
//       color: '#b3d9ff',
//       marginBottom: '20px',
//       lineHeight: '1.5'
//     },

//     cardAction: {
//       background: 'linear-gradient(135deg, #2196f3, #1976d2)',
//       color: '#ffffff',
//       padding: '10px 20px',
//       borderRadius: '25px',
//       border: 'none',
//       fontSize: '0.85rem',
//       fontWeight: '600',
//       cursor: 'pointer',
//       transition: 'all 0.3s ease',
//       textTransform: 'uppercase',
//       letterSpacing: '0.5px'
//     },

//     // Email button
//     emailSection: {
//       textAlign: 'center',
//       marginBottom: '50px',
//       opacity: 0,
//       transform: 'translateY(30px)',
//       transition: 'all 0.8s ease 0.8s',
//       padding: '0 15px'
//     },

//     emailButton: {
//       display: 'inline-flex',
//       alignItems: 'center',
//       gap: '12px',
//       background: 'linear-gradient(135deg, #1976d2, #1565c0)',
//       color: '#ffffff',
//       padding: '16px 32px',
//       borderRadius: '50px',
//       textDecoration: 'none',
//       fontSize: '1rem',
//       fontWeight: '600',
//       transition: 'all 0.3s ease',
//       cursor: 'pointer',
//       border: 'none',
//       boxShadow: '0 8px 32px rgba(25, 118, 210, 0.3)',
//       position: 'relative',
//       overflow: 'hidden',
//       maxWidth: '100%',
//       wordBreak: 'break-all'
//     },

//     emailIcon: {
//       width: '20px',
//       height: '20px',
//       fill: 'currentColor',
//       flexShrink: 0
//     },

//     // Form section
//     formSection: {
//       maxWidth: '700px',
//       margin: '0 auto',
//       padding: '0 15px',
//       opacity: 0,
//       transform: 'translateY(50px)',
//       transition: 'all 0.8s ease 1s'
//     },

//     formTitle: {
//       fontSize: '2.2rem',
//       fontWeight: '700',
//       marginBottom: '15px',
//       color: '#64b5f6',
//       textAlign: 'center'
//     },

//     formSubtitle: {
//       fontSize: '1rem',
//       color: '#b3d9ff',
//       textAlign: 'center',
//       marginBottom: '40px'
//     },

//     form: {
//       display: 'grid',
//       gap: '20px'
//     },

//     inputRow: {
//       display: 'grid',
//       gridTemplateColumns: '1fr 1fr',
//       gap: '15px'
//     },

//     inputGroup: {
//       position: 'relative'
//     },

//     label: {
//       display: 'block',
//       fontSize: '0.85rem',
//       fontWeight: '600',
//       color: '#90caf9',
//       marginBottom: '6px',
//       textTransform: 'uppercase',
//       letterSpacing: '0.5px'
//     },

//     input: {
//       width: '100%',
//       padding: '14px 16px',
//       fontSize: '0.95rem',
//       background: 'rgba(100, 181, 246, 0.1)',
//       border: '2px solid rgba(100, 181, 246, 0.2)',
//       borderRadius: '12px',
//       color: '#ffffff',
//       outline: 'none',
//       transition: 'all 0.3s ease',
//       backdropFilter: 'blur(10px)',
//       boxSizing: 'border-box'
//     },

//     textarea: {
//       width: '100%',
//       padding: '14px 16px',
//       fontSize: '0.95rem',
//       background: 'rgba(100, 181, 246, 0.1)',
//       border: '2px solid rgba(100, 181, 246, 0.2)',
//       borderRadius: '12px',
//       color: '#ffffff',
//       outline: 'none',
//       transition: 'all 0.3s ease',
//       backdropFilter: 'blur(10px)',
//       minHeight: '100px',
//       resize: 'vertical',
//       fontFamily: 'inherit',
//       boxSizing: 'border-box'
//     },

//     submitButton: {
//       justifySelf: 'center',
//       background: 'linear-gradient(135deg, #1976d2, #1565c0)',
//       color: '#ffffff',
//       padding: '16px 40px',
//       fontSize: '1rem',
//       fontWeight: '700',
//       border: 'none',
//       borderRadius: '50px',
//       cursor: 'pointer',
//       transition: 'all 0.3s ease',
//       textTransform: 'uppercase',
//       letterSpacing: '1px',
//       boxShadow: '0 8px 32px rgba(25, 118, 210, 0.3)'
//     },

//     statusMessage: {
//       textAlign: 'center',
//       padding: '12px',
//       borderRadius: '12px',
//       fontSize: '0.9rem',
//       fontWeight: '500'
//     },

//     successMessage: {
//       background: 'rgba(76, 175, 80, 0.2)',
//       border: '1px solid #4caf50',
//       color: '#4caf50'
//     },

//     errorMessage: {
//       background: 'rgba(244, 67, 54, 0.2)',
//       border: '1px solid #f44336',
//       color: '#f44336'
//     }
//   };

//   return (
//     <div style={styles.container} id="contact">
//       <div style={styles.backgroundOverlay}></div>
      
//       <main style={styles.main}>
//         {/* Hero Section */}
//         <section style={styles.heroSection}>
//           <h1 
//             ref={titleRef}
//             style={styles.title}
//             className="reveal-element"
//           >
//             Let's Connect
//           </h1>
          
//           {/* <div ref={subtitleRef} className="reveal-element">
//             <p style={styles.subtitle}>Ready to bring your ideas to life?</p>
//             <p style={styles.description}>
//               I'm passionate about creating innovative solutions and would love to discuss your next project. 
//               Whether it's web development, mobile apps, or technical consulting, let's make something amazing together.
//             </p>
//           </div> */}
//         </section>

//         {/* Email Button */}
//         <section 
//           ref={emailButtonRef}
//           style={styles.emailSection}
//           className="reveal-element"
//         >
//           <button
//             style={styles.emailButton}
//             onClick={() => window.location.href = 'mailto:jyothimamidipalli22@gmail.com'}
//             onMouseEnter={(e) => {
//               e.target.style.transform = 'translateY(-3px) scale(1.05)';
//               e.target.style.boxShadow = '0 15px 40px rgba(25, 118, 210, 0.4)';
//             }}
//             onMouseLeave={(e) => {
//               e.target.style.transform = 'translateY(0) scale(1)';
//               e.target.style.boxShadow = '0 8px 32px rgba(25, 118, 210, 0.3)';
//             }}
//           >
//             <svg style={styles.emailIcon} viewBox="0 0 24 24">
//               <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
//             </svg>
//             <span className="email-text">jyothimamidipalli22@gmail.com</span>
//           </button>
//         </section>

//         {/* Contact Form */}
//         <section 
//           ref={formRef}
//           style={styles.formSection}
//           className="reveal-element"
//         >
//           <h2 style={styles.formTitle}>Send Me a Message</h2>
//           <p style={styles.formSubtitle}>Fill out the form below and I'll get back to you within 24 hours</p>
          
//           <div style={styles.form}>
//             <div style={styles.inputRow} className="input-row">
//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Your Name *</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleInputChange}
//                   required
//                   style={styles.input}
//                   onFocus={(e) => {
//                     e.target.style.borderColor = '#64b5f6';
//                     e.target.style.background = 'rgba(100, 181, 246, 0.15)';
//                   }}
//                   onBlur={(e) => {
//                     e.target.style.borderColor = 'rgba(100, 181, 246, 0.2)';
//                     e.target.style.background = 'rgba(100, 181, 246, 0.1)';
//                   }}
//                 />
//               </div>
              
//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Email Address *</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleInputChange}
//                   required
//                   style={styles.input}
//                   onFocus={(e) => {
//                     e.target.style.borderColor = '#64b5f6';
//                     e.target.style.background = 'rgba(100, 181, 246, 0.15)';
//                   }}
//                   onBlur={(e) => {
//                     e.target.style.borderColor = 'rgba(100, 181, 246, 0.2)';
//                     e.target.style.background = 'rgba(100, 181, 246, 0.1)';
//                   }}
//                 />
//               </div>
//             </div>
            
//             <div style={styles.inputGroup}>
//               <label style={styles.label}>Subject</label>
//               <input
//                 type="text"
//                 name="subject"
//                 value={formData.subject}
//                 onChange={handleInputChange}
//                 style={styles.input}
//                 onFocus={(e) => {
//                   e.target.style.borderColor = '#64b5f6';
//                   e.target.style.background = 'rgba(100, 181, 246, 0.15)';
//                 }}
//                 onBlur={(e) => {
//                   e.target.style.borderColor = 'rgba(100, 181, 246, 0.2)';
//                   e.target.style.background = 'rgba(100, 181, 246, 0.1)';
//                 }}
//               />
//             </div>
            
//             <div style={styles.inputGroup}>
//               <label style={styles.label}>Your Message *</label>
//               <textarea
//                 name="message"
//                 value={formData.message}
//                 onChange={handleInputChange}
//                 required
//                 style={styles.textarea}
//                 onFocus={(e) => {
//                   e.target.style.borderColor = '#64b5f6';
//                   e.target.style.background = 'rgba(100, 181, 246, 0.15)';
//                 }}
//                 onBlur={(e) => {
//                   e.target.style.borderColor = 'rgba(100, 181, 246, 0.2)';
//                   e.target.style.background = 'rgba(100, 181, 246, 0.1)';
//                 }}
//               />
//             </div>

//             <button
//               type="button"
//               style={styles.submitButton}
//               disabled={isSubmitting}
//               onClick={handleSubmit}
//               onMouseEnter={(e) => {
//                 e.target.style.transform = 'translateY(-2px) scale(1.05)';
//                 e.target.style.boxShadow = '0 12px 40px rgba(25, 118, 210, 0.4)';
//               }}
//               onMouseLeave={(e) => {
//                 e.target.style.transform = 'translateY(0) scale(1)';
//                 e.target.style.boxShadow = '0 8px 32px rgba(25, 118, 210, 0.3)';
//               }}
//             >
//               {isSubmitting ? 'Sending...' : 'Send Message'}
//             </button>

//             {submitStatus && (
//               <div style={{
//                 ...styles.statusMessage,
//                 ...(submitStatus.includes('client') ? styles.successMessage : styles.errorMessage)
//               }}>
//                 {submitStatus}
//               </div>
//             )}
//           </div>
//         </section>
//       </main>

//       <style jsx>{`
//         .reveal-element {
//           opacity: 0;
//           transform: translateY(50px);
//         }

//         .reveal-active {
//           opacity: 1 !important;
//           transform: translateY(0) !important;
//         }

//         /* Tablet and small laptop styles */
//         @media (max-width: 768px) {
//           h1 {
//             font-size: 3.5rem !important;
//           }
          
//           .input-row {
//             grid-template-columns: 1fr !important;
//             gap: 15px !important;
//           }
//         }

//         /* Small mobile styles */
//         @media (max-width: 480px) {
//           h1 {
//             font-size: 2.8rem !important;
//             margin-bottom: 12px !important;
//           }
          
//           p {
//             font-size: 0.95rem !important;
//           }
          
//           .email-button {
//             padding: 14px 24px !important;
//             font-size: 0.9rem !important;
//             gap: 10px !important;
//           }
          
//           .form-title {
//             font-size: 2rem !important;
//           }
          
//           .submit-button {
//             padding: 14px 32px !important;
//             font-size: 0.9rem !important;
//           }
//         }

//         /* Very small screens - 320-375px */
//         @media (max-width: 375px) {
//           .container {
//             padding: 0 10px !important;
//           }
          
//           h1 {
//             font-size: 2.2rem !important;
//             letter-spacing: -1px !important;
//             margin-bottom: 10px !important;
//           }
          
//           .hero-section {
//             padding: 0 10px !important;
//             margin-bottom: 30px !important;
//           }
          
//           .subtitle {
//             font-size: 1.1rem !important;
//             margin-bottom: 10px !important;
//             color:white !important;
//             // background
//           }
          
//           .description {
//             font-size: 0.9rem !important;
//             padding: 0 5px !important;
//           }
          
//           .email-section {
//             padding: 0 10px !important;
//             margin-bottom: 40px !important;
//           }
          
//           .email-button {
//             padding: 12px 20px !important;
//             font-size: 0.8rem !important;
//             gap: 8px !important;
//             flex-direction: column !important;
//             text-align: center !important;
//             line-height: 1.3 !important;
//           }
          
//           .email-text {
//             word-break: break-all !important;
//             font-size: 0.75rem !important;
//           }
          
//           .form-section {
//             padding: 0 10px !important;
//           }
          
//           .form-title {
//             font-size: 1.8rem !important;
//             margin-bottom: 12px !important;
//           }
          
//           .form-subtitle {
//             font-size: 0.9rem !important;
//             margin-bottom: 30px !important;
//             padding: 0 5px !important;
//           }
          
//           .form {
//             gap: 15px !important;
//           }
          
//           .input, .textarea {
//             padding: 12px 14px !important;
//             font-size: 0.9rem !important;
//           }
          
//           .textarea {
//             min-height: 80px !important;
//           }
          
//           .submit-button {
//             padding: 12px 28px !important;
//             font-size: 0.85rem !important;
//           }
//         }

//         /* Extra small screens - 320px and below */
//         @media (max-width: 320px) {
//           h1 {
//             font-size: 2rem !important;
//             letter-spacing: -0.5px !important;
//           }
          
//           .email-button {
//             padding: 10px 16px !important;
//             font-size: 0.75rem !important;
//           }
          
//           .email-text {
//             font-size: 0.7rem !important;
//           }
          
//           .form-title {
//             font-size: 1.6rem !important;
//           }
          
//           .input, .textarea {
//             padding: 10px 12px !important;
//             font-size: 0.85rem !important;
//           }
          
//           .submit-button {
//             padding: 10px 24px !important;
//             font-size: 0.8rem !important;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ContactPage;




// import React, { useState, useEffect, useRef } from 'react';

// const ContactPage = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     subject: '',
//     message: ''
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitStatus, setSubmitStatus] = useState('');
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
//   const [activeCard, setActiveCard] = useState(null);

//   // Refs for scroll reveal
//   const titleRef = useRef(null);
//   const subtitleRef = useRef(null);
//   const cardsRef = useRef(null);
//   const emailButtonRef = useRef(null);
//   const formRef = useRef(null);

//   // Mouse tracking for interactive elements
//   useEffect(() => {
//     const handleMouseMove = (e) => {
//       setMousePosition({ x: e.clientX, y: e.clientY });
//     };

//     window.addEventListener('mousemove', handleMouseMove);
//     return () => window.removeEventListener('mousemove', handleMouseMove);
//   }, []);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = async () => {
//     if (!formData.name || !formData.email || !formData.message) {
//       setSubmitStatus('Please fill in all required fields.');
//       return;
//     }
    
//     setIsSubmitting(true);
    
//     try {
//       const subject = encodeURIComponent(formData.subject || 'Portfolio Contact Form');
//       const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
//       const mailtoLink = `mailto:divyasrivetsa@gmail.com?subject=${subject}&body=${body}`;
      
//       window.location.href = mailtoLink;
      
//       setSubmitStatus('Opening your email client...');
//       setFormData({ name: '', email: '', subject: '', message: '' });
      
//       setTimeout(() => setSubmitStatus(''), 3000);
//     } catch (error) {
//       setSubmitStatus('Error opening email client. Please try again.');
//     }
    
//     setIsSubmitting(false);
//   };

//   // Scroll reveal effect
//   useEffect(() => {
//     const observerOptions = {
//       threshold: 0.1,
//       rootMargin: '0px 0px -50px 0px'
//     };

//     const observer = new IntersectionObserver((entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add('reveal-active');
//         }
//       });
//     }, observerOptions);

//     const elements = [titleRef.current, subtitleRef.current, cardsRef.current, emailButtonRef.current, formRef.current];
//     elements.forEach(el => {
//       if (el) observer.observe(el);
//     });

//     return () => observer.disconnect();
//   }, []);

//   const contactMethods = [
//     {
//       icon: '💼',
//       title: 'Professional Projects',
//       description: 'Ready to collaborate on your next big project?',
//       action: 'Let\'s Build Together'
//     },
//     {
//       icon: '🚀',
//       title: 'Startup Ventures',
//       description: 'Looking for a tech co-founder or developer?',
//       action: 'Join the Journey'
//     },
//     {
//       icon: '💡',
//       title: 'Consulting & Advice',
//       description: 'Need technical guidance or mentorship?',
//       action: 'Get Expert Help'
//     },
//     {
//       icon: '🎯',
//       title: 'Freelance Work',
//       description: 'Have a specific project in mind?',
//       action: 'Hire Me Now'
//     }
//   ];

//   const styles = {
//     container: {
//       fontFamily: '"Inter", "Segoe UI", sans-serif',
//       background: 'linear-gradient(135deg, #0f1419 0%, #1e2a3a 30%, #2a3f5f 70%, #3b5998 100%)',
//       color: '#ffffff',
//       minHeight: '100vh',
//       overflowX: 'hidden',
//       position: 'relative'
//     },

//     // Animated background
//     backgroundOverlay: {
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       bottom: 0,
//       background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 89, 152, 0.1) 0%, transparent 50%)`,
//       pointerEvents: 'none',
//       transition: 'background 0.3s ease'
//     },

//     // Main content
//     main: {
//       paddingTop: '40px',
//       paddingBottom: '60px',
//       position: 'relative',
//       zIndex: 2
//     },

//     heroSection: {
//       textAlign: 'center',
//       marginBottom: '40px',
//       padding: '0 15px'
//     },

//     title: {
//       fontSize: '4.5rem',
//       fontWeight: '800',
//       marginBottom: '15px',
//       background: 'linear-gradient(135deg, #64b5f6, #42a5f5, #2196f3)',
//       WebkitBackgroundClip: 'text',
//       WebkitTextFillColor: 'transparent',
//       backgroundClip: 'text',
//       opacity: 0,
//       transform: 'translateY(50px)',
//       transition: 'all 1s ease',
//       letterSpacing: '-2px',
//       lineHeight: '1.1'
//     },

//     subtitle: {
//       fontSize: '1.3rem',
//       color: '#90caf9',
//       marginBottom: '12px',
//       fontWeight: '600',
//       opacity: 0,
//       transform: 'translateY(30px)',
//       transition: 'all 0.8s ease 0.2s'
//     },

//     description: {
//       fontSize: '1.1rem',
//       color: '#b3d9ff',
//       maxWidth: '600px',
//       margin: '0 auto',
//       lineHeight: '1.6',
//       opacity: 0,
//       transform: 'translateY(30px)',
//       transition: 'all 0.8s ease 0.4s'
//     },

//     // Contact method cards
//     cardsSection: {
//       maxWidth: '1200px',
//       margin: '0 auto 50px',
//       padding: '0 15px',
//       opacity: 0,
//       transform: 'translateY(50px)',
//       transition: 'all 0.8s ease 0.6s'
//     },

//     cardsGrid: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
//       gap: '20px',
//       marginBottom: '40px'
//     },

//     card: {
//       background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.1), rgba(25, 118, 210, 0.05))',
//       border: '1px solid rgba(100, 181, 246, 0.2)',
//       borderRadius: '20px',
//       padding: '25px 20px',
//       textAlign: 'center',
//       cursor: 'pointer',
//       transition: 'all 0.3s ease',
//       backdropFilter: 'blur(10px)',
//       position: 'relative',
//       overflow: 'hidden'
//     },

//     cardIcon: {
//       fontSize: '2.5rem',
//       marginBottom: '15px',
//       display: 'block'
//     },

//     cardTitle: {
//       fontSize: '1.2rem',
//       fontWeight: '700',
//       color: '#64b5f6',
//       marginBottom: '12px'
//     },

//     cardDescription: {
//       fontSize: '0.95rem',
//       color: '#b3d9ff',
//       marginBottom: '20px',
//       lineHeight: '1.5'
//     },

//     cardAction: {
//       background: 'linear-gradient(135deg, #2196f3, #1976d2)',
//       color: '#ffffff',
//       padding: '10px 20px',
//       borderRadius: '25px',
//       border: 'none',
//       fontSize: '0.85rem',
//       fontWeight: '600',
//       cursor: 'pointer',
//       transition: 'all 0.3s ease',
//       textTransform: 'uppercase',
//       letterSpacing: '0.5px'
//     },

//     // Email button
//     emailSection: {
//       textAlign: 'center',
//       marginBottom: '50px',
//       opacity: 0,
//       transform: 'translateY(30px)',
//       transition: 'all 0.8s ease 0.8s',
//       padding: '0 15px'
//     },

//     emailButton: {
//       display: 'inline-flex',
//       alignItems: 'center',
//       gap: '12px',
//       background: 'linear-gradient(135deg, #1976d2, #1565c0)',
//       color: '#ffffff',
//       padding: '16px 32px',
//       borderRadius: '50px',
//       textDecoration: 'none',
//       fontSize: '1rem',
//       fontWeight: '600',
//       transition: 'all 0.3s ease',
//       cursor: 'pointer',
//       border: 'none',
//       boxShadow: '0 8px 32px rgba(25, 118, 210, 0.3)',
//       position: 'relative',
//       overflow: 'hidden',
//       maxWidth: '100%',
//       wordBreak: 'break-all'
//     },

//     emailIcon: {
//       width: '20px',
//       height: '20px',
//       fill: 'currentColor',
//       flexShrink: 0
//     },

//     // Form section
//     formSection: {
//       maxWidth: '700px',
//       margin: '0 auto',
//       padding: '0 15px',
//       opacity: 0,
//       transform: 'translateY(50px)',
//       transition: 'all 0.8s ease 1s'
//     },

//     formTitle: {
//       fontSize: '2.2rem',
//       fontWeight: '700',
//       marginBottom: '15px',
//       color: '#64b5f6',
//       textAlign: 'center'
//     },

//     formSubtitle: {
//       fontSize: '1rem',
//       color: '#b3d9ff',
//       textAlign: 'center',
//       marginBottom: '40px'
//     },

//     form: {
//       display: 'grid',
//       gap: '20px'
//     },

//     inputRow: {
//       display: 'grid',
//       gridTemplateColumns: '1fr 1fr',
//       gap: '15px'
//     },

//     inputGroup: {
//       position: 'relative'
//     },

//     label: {
//       display: 'block',
//       fontSize: '0.85rem',
//       fontWeight: '600',
//       color: '#90caf9',
//       marginBottom: '6px',
//       textTransform: 'uppercase',
//       letterSpacing: '0.5px'
//     },

//     input: {
//       width: '100%',
//       padding: '14px 16px',
//       fontSize: '0.95rem',
//       background: 'rgba(100, 181, 246, 0.1)',
//       border: '2px solid rgba(100, 181, 246, 0.2)',
//       borderRadius: '12px',
//       color: '#ffffff',
//       outline: 'none',
//       transition: 'all 0.3s ease',
//       backdropFilter: 'blur(10px)',
//       boxSizing: 'border-box'
//     },

//     textarea: {
//       width: '100%',
//       padding: '14px 16px',
//       fontSize: '0.95rem',
//       background: 'rgba(100, 181, 246, 0.1)',
//       border: '2px solid rgba(100, 181, 246, 0.2)',
//       borderRadius: '12px',
//       color: '#ffffff',
//       outline: 'none',
//       transition: 'all 0.3s ease',
//       backdropFilter: 'blur(10px)',
//       minHeight: '100px',
//       resize: 'vertical',
//       fontFamily: 'inherit',
//       boxSizing: 'border-box'
//     },

//     submitButton: {
//       justifySelf: 'center',
//       background: 'linear-gradient(135deg, #1976d2, #1565c0)',
//       color: '#ffffff',
//       padding: '16px 40px',
//       fontSize: '1rem',
//       fontWeight: '700',
//       border: 'none',
//       borderRadius: '50px',
//       cursor: 'pointer',
//       transition: 'all 0.3s ease',
//       textTransform: 'uppercase',
//       letterSpacing: '1px',
//       boxShadow: '0 8px 32px rgba(25, 118, 210, 0.3)'
//     },

//     statusMessage: {
//       textAlign: 'center',
//       padding: '12px',
//       borderRadius: '12px',
//       fontSize: '0.9rem',
//       fontWeight: '500'
//     },

//     successMessage: {
//       background: 'rgba(76, 175, 80, 0.2)',
//       border: '1px solid #4caf50',
//       color: '#4caf50'
//     },

//     errorMessage: {
//       background: 'rgba(244, 67, 54, 0.2)',
//       border: '1px solid #f44336',
//       color: '#f44336'
//     }
//   };

//   return (
//     <div style={styles.container} id="contact">
//       <div style={styles.backgroundOverlay}></div>
      
//       <main style={styles.main}>
//         {/* Hero Section */}
//         <section style={styles.heroSection}>
//           <h3 
//             ref={titleRef}
//             style={styles.title}
//             className="reveal-element"
//           >
//             Let's Connect
//           </h3>
          
//           {/* <div ref={subtitleRef} className="reveal-element">
//             <p style={styles.subtitle}>Ready to bring your ideas to life?</p>
//             <p style={styles.description}>
//               I'm passionate about creating innovative solutions and would love to discuss your next project. 
//               Whether it's web development, mobile apps, or technical consulting, let's make something amazing together.
//             </p>
//           </div> */}
//         </section>

//         {/* Email Button */}
//         <section 
//           ref={emailButtonRef}
//           style={styles.emailSection}
//           className="reveal-element"
//         >
//           <button
//             style={styles.emailButton}
//             onClick={() => window.location.href = 'mailto:divyasrivetsa@gmail.com'}
//             onMouseEnter={(e) => {
//               e.target.style.transform = 'translateY(-3px) scale(1.05)';
//               e.target.style.boxShadow = '0 15px 40px rgba(25, 118, 210, 0.4)';
//             }}
//             onMouseLeave={(e) => {
//               e.target.style.transform = 'translateY(0) scale(1)';
//               e.target.style.boxShadow = '0 8px 32px rgba(25, 118, 210, 0.3)';
//             }}
//           >
//             <svg style={styles.emailIcon} viewBox="0 0 24 24">
//               <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
//             </svg>
//             <span className="email-text">divyasrivetsa@gmail.com</span>
//           </button>
//         </section>

//         {/* Contact Form */}
//         <section 
//           ref={formRef}
//           style={styles.formSection}
//           className="reveal-element"
//         >
//           <h2 style={styles.formTitle}>Send Me a Message</h2>
//           <p style={styles.formSubtitle}>Fill out the form below and I'll get back to you within 24 hours</p>
          
//           <div style={styles.form}>
//             <div style={styles.inputRow} className="input-row">
//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Your Name *</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleInputChange}
//                   required
//                   style={styles.input}
//                   onFocus={(e) => {
//                     e.target.style.borderColor = '#64b5f6';
//                     e.target.style.background = 'rgba(100, 181, 246, 0.15)';
//                   }}
//                   onBlur={(e) => {
//                     e.target.style.borderColor = 'rgba(100, 181, 246, 0.2)';
//                     e.target.style.background = 'rgba(100, 181, 246, 0.1)';
//                   }}
//                 />
//               </div>
              
//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Email Address *</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleInputChange}
//                   required
//                   style={styles.input}
//                   onFocus={(e) => {
//                     e.target.style.borderColor = '#64b5f6';
//                     e.target.style.background = 'rgba(100, 181, 246, 0.15)';
//                   }}
//                   onBlur={(e) => {
//                     e.target.style.borderColor = 'rgba(100, 181, 246, 0.2)';
//                     e.target.style.background = 'rgba(100, 181, 246, 0.1)';
//                   }}
//                 />
//               </div>
//             </div>
            
//             <div style={styles.inputGroup}>
//               <label style={styles.label}>Subject</label>
//               <input
//                 type="text"
//                 name="subject"
//                 value={formData.subject}
//                 onChange={handleInputChange}
//                 style={styles.input}
//                 onFocus={(e) => {
//                   e.target.style.borderColor = '#64b5f6';
//                   e.target.style.background = 'rgba(100, 181, 246, 0.15)';
//                 }}
//                 onBlur={(e) => {
//                   e.target.style.borderColor = 'rgba(100, 181, 246, 0.2)';
//                   e.target.style.background = 'rgba(100, 181, 246, 0.1)';
//                 }}
//               />
//             </div>
            
//             <div style={styles.inputGroup}>
//               <label style={styles.label}>Your Message *</label>
//               <textarea
//                 name="message"
//                 value={formData.message}
//                 onChange={handleInputChange}
//                 required
//                 style={styles.textarea}
//                 onFocus={(e) => {
//                   e.target.style.borderColor = '#64b5f6';
//                   e.target.style.background = 'rgba(100, 181, 246, 0.15)';
//                 }}
//                 onBlur={(e) => {
//                   e.target.style.borderColor = 'rgba(100, 181, 246, 0.2)';
//                   e.target.style.background = 'rgba(100, 181, 246, 0.1)';
//                 }}
//               />
//             </div>

//             <button
//               type="button"
//               style={styles.submitButton}
//               disabled={isSubmitting}
//               onClick={handleSubmit}
//               onMouseEnter={(e) => {
//                 e.target.style.transform = 'translateY(-2px) scale(1.05)';
//                 e.target.style.boxShadow = '0 12px 40px rgba(25, 118, 210, 0.4)';
//               }}
//               onMouseLeave={(e) => {
//                 e.target.style.transform = 'translateY(0) scale(1)';
//                 e.target.style.boxShadow = '0 8px 32px rgba(25, 118, 210, 0.3)';
//               }}
//             >
//               {isSubmitting ? 'Sending...' : 'Send Message'}
//             </button>

//             {submitStatus && (
//               <div style={{
//                 ...styles.statusMessage,
//                 ...(submitStatus.includes('client') ? styles.successMessage : styles.errorMessage)
//               }}>
//                 {submitStatus}
//               </div>
//             )}
//           </div>
//         </section>
//       </main>

//       <style jsx>{`
//         .reveal-element {
//           opacity: 0;
//           transform: translateY(50px);
//         }

//         .reveal-active {
//           opacity: 1 !important;
//           transform: translateY(0) !important;
//         }

//         /* Tablet and small laptop styles */
//         @media (max-width: 768px) {
//           h1 {
//             font-size: 3.5rem !important;
//           }
          
//           .input-row {
//             grid-template-columns: 1fr !important;
//             gap: 15px !important;
//           }
//         }

//         /* Small mobile styles */
//         @media (max-width: 480px) {
//           h1 {
//             font-size: 2.8rem !important;
//             margin-bottom: 12px !important;
//           }
          
//           p {
//             font-size: 0.95rem !important;
//           }
          
//           .email-button {
//             padding: 14px 24px !important;
//             font-size: 0.9rem !important;
//             gap: 10px !important;
//           }
          
//           .form-title {
//             font-size: 2rem !important;
//           }
          
//           .submit-button {
//             padding: 14px 32px !important;
//             font-size: 0.9rem !important;
//           }
//         }

//         /* Very small screens - 320-375px */
//         @media (max-width: 375px) {
//           .container {
//             padding: 0 10px !important;
//           }
          
//           h1 {
//             font-size: 2.2rem !important;
//             letter-spacing: -1px !important;
//             margin-bottom: 10px !important;
//           }
          
//           .hero-section {
//             padding: 0 10px !important;
//             margin-bottom: 30px !important;
//           }
          
//           .subtitle {
//             font-size: 1.1rem !important;
//             margin-bottom: 10px !important;
//             color:white !important;
//             // background
//           }
          
//           .description {
//             font-size: 0.9rem !important;
//             padding: 0 5px !important;
//           }
          
//           .email-section {
//             padding: 0 10px !important;
//             margin-bottom: 40px !important;
//           }
          
//           .email-button {
//             padding: 12px 20px !important;
//             font-size: 0.8rem !important;
//             gap: 8px !important;
//             flex-direction: column !important;
//             text-align: center !important;
//             line-height: 1.3 !important;
//           }
          
//           .email-text {
//             word-break: break-all !important;
//             font-size: 0.75rem !important;
//           }
          
//           .form-section {
//             padding: 0 10px !important;
//           }
          
//           .form-title {
//             font-size: 1.8rem !important;
//             margin-bottom: 12px !important;
//           }
          
//           .form-subtitle {
//             font-size: 0.9rem !important;
//             margin-bottom: 30px !important;
//             padding: 0 5px !important;
//           }
          
//           .form {
//             gap: 15px !important;
//           }
          
//           .input, .textarea {
//             padding: 12px 14px !important;
//             font-size: 0.9rem !important;
//           }
          
//           .textarea {
//             min-height: 80px !important;
//           }
          
//           .submit-button {
//             padding: 12px 28px !important;
//             font-size: 0.85rem !important;
//           }
//         }

//         /* Extra small screens - 320px and below */
//         @media (max-width: 320px) {
//           h1 {
//             font-size: 2rem !important;
//             letter-spacing: -0.5px !important;
//           }
          
//           .email-button {
//             padding: 10px 16px !important;
//             font-size: 0.75rem !important;
//           }
          
//           .email-text {
//             font-size: 0.7rem !important;
//           }
          
//           .form-title {
//             font-size: 1.6rem !important;
//           }
          
//           .input, .textarea {
//             padding: 10px 12px !important;
//             font-size: 0.85rem !important;
//           }
          
//           .submit-button {
//             padding: 10px 24px !important;
//             font-size: 0.8rem !important;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ContactPage;





import React, { useState, useEffect, useRef } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeCard, setActiveCard] = useState(null);

  // Refs for scroll reveal
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const cardsRef = useRef(null);
  const emailButtonRef = useRef(null);
  const formRef = useRef(null);

  // Mouse tracking for interactive elements
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('Please fill in all required fields.');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const subject = encodeURIComponent(formData.subject || 'Portfolio Contact Form');
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
      const mailtoLink = `mailto:divyasrivetsa@gmail.com?subject=${subject}&body=${body}`;
      
      window.location.href = mailtoLink;
      
      setSubmitStatus('Opening your email client...');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => setSubmitStatus(''), 3000);
    } catch (error) {
      setSubmitStatus('Error opening email client. Please try again.');
    }
    
    setIsSubmitting(false);
  };

  // Scroll reveal effect
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
        }
      });
    }, observerOptions);

    const elements = [titleRef.current, subtitleRef.current, cardsRef.current, emailButtonRef.current, formRef.current];
    elements.forEach(el => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const contactMethods = [
    {
      icon: '💼',
      title: 'Professional Projects',
      description: 'Ready to collaborate on your next big project?',
      action: 'Let\'s Build Together'
    },
    {
      icon: '🚀',
      title: 'Startup Ventures',
      description: 'Looking for a tech co-founder or developer?',
      action: 'Join the Journey'
    },
    {
      icon: '💡',
      title: 'Consulting & Advice',
      description: 'Need technical guidance or mentorship?',
      action: 'Get Expert Help'
    },
    {
      icon: '🎯',
      title: 'Freelance Work',
      description: 'Have a specific project in mind?',
      action: 'Hire Me Now'
    }
  ];

  const styles = {
    container: {
      fontFamily: '"Inter", "Segoe UI", sans-serif',
      background: 'linear-gradient(135deg, #0f1419 0%, #1e2a3a 30%, #2a3f5f 70%, #3b5998 100%)',
      color: '#ffffff',
      minHeight: '100vh',
      overflowX: 'hidden',
      position: 'relative'
    },

    backgroundOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 89, 152, 0.1) 0%, transparent 50%)`,
      pointerEvents: 'none',
      transition: 'background 0.3s ease'
    },

    main: {
      paddingTop: '40px',
      paddingBottom: '60px',
      position: 'relative',
      zIndex: 2
    },

    heroSection: {
      textAlign: 'center',
      marginBottom: '50px', // Increased from 45px
      padding: '0 15px'
    },

    title: {
      fontSize: '3.8rem', // Reduced from 4rem
      fontWeight: '800',
      marginBottom: '15px',
      background: 'linear-gradient(135deg, #64b5f6, #42a5f5, #2196f3)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      opacity: 0,
      transform: 'translateY(50px)',
      transition: 'all 1s ease',
      letterSpacing: '-2px',
      lineHeight: '1.1'
    },

    subtitle: {
      fontSize: '1.3rem',
      color: '#90caf9',
      marginBottom: '12px',
      fontWeight: '600',
      opacity: 0,
      transform: 'translateY(30px)',
      transition: 'all 0.8s ease 0.2s'
    },

    description: {
      fontSize: '1.1rem',
      color: '#b3d9ff',
      maxWidth: '600px',
      margin: '0 auto',
      lineHeight: '1.6',
      opacity: 0,
      transform: 'translateY(30px)',
      transition: 'all 0.8s ease 0.4s'
    },

    cardsSection: {
      maxWidth: '1200px',
      margin: '0 auto 50px',
      padding: '0 15px',
      opacity: 0,
      transform: 'translateY(50px)',
      transition: 'all 0.8s ease 0.6s'
    },

    cardsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '20px',
      marginBottom: '40px'
    },

    card: {
      background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.1), rgba(25, 118, 210, 0.05))',
      border: '1px solid rgba(100, 181, 246, 0.2)',
      borderRadius: '20px',
      padding: '25px 20px',
      textAlign: 'center',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      backdropFilter: 'blur(10px)',
      position: 'relative',
      overflow: 'hidden'
    },

    cardIcon: {
      fontSize: '2.5rem',
      marginBottom: '15px',
      display: 'block'
    },

    cardTitle: {
      fontSize: '1.2rem',
      fontWeight: '700',
      color: '#64b5f6',
      marginBottom: '12px'
    },

    cardDescription: {
      fontSize: '0.95rem',
      color: '#b3d9ff',
      marginBottom: '20px',
      lineHeight: '1.5'
    },

    cardAction: {
      background: 'linear-gradient(135deg, #2196f3, #1976d2)',
      color: '#ffffff',
      padding: '10px 20px',
      borderRadius: '25px',
      border: 'none',
      fontSize: '0.85rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },

    emailSection: {
      textAlign: 'center',
      marginBottom: '50px',
      opacity: 0,
      transform: 'translateY(30px)',
      transition: 'all 0.8s ease 0.8s',
      padding: '0 15px'
    },

    emailButton: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '12px',
      background: 'linear-gradient(135deg, #1976d2, #1565c0)',
      color: '#ffffff',
      padding: '16px 32px',
      borderRadius: '50px',
      textDecoration: 'none',
      fontSize: '1.1rem',
      fontWeight: '600',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      border: 'none',
      boxShadow: '0 8px 32px rgba(25, 118, 210, 0.3)',
      position: 'relative',
      overflow: 'hidden',
      maxWidth: '100%',
      wordBreak: 'break-all'
    },

    emailIcon: {
      width: '20px',
      height: '20px',
      fill: 'currentColor',
      flexShrink: 0
    },

    formSection: {
      maxWidth: '700px',
      margin: '0 auto',
      padding: '0 15px',
      opacity: 0,
      transform: 'translateY(50px)',
      transition: 'all 0.8s ease 1s'
    },

    formTitle: {
      fontSize: '2.3rem', // Reduced from 2.5rem
      fontWeight: '700',
      marginBottom: '25px', // Increased from 20px
      color: '#64b5f6',
      textAlign: 'center'
    },

    formSubtitle: {
      fontSize: '1.1rem',
      color: '#b3d9ff',
      textAlign: 'center',
      marginBottom: '40px'
    },

    form: {
      display: 'grid',
      gap: '20px'
    },

    inputRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '15px'
    },

    inputGroup: {
      position: 'relative'
    },

    label: {
      display: 'block',
      fontSize: '0.9rem',
      fontWeight: '600',
      color: '#90caf9',
      marginBottom: '6px',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },

    input: {
      width: '100%',
      padding: '14px 16px',
      fontSize: '0.95rem',
      background: 'rgba(100, 181, 246, 0.1)',
      border: '2px solid rgba(100, 181, 246, 0.2)',
      borderRadius: '12px',
      color: '#ffffff',
      outline: 'none',
      transition: 'all 0.3s ease',
      backdropFilter: 'blur(10px)',
      boxSizing: 'border-box'
    },

    textarea: {
      width: '100%',
      padding: '14px 16px',
      fontSize: '0.95rem',
      background: 'rgba(100, 181, 246, 0.1)',
      border: '2px solid rgba(100, 181, 246, 0.2)',
      borderRadius: '12px',
      color: '#ffffff',
      outline: 'none',
      transition: 'all 0.3s ease',
      backdropFilter: 'blur(10px)',
      minHeight: '100px',
      resize: 'vertical',
      fontFamily: 'inherit',
      boxSizing: 'border-box'
    },

    submitButton: {
      justifySelf: 'center',
      background: 'linear-gradient(135deg, #1976d2, #1565c0)',
      color: '#ffffff',
      padding: '16px 40px',
      fontSize: '1rem',
      fontWeight: '700',
      border: 'none',
      borderRadius: '50px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      textTransform: 'uppercase',
      letterSpacing: '1px',
      boxShadow: '0 8px 32px rgba(25, 118, 210, 0.3)'
    },

    statusMessage: {
      textAlign: 'center',
      padding: '12px',
      borderRadius: '12px',
      fontSize: '0.9rem',
      fontWeight: '500'
    },

    successMessage: {
      background: 'rgba(76, 175, 80, 0.2)',
      border: '1px solid #4caf50',
      color: '#4caf50'
    },

    errorMessage: {
      background: 'rgba(244, 67, 54, 0.2)',
      border: '1px solid #f44336',
      color: '#f44336'
    }
  };

  return (
    <div style={styles.container} id="contact">
      <div style={styles.backgroundOverlay}></div>
      
      <main style={styles.main}>
        {/* Hero Section */}
        <section style={styles.heroSection}>
          <h3 
            ref={titleRef}
            style={styles.title}
            className="reveal-element"
          >
            Let's Connect
          </h3>
          
          {/* <div ref={subtitleRef} className="reveal-element">
            <p style={styles.subtitle}>Ready to bring your ideas to life?</p>
            <p style={styles.description}>
              I'm passionate about creating innovative solutions and would love to discuss your next project. 
              Whether it's web development, mobile apps, or technical consulting, let's make something amazing together.
            </p>
          </div> */}
        </section>

        {/* Email Button */}
        <section 
          ref={emailButtonRef}
          style={styles.emailSection}
          className="reveal-element"
        >
          <button
            style={styles.emailButton}
            onClick={() => window.location.href = 'mailto:divyasrivetsa@gmail.com'}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-3px) scale(1.05)';
              e.target.style.boxShadow = '0 15px 40px rgba(25, 118, 210, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = '0 8px 32px rgba(25, 118, 210, 0.3)';
            }}
          >
            <svg style={styles.emailIcon} viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
            <span className="email-text">divyasrivetsa@gmail.com</span>
          </button>
        </section>

        {/* Contact Form */}
        <section 
          ref={formRef}
          style={styles.formSection}
          className="reveal-element"
        >
          <h2 style={styles.formTitle}>Send Me a Message</h2>
          <p style={styles.formSubtitle}>Fill out the form below and I'll get back to you within 24 hours</p>
          
          <div style={styles.form}>
            <div style={styles.inputRow} className="input-row">
              <div style={styles.inputGroup}>
                <label style={styles.label}>Your Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  style={styles.input}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#64b5f6';
                    e.target.style.background = 'rgba(100, 181, 246, 0.15)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(100, 181, 246, 0.2)';
                    e.target.style.background = 'rgba(100, 181, 246, 0.1)';
                  }}
                />
              </div>
              
              <div style={styles.inputGroup}>
                <label style={styles.label}>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  style={styles.input}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#64b5f6';
                    e.target.style.background = 'rgba(100, 181, 246, 0.15)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(100, 181, 246, 0.2)';
                    e.target.style.background = 'rgba(100, 181, 246, 0.1)';
                  }}
                />
              </div>
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                style={styles.input}
                onFocus={(e) => {
                  e.target.style.borderColor = '#64b5f6';
                  e.target.style.background = 'rgba(100, 181, 246, 0.15)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(100, 181, 246, 0.2)';
                  e.target.style.background = 'rgba(100, 181, 246, 0.1)';
                }}
              />
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>Your Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                style={styles.textarea}
                onFocus={(e) => {
                  e.target.style.borderColor = '#64b5f6';
                  e.target.style.background = 'rgba(100, 181, 246, 0.15)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(100, 181, 246, 0.2)';
                  e.target.style.background = 'rgba(100, 181, 246, 0.1)';
                }}
              />
            </div>

            <button
              type="button"
              style={styles.submitButton}
              disabled={isSubmitting}
              onClick={handleSubmit}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px) scale(1.05)';
                e.target.style.boxShadow = '0 12px 40px rgba(25, 118, 210, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0) scale(1)';
                e.target.style.boxShadow = '0 8px 32px rgba(25, 118, 210, 0.3)';
              }}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>

            {submitStatus && (
              <div style={{
                ...styles.statusMessage,
                ...(submitStatus.includes('client') ? styles.successMessage : styles.errorMessage)
              }}>
                {submitStatus}
              </div>
            )}
          </div>
        </section>
      </main>

      <style jsx>{`
        .reveal-element {
          opacity: 0;
          transform: translateY(50px);
        }

        .reveal-active {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }

        /* Tablet and small laptop styles */
        @media (max-width: 768px) {
          h3 {
            font-size: 2rem !important; /* Reduced from 3.2rem */
          }
          
          .input-row {
            grid-template-columns: 1fr !important;
            gap: 15px !important;
          }
        }

        /* Small mobile styles */
        @media (max-width: 480px) {
          h3 {
            font-size: 2.6rem !important; /* Reduced from 2.8rem */
            margin-bottom: 12px !important;
          }
          
          .form-title {
            font-size: 1.5rem !important; /* Reduced from 2.3rem */
          }
          
          .form-subtitle {
            font-size: 1rem !important;
          }
          
          .email-button {
            padding: 14px 24px !important;
            font-size: 0.9rem !important;
            gap: 10px !important;
          }
          
          .submit-button {
            padding: 14px 32px !important;
            font-size: 0.9rem !important;
          }
        }

        /* Very small screens - 320-375px */
        @media (max-width: 375px) {
          .container {
            padding: 0 12px !important; /* Increased from 10px */
          }
          
          h3 {
            font-size: 2.4rem !important; /* Reduced from 2.6rem */
            letter-spacing: -1px !important;
            margin-bottom: 10px !important;
          }
          
          .hero-section {
            padding: 0 12px !important; /* Increased from 10px */
            margin-bottom: 30px !important;
          }
          
          .subtitle {
            font-size: 1.1rem !important;
            margin-bottom: 10px !important;
            color: white !important;
          }
          
          .description {
            font-size: 0.9rem !important;
            padding: 0 5px !important;
          }
          
          .email-section {
            padding: 0 12px !important; /* Increased from 10px */
            margin-bottom: 40px !important;
          }
          
          .email-button {
            padding: 12px 20px !important;
            font-size: 0.9rem !important;
            gap: 8px !important;
            flex-direction: column !important;
            text-align: center !important;
            line-height: 1.3 !important;
          }
          
          .email-text {
            word-break: break-all !important;
            font-size: 0.85rem !important;
          }
          
          .form-section {
            padding: 0 12px !important; /* Increased from 10px */
          }
          
          .form-title {
            font-size: 1.7rem !important; /* Reduced from 2.1rem */
            margin-bottom: 12px !important;
          }
          
          .form-subtitle {
            font-size: 1rem !important;
            margin-bottom: 30px !important;
            padding: 0 5px !important;
          }
          
          .form {
            gap: 15px !important;
          }
          
          .input, .textarea {
            padding: 12px 14px !important;
            font-size: 0.9rem !important;
          }
          
          .textarea {
            min-height: 80px !important;
          }
          
          .label {
            font-size: 0.85rem !important;
          }
          
          .submit-button {
            padding: 12px 28px !important;
            font-size: 0.85rem !important;
          }
        }

        /* Extra small screens - 320px and below */
        @media (max-width: 320px) {
          h3 {
            font-size: 2.2rem !important; /* Reduced from 2.4rem */
            letter-spacing: -0.5px !important;
          }
          
          .email-button {
            padding: 10px 16px !important;
            font-size: 0.85rem !important;
          }
          
          .email-text {
            font-size: 0.8rem !important;
          }
          
          .form-title {
            font-size: 0.9rem !important; /* Reduced from 1.9rem */
          }
          
          .form-subtitle {
            font-size: 0.5rem !important;
          }
          
          .input, .textarea {
            padding: 10px 12px !important;
            font-size: 0.85rem !important;
          }
          
          .label {
            font-size: 0.8rem !important;
          }
          
          .submit-button {
            padding: 10px 24px !important;
            font-size: 0.8rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ContactPage;
