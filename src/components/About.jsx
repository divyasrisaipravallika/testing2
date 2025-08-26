
// import React, { useState, useEffect, useRef } from 'react';

// const About = () => {
//   const [isVisible, setIsVisible] = useState({});
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
//   const [lastScrollY, setLastScrollY] = useState(0);
//   const [profileImage, setProfileImage] = useState(null);
//   const fileInputRef = useRef(null);

//   const skills = [
//     { name: 'React', icon: '⚛️', level: 90, color: '#61DAFB' },
//     { name: 'Node.js', icon: '🟢', level: 85, color: '#68A063' },
//     { name: 'HTML5', icon: '🌐', level: 95, color: '#E34F26' },
//     { name: 'CSS3', icon: '🎨', level: 90, color: '#1572B6' },
//     { name: 'Bootstrap', icon: '🅱️', level: 85, color: '#7952B3' },
//     { name: 'JavaScript', icon: '📜', level: 88, color: '#F7DF1E' }
//   ];

//   const programmingLanguages = [
//     { name: 'C++', level: 80, color: '#00599C' },
//     { name: 'C', level: 75, color: '#A8B9CC' },
//     { name: 'Python', level: 85, color: '#3776AB' },
//     { name: 'Java', level: 80, color: '#ED8B00' }
//   ];

//   useEffect(() => {
//     let lastScrollYValue = window.scrollY;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           const isIntersecting = entry.isIntersecting;
//           const elementId = entry.target.id;
//           const isScrollingDown = window.scrollY > lastScrollYValue;

//           if (isIntersecting && isScrollingDown) {
//             setIsVisible(prev => ({
//               ...prev,
//               [elementId]: true
//             }));
//           }
//         });
//         lastScrollYValue = window.scrollY;
//       },
//       { 
//         threshold: [0, 0.1, 0.5, 1],
//         rootMargin: '-50px 0px -50px 0px'
//       }
//     );

//     const elements = document.querySelectorAll('[id^="about-reveal-"]');
//     elements.forEach(el => observer.observe(el));

//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     const handleScroll = () => {
//       setLastScrollY(window.scrollY);
//     };

//     const handleMouseMove = (e) => {
//       setMousePosition({ x: e.clientX, y: e.clientY });
//     };

//     window.addEventListener('scroll', handleScroll);
//     window.addEventListener('mousemove', handleMouseMove);
    
//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//       window.removeEventListener('mousemove', handleMouseMove);
//     };
//   }, []);

//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (e) => {
//         setProfileImage(e.target.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const triggerFileInput = () => {
//     fileInputRef.current?.click();
//   };

//   return (
//     <div className="about-about-container" id="about">
//       <input
//         type="file"
//         ref={fileInputRef}
//         onChange={handleImageUpload}
//         accept="image/*"
//         style={{ display: 'none' }}
//       />

//       <div className="about-background-elements">
//         <div className="about-floating-shape about-shape-1"></div>
//         <div className="about-floating-shape about-shape-2"></div>
//         <div className="about-floating-shape about-shape-3"></div>
//         <div className="about-floating-shape about-shape-4"></div>
//       </div>

//       <div 
//         className="about-mouse-follower"
//         style={{
//           transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
//         }}
//       ></div>

//       <div className="about-content-wrapper">
//         {/* Header Section */}
//         <section 
//           id="about-reveal-header" 
//           className={`about-header-section ${isVisible['about-reveal-header'] ? 'about-visible' : ''}`}
//         >
//           <h1 className="about-main-title">
//             <span className="about-title-word">About</span>
//             <span className="about-title-word about-accent">Me</span>
//           </h1>
//           <div className="about-title-underline"></div>
//         </section>

//         {/* Introduction with Photo */}
//         <section 
//           id="about-reveal-intro" 
//           className={`about-intro-section ${isVisible['about-reveal-intro'] ? 'about-visible' : ''}`}
//         >
//           <div className="about-intro-content">
//             <div className="about-intro-text">
//               {/* <p className="about-greeting">Hi there! I'm</p>
//               <h2 className="about-name">Divya Sri</h2> */}
//               <p className="about-role">Full Stack Developer</p>
//               <p className="about-description">
//                 I am a skilled Full Stack Developer with a strong command of HTML5, CSS, JavaScript, 
//                 React.js, Express.js and MongoDB (MERN STACK TECHNOLOGIES) and Mobile application developer built using 
//                 REACT NATIVE.
//               </p>
//               <p className="about-additional-info">
//                 I'm a competitive programmer with experience in C++, C, Python, and Java  
//                 allowing me to work efficiently to client needs.
//               </p>
//             </div>
            
//             <div className="about-profile-section">
//               <div className="about-profile-image-container" onClick={triggerFileInput}>
//                 {profileImage ? (
//                   <img 
//                     src={profileImage} 
//                     alt="Profile" 
//                     className="about-profile-photo"
//                   />
//                 ) : (
//                   <div className="about-profile-placeholder">
//                     <span className="about-initials">JS</span>
//                     <div className="about-upload-overlay">
//                       <span>📷</span>
//                       <span>Click to upload</span>
//                     </div>
//                   </div>
//                 )}
//                 <div className="about-profile-glow"></div>
//               </div>
              
//               <div className="about-quick-stats">
//                 <div className="about-stat-card">
//                   <span className="about-stat-value">45</span>
//                   <span className="about-stat-label">WPM</span>
//                 </div>
//                 <div className="about-stat-card">
//                   <span className="about-stat-value">5+</span>
//                   <span className="about-stat-label">Languages</span>
//                 </div>
//                 <div className="about-stat-card">
//                   <span className="about-stat-value">MERN</span>
//                   <span className="about-stat-label">Stack</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Skills Section */}
//         <section 
//           id="about-reveal-skills" 
//           className={`about-skills-section ${isVisible['about-reveal-skills'] ? 'about-visible' : ''}`}
//         >
//           <h3 className="about-section-title">Main Skills</h3>
//           <div className="about-skills-container">
//             {skills.map((skill, index) => (
//               <div 
//                 key={skill.name} 
//                 className="about-skill-item"
//                 style={{ 
//                   animationDelay: `${index * 0.1}s`,
//                   '--skill-color': skill.color
//                 }}
//               >
//                 <div className="about-skill-header">
//                   <div className="about-skill-info">
//                     <span className="about-skill-icon">{skill.icon}</span>
//                     <span className="about-skill-name">{skill.name}</span>
//                   </div>
//                   <span className="about-skill-percent">{skill.level}%</span>
//                 </div>
//                 <div className="about-skill-bar-container">
//                   <div 
//                     className="about-skill-bar-fill"
//                     style={{ 
//                       width: isVisible['about-reveal-skills'] ? `${skill.level}%` : '0%',
//                       backgroundColor: skill.color
//                     }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Programming Languages */}
//         <section 
//           id="about-reveal-languages" 
//           className={`about-languages-section ${isVisible['about-reveal-languages'] ? 'about-visible' : ''}`}
//         >
//           <h3 className="about-section-title">Programming Languages</h3>
//           <div className="about-languages-grid">
//             {programmingLanguages.map((lang, index) => (
//               <div 
//                 key={lang.name} 
//                 className="about-language-card"
//                 style={{ 
//                   animationDelay: `${index * 0.15}s`,
//                   '--lang-color': lang.color
//                 }}
//               >
//                 <div className="about-language-header">
//                   <h4 className="about-language-name">{lang.name}</h4>
//                   <span className="about-language-level">{lang.level}%</span>
//                 </div>
//                 <div className="about-language-progress-ring">
//                   <svg className="about-progress-ring" width="80" height="80">
//                     <circle
//                       className="about-progress-ring-bg"
//                       stroke="rgba(51, 65, 85, 0.3)"
//                       strokeWidth="6"
//                       fill="transparent"
//                       r="32"
//                       cx="40"
//                       cy="40"
//                     />
//                     <circle
//                       className="about-progress-ring-fill"
//                       stroke={lang.color}
//                       strokeWidth="6"
//                       fill="transparent"
//                       r="32"
//                       cx="40"
//                       cy="40"
//                       style={{
//                         strokeDasharray: `${2 * Math.PI * 32}`,
//                         strokeDashoffset: isVisible['about-reveal-languages'] 
//                           ? `${2 * Math.PI * 32 * (1 - lang.level / 100)}`
//                           : `${2 * Math.PI * 32}`
//                       }}
//                     />
//                   </svg>
//                   <span className="about-progress-text">{lang.level}%</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>
//       </div>

//       <style jsx>{`
//         * {
//           margin: 0;
//           padding: 0;
//           box-sizing: border-box;
//         }

//         html, body {
//           overflow-x: hidden;
//           width: 100%;
//         }

//         .about-about-container {
//           width: 100%;
//           max-width: 100vw;
//           min-height: 100vh;
//           background: 
//             linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #334155 75%, #475569 100%),
//             radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
//             radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%);
//           color: #e2e8f0;
//           position: relative;
//           overflow-x: hidden;
//           animation: about-backgroundShift 20s ease-in-out infinite;
//         }

//         @keyframes about-backgroundShift {
//           0%, 100% { 
//             background-position: 0% 50%, 20% 80%, 80% 20%; 
//           }
//           50% { 
//             background-position: 100% 50%, 80% 20%, 20% 80%; 
//           }
//         }

//         .about-background-elements {
//           position: fixed;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           pointer-events: none;
//           z-index: 0;
//           overflow: hidden;
//         }

//         .about-floating-shape {
//           position: absolute;
//           background: linear-gradient(45deg, #1e40af, #3b82f6);
//           border-radius: 50%;
//           opacity: 0.08;
//           animation: about-float 12s ease-in-out infinite;
//           filter: blur(1px);
//         }

//         .about-shape-1 {
//           width: 120px;
//           height: 120px;
//           top: 8%;
//           left: 8%;
//           animation-delay: 0s;
//           background: radial-gradient(circle, #3b82f6, #1e40af);
//         }

//         .about-shape-2 {
//           width: 200px;
//           height: 200px;
//           top: 55%;
//           right: 10%;
//           animation-delay: 3s;
//           background: radial-gradient(circle, #8b5cf6, #3b82f6);
//         }

//         .about-shape-3 {
//           width: 90px;
//           height: 90px;
//           bottom: 25%;
//           left: 15%;
//           animation-delay: 6s;
//           background: radial-gradient(circle, #06b6d4, #3b82f6);
//         }

//         .about-shape-4 {
//           width: 150px;
//           height: 150px;
//           top: 25%;
//           right: 35%;
//           animation-delay: 9s;
//           background: radial-gradient(circle, #10b981, #3b82f6);
//         }

//         @keyframes about-float {
//           0%, 100% { 
//             transform: translateY(0px) rotate(0deg) scale(1);
//             opacity: 0.08;
//           }
//           25% { 
//             transform: translateY(-30px) rotate(5deg) scale(1.1);
//             opacity: 0.12;
//           }
//           50% { 
//             transform: translateY(-15px) rotate(-3deg) scale(0.9);
//             opacity: 0.06;
//           }
//           75% { 
//             transform: translateY(-25px) rotate(4deg) scale(1.05);
//             opacity: 0.1;
//           }
//         }

//         .about-mouse-follower {
//           position: fixed;
//           width: 25px;
//           height: 25px;
//           background: radial-gradient(circle, #3b82f6 0%, rgba(59, 130, 246, 0.6) 40%, transparent 70%);
//           border-radius: 50%;
//           pointer-events: none;
//           z-index: 1;
//           opacity: 0.7;
//           transition: transform 0.15s ease-out, opacity 0.3s ease;
//           margin-left: -12.5px;
//           margin-top: -12.5px;
//           box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
//           animation: about-mousePulse 2s ease-in-out infinite;
//         }

//         @keyframes about-mousePulse {
//           0%, 100% { transform: scale(1); opacity: 0.7; }
//           50% { transform: scale(1.2); opacity: 0.4; }
//         }

//         .about-content-wrapper {
//           position: relative;
//           z-index: 2;
//           max-width: 1200px;
//           margin: 0 auto;
//           padding: 2rem;
//           width: 100%;
//           box-sizing: border-box;
//         }

//         .about-header-section {
//           text-align: center;
//           margin-bottom: 4rem;
//           opacity: 0;
//           transform: translateY(50px);
//           transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
//         }

//         .about-header-section.about-visible {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         .about-main-title {
//           font-weight: 700;
//           margin-bottom: 1rem;
//           display: flex;
//           justify-content: center;
//           gap: 1rem;
//           font-size: 3.5rem;
//           flex-wrap: wrap;
//         }

//         .about-title-word {
//           display: inline-block;
//           animation: about-titleSlide 1s ease-out forwards;
//           opacity: 0;
//           transform: translateY(50px);
//         }

//         .about-title-word:nth-child(1) {
//           animation-delay: 0.2s;
//         }

//         .about-title-word.about-accent {
//           background: linear-gradient(45deg, #3b82f6, #1d4ed8);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           animation-delay: 0.4s;
//         }

//         .about-title-underline {
//           width: 0;
//           height: 4px;
//           background: linear-gradient(90deg, #3b82f6, #1d4ed8);
//           margin: 0 auto;
//           animation: about-underlineExpand 1s ease-out 0.6s forwards;
//         }

//         @keyframes about-titleSlide {
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes about-underlineExpand {
//           to {
//             width: 200px;
//           }
//         }

//         .about-intro-section {
//           margin-bottom: 4rem;
//           opacity: 0;
//           transform: translateY(50px);
//           transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
//         }

//         .about-intro-section.about-visible {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         .about-intro-content {
//           display: grid;
//           grid-template-columns: 2fr 1fr;
//           gap: 3rem;
//           align-items: start;
//         }

//         .about-greeting {
//           color: #94a3b8;
//           margin-bottom: 0.5rem;
//           font-size: 1.25rem;
//         }

//         .about-name {
//           font-weight: 700;
//           margin-bottom: 0.5rem;
//           background: linear-gradient(45deg, #f8fafc, #cbd5e1);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           font-size: 1.8rem;
//         }

//         .about-role {
//           color: #3b82f6;
//           margin-bottom: 1.5rem;
//           font-weight: 600;
//           font-size: 1.8rem;
//         }

//         .about-description, .about-additional-info {
//           line-height: 1.7;
//           color: #cbd5e1;
//           margin-bottom: 1rem;
//           font-size: 1.2rem;
//         }

//         .about-profile-section {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           gap: 1.5rem;
//         }

//         .about-profile-image-container {
//           position: relative;
//           width: 200px;
//           height: 200px;
//           cursor: pointer;
//           transition: transform 0.3s ease;
//         }

//         .about-profile-image-container:hover {
//           transform: scale(1.05);
//         }

//         .about-profile-photo {
//           width: 100%;
//           height: 100%;
//           border-radius: 50%;
//           object-fit: cover;
//           border: 4px solid #3b82f6;
//           box-shadow: 0 0 30px rgba(59, 130, 246, 0.3);
//         }

//         .about-profile-placeholder {
//           width: 100%;
//           height: 100%;
//           border-radius: 50%;
//           background: linear-gradient(45deg, #1e40af, #3b82f6);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           position: relative;
//           overflow: hidden;
//         }

//         .about-initials {
//           font-size: 2.5rem;
//           font-weight: 700;
//           color: white;
//           z-index: 2;
//         }

//         .about-upload-overlay {
//           position: absolute;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background: rgba(0, 0, 0, 0.7);
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           justify-content: center;
//           opacity: 0;
//           transition: opacity 0.3s ease;
//           font-size: 0.9rem;
//           gap: 0.5rem;
//         }

//         .about-profile-image-container:hover .about-upload-overlay {
//           opacity: 1;
//         }

//         .about-profile-glow {
//           position: absolute;
//           top: 50%;
//           left: 50%;
//           transform: translate(-50%, -50%);
//           width: 220px;
//           height: 220px;
//           background: radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%);
//           border-radius: 50%;
//           z-index: -1;
//           animation: about-pulse 3s ease-in-out infinite;
//         }

//         @keyframes about-pulse {
//           0%, 100% { opacity: 0.2; transform: translate(-50%, -50%) scale(1); }
//           50% { opacity: 0.4; transform: translate(-50%, -50%) scale(1.1); }
//         }

//         .about-quick-stats {
//           display: flex;
//           gap: 1rem;
//           justify-content: center;
//           flex-wrap: wrap;
//         }

//         .about-stat-card {
//           background: rgba(30, 41, 59, 0.8);
//           backdrop-filter: blur(10px);
//           border: 1px solid rgba(59, 130, 246, 0.3);
//           border-radius: 12px;
//           padding: 1rem;
//           text-align: center;
//           min-width: 70px;
//           transition: all 0.3s ease;
//         }

//         .about-stat-card:hover {
//           border-color: rgba(59, 130, 246, 0.6);
//           transform: translateY(-2px);
//         }

//         .about-stat-value {
//           display: block;
//           font-size: 1.1rem;
//           font-weight: 700;
//           color: #3b82f6;
//           margin-bottom: 0.25rem;
//         }

//         .about-stat-label {
//           font-size: 0.85rem;
//           color: #94a3b8;
//         }

//         .about-skills-section, .about-languages-section {
//           margin-bottom: 4rem;
//           opacity: 0;
//           transform: translateY(50px);
//           transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
//         }

//         .about-skills-section.about-visible, .about-languages-section.about-visible {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         .about-section-title {
//           font-weight: 600;
//           margin-bottom: 2rem;
//           color: #f8fafc;
//           position: relative;
//           padding-left: 1rem;
//           font-size: 2rem;
//         }

//         .about-section-title::before {
//           content: '';
//           position: absolute;
//           left: 0;
//           top: 50%;
//           transform: translateY(-50%);
//           width: 4px;
//           height: 2rem;
//           background: linear-gradient(180deg, #3b82f6, #1d4ed8);
//           border-radius: 2px;
//         }

//         .about-skills-container {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
//           gap: 2rem;
//         }

//         .about-skill-item {
//           background: rgba(30, 41, 59, 0.8);
//           backdrop-filter: blur(15px);
//           border: 1px solid rgba(59, 130, 246, 0.3);
//           border-radius: 20px;
//           padding: 2rem;
//           transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//           opacity: 0;
//           transform: translateY(30px) scale(0.95);
//           animation: about-skillSlideIn 0.8s ease-out forwards;
//           position: relative;
//           overflow: hidden;
//         }

//         .about-skill-item::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 2px;
//           background: linear-gradient(90deg, transparent, var(--skill-color), transparent);
//           transition: left 0.6s ease;
//         }

//         .about-skill-item:hover::before {
//           left: 100%;
//         }

//         .about-skill-item:hover {
//           border-color: rgba(59, 130, 246, 0.6);
//           transform: translateY(-8px) scale(1.02);
//           box-shadow: 
//             0 15px 35px rgba(59, 130, 246, 0.2),
//             0 5px 15px rgba(0, 0, 0, 0.1);
//         }

//         @keyframes about-skillSlideIn {
//           to {
//             opacity: 1;
//             transform: translateY(0) scale(1);
//           }
//         }

//         .about-skill-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-bottom: 1.5rem;
//         }

//         .about-skill-info {
//           display: flex;
//           align-items: center;
//           gap: 1rem;
//         }

//         .about-skill-icon {
//           font-size: 2rem;
//           filter: drop-shadow(0 0 10px rgba(59, 130, 246, 0.3));
//           animation: about-iconFloat 3s ease-in-out infinite;
//         }

//         @keyframes about-iconFloat {
//           0%, 100% { transform: translateY(0px) rotate(0deg); }
//           50% { transform: translateY(-5px) rotate(5deg); }
//         }

//         .about-skill-name {
//           font-weight: 700;
//           color: #f8fafc;
//           font-size: 1.1rem;
//         }

//         .about-skill-percent {
//           font-weight: 700;
//           color: #3b82f6;
//           font-size: 0.9rem;
//           padding: 0.25rem 0.75rem;
//           background: rgba(59, 130, 246, 0.1);
//           border-radius: 20px;
//           border: 1px solid rgba(59, 130, 246, 0.3);
//         }

//         .about-skill-bar-container {
//           width: 100%;
//           height: 12px;
//           background: rgba(51, 65, 85, 0.6);
//           border-radius: 10px;
//           overflow: hidden;
//           position: relative;
//           box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
//         }

//         .about-skill-bar-fill {
//           height: 100%;
//           border-radius: 10px;
//           transition: width 2s cubic-bezier(0.4, 0, 0.2, 1);
//           position: relative;
//           background: linear-gradient(
//             135deg, 
//             var(--skill-color) 0%, 
//             color-mix(in srgb, var(--skill-color) 70%, white) 50%,
//             var(--skill-color) 100%
//           );
//           box-shadow: 
//             0 0 20px rgba(59, 130, 246, 0.4),
//             inset 0 1px 0 rgba(255, 255, 255, 0.2);
//         }

//         .about-skill-bar-fill::after {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(
//             90deg, 
//             transparent, 
//             rgba(255, 255, 255, 0.6), 
//             transparent
//           );
//           animation: about-shimmer 3s infinite ease-in-out;
//           animation-delay: var(--shimmer-delay, 0s);
//         }

//         @keyframes about-shimmer {
//           0% { transform: translateX(-100%); }
//           100% { transform: translateX(100%); }
//         }

//         .about-languages-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
//           gap: 2.5rem;
//         }

//         .about-language-card {
//           background: rgba(30, 41, 59, 0.8);
//           backdrop-filter: blur(15px);
//           border: 1px solid rgba(59, 130, 246, 0.3);
//           border-radius: 24px;
//           padding: 2.5rem 1.5rem;
//           text-align: center;
//           transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
//           opacity: 0;
//           transform: translateY(40px) rotateX(15deg);
//           animation: about-langSlideUp 0.8s ease-out forwards;
//           position: relative;
//           overflow: hidden;
//         }

//         .about-language-card::before {
//           content: '';
//           position: absolute;
//           top: -50%;
//           left: -50%;
//           width: 200%;
//           height: 200%;
//           background: conic-gradient(
//             from 0deg at 50% 50%,
//             transparent 0deg,
//             var(--lang-color) 40deg,
//             transparent 80deg,
//             transparent 360deg
//           );
//           opacity: 0;
//           transition: opacity 0.4s ease;
//           animation: about-rotate 4s linear infinite;
//           z-index: -1;
//         }

//         .about-language-card:hover::before {
//           opacity: 0.1;
//         }

//         .about-language-card::after {
//           content: '';
//           position: absolute;
//           top: 2px;
//           left: 2px;
//           right: 2px;
//           bottom: 2px;
//           background: rgba(30, 41, 59, 0.9);
//           border-radius: 22px;
//           z-index: -1;
//         }

//         .about-language-card:hover {
//           border-color: rgba(59, 130, 246, 0.6);
//           transform: translateY(-12px) rotateX(0deg) scale(1.05);
//           box-shadow: 
//             0 20px 40px rgba(59, 130, 246, 0.25),
//             0 10px 20px rgba(0, 0, 0, 0.1);
//         }

//         @keyframes about-rotate {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(360deg); }
//         }

//         @keyframes about-langSlideUp {
//           to {
//             opacity: 1;
//             transform: translateY(0) rotateX(0deg);
//           }
//         }

//         .about-language-header {
//           margin-bottom: 2rem;
//         }

//         .about-language-name {
//           font-weight: 700;
//           color: #f8fafc;
//           margin-bottom: 0.75rem;
//           font-size: 1.15rem;
//           text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
//         }

//         .about-language-level {
//           color: #94a3b8;
//           font-weight: 600;
//           font-size: 0.9rem;
//         }

//         .about-language-progress-ring {
//           position: relative;
//           display: inline-block;
//           filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
//         }

//         .about-progress-ring {
//           transform: rotate(-90deg);
//           transition: transform 0.3s ease;
//         }

//         .about-language-card:hover .about-progress-ring {
//           transform: rotate(-90deg) scale(1.1);
//         }

//         .about-progress-ring-fill {
//           transition: stroke-dashoffset 2.5s cubic-bezier(0.4, 0, 0.2, 1);
//           stroke-linecap: round;
//           filter: drop-shadow(0 0 8px var(--lang-color));
//         }

//         .about-progress-text {
//           position: absolute;
//           top: 50%;
//           left: 50%;
//           transform: translate(-50%, -50%);
//           font-size: 0.9rem;
//           font-weight: 700;
//           color: #3b82f6;
//           text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
//           animation: about-textPulse 2s ease-in-out infinite;
//         }

//         @keyframes about-textPulse {
//           0%, 100% { transform: translate(-50%, -50%) scale(1); }
//           50% { transform: translate(-50%, -50%) scale(1.1); }
//         }

//         @media (max-width: 768px) {
//           .about-content-wrapper {
//             padding: 1rem;
//           }

//           .about-intro-content {
//             grid-template-columns: 1fr;
//             gap: 2rem;
//             text-align: center;
//           }

//           .about-main-title {
//             flex-direction: column;
//             gap: 0;
//             font-size: 2.5rem;
//           }

//           .about-greeting {
//             font-size: 1.1rem;
//           }

//           .about-name {
//             font-size: 1.75rem;
//           }

//           .about-role {
//             font-size: 1.25rem;
//           }

//           .about-description, .about-additional-info {
//             font-size: 0.95rem;
//           }

//           .about-section-title {
//             font-size: 1.5rem;
//           }

//           .about-skill-name {
//             font-size: 1rem;
//           }

//           .about-skill-percent {
//             font-size: 0.85rem;
//           }

//           .about-language-name {
//             font-size: 1rem;
//           }

//           .about-language-level, .about-progress-text {
//             font-size: 0.85rem;
//           }

//           .about-profile-image-container {
//             width: 150px;
//             height: 150px;
//           }

//           .about-initials {
//             font-size: 2rem;
//           }

//           .about-stat-value {
//             font-size: 1rem;
//           }

//           .about-stat-label {
//             font-size: 0.8rem;
//           }

//           .about-languages-grid {
//             grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
//             gap: 1.5rem;
//           }
//         }

//         @media (max-width: 480px) {
//           .about-content-wrapper {
//             padding: 0.5rem;
//           }

//           .about-intro-content {
//             gap: 1.5rem;
//           }

//           .about-main-title {
//             font-size: 2rem;
//           }

//           .about-greeting {
//             font-size: 1rem;
//           }

//           .about-name {
//             font-size: 1.5rem;
//           }

//           .about-role {
//             font-size: 1.1rem;
//           }

//           .about-description, .about-additional-info {
//             font-size: 0.9rem;
//           }

//           .about-section-title {
//             font-size: 1.25rem;
//           }

//           .about-skill-name {
//             font-size: 0.95rem;
//           }

//           .about-skill-percent {
//             font-size: 0.8rem;
//           }

//           .about-language-name {
//             font-size: 0.95rem;
//           }

//           .about-language-level, .about-progress-text {
//             font-size: 0.8rem;
//           }

//           .about-profile-image-container {
//             width: 120px;
//             height: 120px;
//           }

//           .about-initials {
//             font-size: 1.5rem;
//           }

//           .about-stat-value {
//             font-size: 0.9rem;
//           }

//           .about-stat-label {
//             font-size: 0.75rem;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default About;



// import React, { useState, useEffect, useRef } from 'react';
// import profileImage from "./me.png"

// const About = () => {
//   const [isVisible, setIsVisible] = useState({});
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
//   const [lastScrollY, setLastScrollY] = useState(0);
//   // const [profileImage, setProfileImage] = useState('/path/to/your/photo.jpg'); // Replace with actual path to your photo
//   const fileInputRef = useRef(null);

//   const skills = [
//     { name: 'React', icon: '⚛️', level: 90, color: '#61DAFB' },
//     { name: 'Node.js', icon: '🟢', level: 85, color: '#68A063' },
//     { name: 'HTML5', icon: '🌐', level: 95, color: '#E34F26' },
//     { name: 'CSS3', icon: '🎨', level: 90, color: '#1572B6' },
//     { name: 'React Native', icon: '📱', level: 80, color: '#61DAFB' },
//     { name: 'Pega', icon: '⚙️', level: 75, color: '#1E4F97' },
//     { name: 'JavaScript', icon: '📜', level: 88, color: '#F7DF1E' }
//   ];

//   const programmingLanguages = [
//     { name: 'C++', level: 80, color: '#00599C' },
//     { name: 'C', level: 75, color: '#A8B9CC' },
//     { name: 'Python', level: 85, color: '#3776AB' },
//     { name: 'Java', level: 80, color: '#ED8B00' }
//   ];

//   useEffect(() => {
//     let lastScrollYValue = window.scrollY;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           const isIntersecting = entry.isIntersecting;
//           const elementId = entry.target.id;
//           const isScrollingDown = window.scrollY > lastScrollYValue;

//           if (isIntersecting && isScrollingDown) {
//             setIsVisible(prev => ({
//               ...prev,
//               [elementId]: true
//             }));
//           }
//         });
//         lastScrollYValue = window.scrollY;
//       },
//       { 
//         threshold: [0, 0.1, 0.5, 1],
//         rootMargin: '-50px 0px -50px 0px'
//       }
//     );

//     const elements = document.querySelectorAll('[id^="about-reveal-"]');
//     elements.forEach(el => observer.observe(el));

//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     const handleScroll = () => {
//       setLastScrollY(window.scrollY);
//     };

//     const handleMouseMove = (e) => {
//       setMousePosition({ x: e.clientX, y: e.clientY });
//     };

//     window.addEventListener('scroll', handleScroll);
//     window.addEventListener('mousemove', handleMouseMove);
    
//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//       window.removeEventListener('mousemove', handleMouseMove);
//     };
//   }, []);

//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (e) => {
//         setProfileImage(e.target.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const triggerFileInput = () => {
//     fileInputRef.current?.click();
//   };

//   return (
//     <div className="about-about-container" id="about">
//       <input
//         type="file"
//         ref={fileInputRef}
//         onChange={handleImageUpload}
//         accept="image/*"
//         style={{ display: 'none' }}
//       />

//       <div className="about-background-elements">
//         <div className="about-floating-shape about-shape-1"></div>
//         <div className="about-floating-shape about-shape-2"></div>
//         <div className="about-floating-shape about-shape-3"></div>
//         <div className="about-floating-shape about-shape-4"></div>
//       </div>

//       <div 
//         className="about-mouse-follower"
//         style={{
//           transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
//         }}
//       ></div>

//       <div className="about-content-wrapper">
//         {/* Header Section */}
//         <section 
//           id="about-reveal-header" 
//           className={`about-header-section ${isVisible['about-reveal-header'] ? 'about-visible' : ''}`}
//         >
//           <h1 className="about-main-title">
//             <span className="about-title-word">About</span>
//             <span className="about-title-word about-accent">Me</span>
//           </h1>
//           <div className="about-title-underline"></div>
//         </section>

//         {/* Introduction with Photo */}
//         <section 
//           id="about-reveal-intro" 
//           className={`about-intro-section ${isVisible['about-reveal-intro'] ? 'about-visible' : ''}`}
//         >
//           <div className="about-intro-content">
//             <div className="about-intro-text">
//               <p className="about-role">Full Stack Developer</p>
//               <p className="about-description">
//                 I am a skilled Full Stack Developer with a strong command of HTML5, CSS, JavaScript, 
//                 React.js, Express.js, MongoDB (MERN Stack), and mobile application development using 
//                 React Native. I also have experience with Pega for building enterprise applications.
//               </p>
//               <p className="about-additional-info">
//                 I'm a competitive programmer with experience in C++, C, Python, and Java, 
//                 allowing me to work efficiently to meet client needs.
//               </p>
//             </div>
            
//             <div className="about-profile-section">
//               <div className="about-profile-image-container" onClick={triggerFileInput}>
//                 <img 
//                   src={profileImage} 
//                   alt="Profile" 
//                   className="about-profile-photo"
//                 />
//                 <div className="about-profile-glow"></div>
//               </div>
              
//               <div className="about-quick-stats">
//                 <div className="about-stat-card">
//                   <span className="about-stat-value">45</span>
//                   <span className="about-stat-label">WPM</span>
//                 </div>
//                 <div className="about-stat-card">
//                   <span className="about-stat-value">5+</span>
//                   <span className="about-stat-label">Languages</span>
//                 </div>
//                 <div className="about-stat-card">
//                   <span className="about-stat-value">MERN</span>
//                   <span className="about-stat-label">Stack</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Skills Section */}
//         <section 
//           id="about-reveal-skills" 
//           className={`about-skills-section ${isVisible['about-reveal-skills'] ? 'about-visible' : ''}`}
//         >
//           <h3 className="about-section-title">Main Skills</h3>
//           <div className="about-skills-container">
//             {skills.map((skill, index) => (
//               <div 
//                 key={skill.name} 
//                 className="about-skill-item"
//                 style={{ 
//                   animationDelay: `${index * 0.1}s`,
//                   '--skill-color': skill.color
//                 }}
//               >
//                 <div className="about-skill-header">
//                   <div className="about-skill-info">
//                     <span className="about-skill-icon">{skill.icon}</span>
//                     <span className="about-skill-name">{skill.name}</span>
//                   </div>
//                   <span className="about-skill-percent">{skill.level}%</span>
//                 </div>
//                 <div className="about-skill-bar-container">
//                   <div 
//                     className="about-skill-bar-fill"
//                     style={{ 
//                       width: isVisible['about-reveal-skills'] ? `${skill.level}%` : '0%',
//                       backgroundColor: skill.color
//                     }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Programming Languages */}
//         <section 
//           id="about-reveal-languages" 
//           className={`about-languages-section ${isVisible['about-reveal-languages'] ? 'about-visible' : ''}`}
//         >
//           <h3 className="about-section-title">Programming Languages</h3>
//           <div className="about-languages-grid">
//             {programmingLanguages.map((lang, index) => (
//               <div 
//                 key={lang.name} 
//                 className="about-language-card"
//                 style={{ 
//                   animationDelay: `${index * 0.15}s`,
//                   '--lang-color': lang.color
//                 }}
//               >
//                 <div className="about-language-header">
//                   <h4 className="about-language-name">{lang.name}</h4>
//                   <span className="about-language-level">{lang.level}%</span>
//                 </div>
//                 <div className="about-language-progress-ring">
//                   <svg className="about-progress-ring" width="80" height="80">
//                     <circle
//                       className="about-progress-ring-bg"
//                       stroke="rgba(51, 65, 85, 0.3)"
//                       strokeWidth="6"
//                       fill="transparent"
//                       r="32"
//                       cx="40"
//                       cy="40"
//                     />
//                     <circle
//                       className="about-progress-ring-fill"
//                       stroke={lang.color}
//                       strokeWidth="6"
//                       fill="transparent"
//                       r="32"
//                       cx="40"
//                       cy="40"
//                       style={{
//                         strokeDasharray: `${2 * Math.PI * 32}`,
//                         strokeDashoffset: isVisible['about-reveal-languages'] 
//                           ? `${2 * Math.PI * 32 * (1 - lang.level / 100)}`
//                           : `${2 * Math.PI * 32}`
//                       }}
//                     />
//                   </svg>
//                   <span className="about-progress-text">{lang.level}%</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>
//       </div>

//       <style jsx>{`
//         * {
//           margin: 0;
//           padding: 0;
//           box-sizing: border-box;
//         }

//         html, body {
//           overflow-x: hidden;
//           width: 100%;
//         }

//         .about-about-container {
//           width: 100%;
//           max-width: 100vw;
//           min-height: 100vh;
//           background: 
//             linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #334155 75%, #475569 100%),
//             radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
//             radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%);
//           color: #e2e8f0;
//           position: relative;
//           overflow-x: hidden;
//           animation: about-backgroundShift 20s ease-in-out infinite;
//         }

//         @keyframes about-backgroundShift {
//           0%, 100% { 
//             background-position: 0% 50%, 20% 80%, 80% 20%; 
//           }
//           50% { 
//             background-position: 100% 50%, 80% 20%, 20% 80%; 
//           }
//         }

//         .about-background-elements {
//           position: fixed;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           pointer-events: none;
//           z-index: 0;
//           overflow: hidden;
//         }

//         .about-floating-shape {
//           position: absolute;
//           background: linear-gradient(45deg, #1e40af, #3b82f6);
//           border-radius: 50%;
//           opacity: 0.08;
//           animation: about-float 12s ease-in-out infinite;
//           filter: blur(1px);
//         }

//         .about-shape-1 {
//           width: 100px;
//           height: 100px;
//           top: 8%;
//           left: 8%;
//           animation-delay: 0s;
//           background: radial-gradient(circle, #3b82f6, #1e40af);
//         }

//         .about-shape-2 {
//           width: 150px;
//           height: 150px;
//           top: 55%;
//           right: 10%;
//           animation-delay: 3s;
//           background: radial-gradient(circle, #8b5cf6, #3b82f6);
//         }

//         .about-shape-3 {
//           width: 80px;
//           height: 80px;
//           bottom: 25%;
//           left: 15%;
//           animation-delay: 6s;
//           background: radial-gradient(circle, #06b6d4, #3b82f6);
//         }

//         .about-shape-4 {
//           width: 120px;
//           height: 120px;
//           top: 25%;
//           right: 35%;
//           animation-delay: 9s;
//           background: radial-gradient(circle, #10b981, #3b82f6);
//         }

//         @keyframes about-float {
//           0%, 100% { 
//             transform: translateY(0px) rotate(0deg) scale(1);
//             opacity: 0.08;
//           }
//           25% { 
//             transform: translateY(-25px) rotate(5deg) scale(1.1);
//             opacity: 0.12;
//           }
//           50% { 
//             transform: translateY(-15px) rotate(-3deg) scale(0.9);
//             opacity: 0.06;
//           }
//           75% { 
//             transform: translateY(-20px) rotate(4deg) scale(1.05);
//             opacity: 0.1;
//           }
//         }

//         .about-mouse-follower {
//           position: fixed;
//           width: 20px;
//           height: 20px;
//           background: radial-gradient(circle, #3b82f6 0%, rgba(59, 130, 246, 0.6) 40%, transparent 70%);
//           border-radius: 50%;
//           pointer-events: none;
//           z-index: 1;
//           opacity: 0.7;
//           transition: transform 0.15s ease-out, opacity 0.3s ease;
//           margin-left: -10px;
//           margin-top: -10px;
//           box-shadow: 0 0 15px rgba(59, 130, 246, 0.4);
//           animation: about-mousePulse 2s ease-in-out infinite;
//         }

//         @keyframes about-mousePulse {
//           0%, 100% { transform: scale(1); opacity: 0.7; }
//           50% { transform: scale(1.2); opacity: 0.4; }
//         }

//         .about-content-wrapper {
//           position: relative;
//           z-index: 2;
//           max-width: 1200px;
//           margin: 0 auto;
//           padding: 2rem;
//           width: 100%;
//           box-sizing: border-box;
//         }

//         .about-header-section {
//           text-align: center;
//           margin-bottom: 4rem;
//           opacity: 0;
//           transform: translateY(50px);
//           transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
//         }

//         .about-header-section.about-visible {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         .about-main-title {
//           font-weight: 700;
//           margin-bottom: 1rem;
//           display: flex;
//           justify-content: center;
//           gap: 1rem;
//           font-size: 3.5rem;
//           flex-wrap: wrap;
//         }

//         .about-title-word {
//           display: inline-block;
//           animation: about-titleSlide 1s ease-out forwards;
//           opacity: 0;
//           transform: translateY(50px);
//         }

//         .about-title-word:nth-child(1) {
//           animation-delay: 0.2s;
//         }

//         .about-title-word.about-accent {
//           background: linear-gradient(45deg, #3b82f6, #1d4ed8);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           animation-delay: 0.4s;
//         }

//         .about-title-underline {
//           width: 0;
//           height: 4px;
//           background: linear-gradient(90deg, #3b82f6, #1d4ed8);
//           margin: 0 auto;
//           animation: about-underlineExpand 1s ease-out 0.6s forwards;
//         }

//         @keyframes about-titleSlide {
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes about-underlineExpand {
//           to {
//             width: 200px;
//           }
//         }

//         .about-intro-section {
//           margin-bottom: 4rem;
//           opacity: 0;
//           transform: translateY(50px);
//           transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
//         }

//         .about-intro-section.about-visible {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         .about-intro-content {
//           display: grid;
//           grid-template-columns: 2fr 1fr;
//           gap: 2rem;
//           align-items: start;
//         }

//         .about-role {
//           color: #3b82f6;
//           margin-bottom: 1.5rem;
//           font-weight: 600;
//           font-size: 1.8rem;
//         }

//         .about-description, .about-additional-info {
//           line-height: 1.7;
//           color: #cbd5e1;
//           margin-bottom: 1rem;
//           font-size: 1.2rem;
//         }

//         .about-profile-section {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           gap: 1.5rem;
//         }

//         .about-profile-image-container {
//           position: relative;
//           width: 200px;
//           height: 200px;
//           cursor: pointer;
//           transition: transform 0.3s ease;
//         }

//         .about-profile-image-container:hover {
//           transform: scale(1.05);
//         }

//         .about-profile-photo {
//           width: 100%;
//           height: 100%;
//           border-radius: 50%;
//           object-fit: cover;
//           border: 4px solid #3b82f6;
//           box-shadow: 0 0 30px rgba(59, 130, 246, 0.3);
//         }

//         .about-profile-glow {
//           position: absolute;
//           top: 50%;
//           left: 50%;
//           transform: translate(-50%, -50%);
//           width: 220px;
//           height: 220px;
//           background: radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%);
//           border-radius: 50%;
//           z-index: -1;
//           animation: about-pulse 3s ease-in-out infinite;
//         }

//         @keyframes about-pulse {
//           0%, 100% { opacity: 0.2; transform: translate(-50%, -50%) scale(1); }
//           50% { opacity: 0.4; transform: translate(-50%, -50%) scale(1.1); }
//         }

//         .about-quick-stats {
//           display: flex;
//           gap: 1rem;
//           justify-content: center;
//           flex-wrap: wrap;
//         }

//         .about-stat-card {
//           background: rgba(30, 41, 59, 0.8);
//           backdrop-filter: blur(10px);
//           border: 1px solid rgba(59, 130, 246, 0.3);
//           border-radius: 12px;
//           padding: 1rem;
//           text-align: center;
//           min-width: 70px;
//           transition: all 0.3s ease;
//         }

//         .about-stat-card:hover {
//           border-color: rgba(59, 130, 246, 0.6);
//           transform: translateY(-2px);
//         }

//         .about-stat-value {
//           display: block;
//           font-size: 1.1rem;
//           font-weight: 700;
//           color: #3b82f6;
//           margin-bottom: 0.25rem;
//         }

//         .about-stat-label {
//           font-size: 0.85rem;
//           color: #94a3b8;
//         }

//         .about-skills-section, .about-languages-section {
//           margin-bottom: 4rem;
//           opacity: 0;
//           transform: translateY(50px);
//           transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
//         }

//         .about-skills-section.about-visible, .about-languages-section.about-visible {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         .about-section-title {
//           font-weight: 600;
//           margin-bottom: 2rem;
//           color: #f8fafc;
//           position: relative;
//           padding-left: 1rem;
//           font-size: 2rem;
//         }

//         .about-section-title::before {
//           content: '';
//           position: absolute;
//           left: 0;
//           top: 50%;
//           transform: translateY(-50%);
//           width: 4px;
//           height: 2rem;
//           background: linear-gradient(180deg, #3b82f6, #1d4ed8);
//           border-radius: 2px;
//         }

//         .about-skills-container {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//           gap: 1.5rem;
//         }

//         .about-skill-item {
//           background: rgba(30, 41, 59, 0.8);
//           backdrop-filter: blur(15px);
//           border: 1px solid rgba(59, 130, 246, 0.3);
//           border-radius: 20px;
//           padding: 1.5rem;
//           transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//           opacity: 0;
//           transform: translateY(30px) scale(0.95);
//           animation: about-skillSlideIn 0.8s ease-out forwards;
//           position: relative;
//           overflow: hidden;
//         }

//         .about-skill-item::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 2px;
//           background: linear-gradient(90deg, transparent, var(--skill-color), transparent);
//           transition: left 0.6s ease;
//         }

//         .about-skill-item:hover::before {
//           left: 100%;
//         }

//         .about-skill-item:hover {
//           border-color: rgba(59, 130, 246, 0.6);
//           transform: translateY(-8px) scale(1.02);
//           box-shadow: 
//             0 15px 35px rgba(59, 130, 246, 0.2),
//             0 5px 15px rgba(0, 0, 0, 0.1);
//         }

//         @keyframes about-skillSlideIn {
//           to {
//             opacity: 1;
//             transform: translateY(0) scale(1);
//           }
//         }

//         .about-skill-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-bottom: 1.5rem;
//         }

//         .about-skill-info {
//           display: flex;
//           align-items: center;
//           gap: 1rem;
//         }

//         .about-skill-icon {
//           font-size: 2rem;
//           filter: drop-shadow(0 0 10px rgba(59, 130, 246, 0.3));
//           animation: about-iconFloat 3s ease-in-out infinite;
//         }

//         @keyframes about-iconFloat {
//           0%, 100% { transform: translateY(0px) rotate(0deg); }
//           50% { transform: translateY(-5px) rotate(5deg); }
//         }

//         .about-skill-name {
//           font-weight: 700;
//           color: #f8fafc;
//           font-size: 1.1rem;
//         }

//         .about-skill-percent {
//           font-weight: 700;
//           color: #3b82f6;
//           font-size: 0.9rem;
//           padding: 0.25rem 0.75rem;
//           background: rgba(59, 130, 246, 0.1);
//           border-radius: 20px;
//           border: 1px solid rgba(59, 130, 246, 0.3);
//         }

//         .about-skill-bar-container {
//           width: 100%;
//           height: 12px;
//           background: rgba(51, 65, 85, 0.6);
//           border-radius: 10px;
//           overflow: hidden;
//           position: relative;
//           box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
//         }

//         .about-skill-bar-fill {
//           height: 100%;
//           border-radius: 10px;
//           transition: width 2s cubic-bezier(0.4, 0, 0.2, 1);
//           position: relative;
//           background: linear-gradient(
//             135deg, 
//             var(--skill-color) 0%, 
//             color-mix(in srgb, var(--skill-color) 70%, white) 50%,
//             var(--skill-color) 100%
//           );
//           box-shadow: 
//             0 0 20px rgba(59, 130, 246, 0.4),
//             inset 0 1px 0 rgba(255, 255, 255, 0.2);
//         }

//         .about-skill-bar-fill::after {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(
//             90deg, 
//             transparent, 
//             rgba(255, 255, 255, 0.6), 
//             transparent
//           );
//           animation: about-shimmer 3s infinite ease-in-out;
//           animation-delay: var(--shimmer-delay, 0s);
//         }

//         @keyframes about-shimmer {
//           0% { transform: translateX(-100%); }
//           100% { transform: translateX(100%); }
//         }

//         .about-languages-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
//           gap: 2rem;
//         }

//         .about-language-card {
//           background: rgba(30, 41, 59, 0.8);
//           backdrop-filter: blur(15px);
//           border: 1px solid rgba(59, 130, 246, 0.3);
//           border-radius: 24px;
//           padding: 2rem 1.5rem;
//           text-align: center;
//           transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
//           opacity: 0;
//           transform: translateY(40px) rotateX(15deg);
//           animation: about-langSlideUp 0.8s ease-out forwards;
//           position: relative;
//           overflow: hidden;
//         }

//         .about-language-card::before {
//           content: '';
//           position: absolute;
//           top: -50%;
//           left: -50%;
//           width: 200%;
//           height: 200%;
//           background: conic-gradient(
//             from 0deg at 50% 50%,
//             transparent 0deg,
//             var(--lang-color) 40deg,
//             transparent 80deg,
//             transparent 360deg
//           );
//           opacity: 0;
//           transition: opacity 0.4s ease;
//           animation: about-rotate 4s linear infinite;
//           z-index: -1;
//         }

//         .about-language-card:hover::before {
//           opacity: 0.1;
//         }

//         .about-language-card::after {
//           content: '';
//           position: absolute;
//           top: 2px;
//           left: 2px;
//           right: 2px;
//           bottom: 2px;
//           background: rgba(30, 41, 59, 0.9);
//           border-radius: 22px;
//           z-index: -1;
//         }

//         .about-language-card:hover {
//           border-color: rgba(59, 130, 246, 0.6);
//           transform: translateY(-12px) rotateX(0deg) scale(1.05);
//           box-shadow: 
//             0 20px 40px rgba(59, 130, 246, 0.25),
//             0 10px 20px rgba(0, 0, 0, 0.1);
//         }

//         @keyframes about-rotate {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(360deg); }
//         }

//         @keyframes about-langSlideUp {
//           to {
//             opacity: 1;
//             transform: translateY(0) rotateX(0deg);
//           }
//         }

//         .about-language-header {
//           margin-bottom: 2rem;
//         }

//         .about-language-name {
//           font-weight: 700;
//           color: #f8fafc;
//           margin-bottom: 0.75rem;
//           font-size: 1.15rem;
//           text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
//         }

//         .about-language-level {
//           color: #94a3b8;
//           font-weight: 600;
//           font-size: 0.9rem;
//         }

//         .about-language-progress-ring {
//           position: relative;
//           display: inline-block;
//           filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
//         }

//         .about-progress-ring {
//           transform: rotate(-90deg);
//           transition: transform 0.3s ease;
//         }

//         .about-language-card:hover .about-progress-ring {
//           transform: rotate(-90deg) scale(1.1);
//         }

//         .about-progress-ring-fill {
//           transition: stroke-dashoffset 2.5s cubic-bezier(0.4, 0, 0.2, 1);
//           stroke-linecap: round;
//           filter: drop-shadow(0 0 8px var(--lang-color));
//         }

//         .about-progress-text {
//           position: absolute;
//           top: 50%;
//           left: 50%;
//           transform: translate(-50%, -50%);
//           font-size: 0.9rem;
//           font-weight: 700;
//           color: #3b82f6;
//           text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
//           animation: about-textPulse 2s ease-in-out infinite;
//         }

//         @keyframes about-textPulse {
//           0%, 100% { transform: translate(-50%, -50%) scale(1); }
//           50% { transform: translate(-50%, -50%) scale(1.1); }
//         }

//         @media (max-width: 768px) {
//           .about-content-wrapper {
//             padding: 1rem;
//           }

//           .about-intro-content {
//             grid-template-columns: 1fr;
//             gap: 1.5rem;
//             text-align: center;
//           }

//           .about-main-title {
//             font-size: 2.5rem;
//             gap: 0;
//           }

//           .about-role {
//             font-size: 1.25rem;
//           }

//           .about-description, .about-additional-info {
//             font-size: 0.95rem;
//           }

//           .about-section-title {
//             font-size: 1.5rem;
//           }

//           .about-skill-name {
//             font-size: 1rem;
//           }

//           .about-skill-percent {
//             font-size: 0.85rem;
//           }

//           .about-language-name {
//             font-size: 1rem;
//           }

//           .about-language-level, .about-progress-text {
//             font-size: 0.85rem;
//           }

//           .about-profile-image-container {
//             width: 150px;
//             height: 150px;
//           }

//           .about-profile-glow {
//             width: 170px;
//             height: 170px;
//           }

//           .about-stat-value {
//             font-size: 1rem;
//           }

//           .about-stat-label {
//             font-size: 0.8rem;
//           }

//           .about-skills-container {
//             grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
//             gap: 1rem;
//           }

//           .about-languages-grid {
//             grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
//             gap: 1rem;
//           }

//           .about-skill-item {
//             padding: 1.2rem;
//           }

//           .about-language-card {
//             padding: 1.5rem 1rem;
//           }
//         }

//         @media (max-width: 480px) {
//           .about-content-wrapper {
//             padding: 0.5rem;
//           }

//           .about-main-title {
//             font-size: 2rem;
//           }

//           .about-role {
//             font-size: 1.1rem;
//           }

//           .about-description, .about-additional-info {
//             font-size: 0.9rem;
//           }

//           .about-section-title {
//             font-size: 1.25rem;
//           }

//           .about-skill-name {
//             font-size: 0.95rem;
//           }

//           .about-skill-percent {
//             font-size: 0.8rem;
//           }

//           .about-language-name {
//             font-size: 0.95rem;
//           }

//           .about-language-level, .about-progress-text {
//             font-size: 0.8rem;
//           }

//           .about-profile-image-container {
//             width: 120px;
//             height: 120px;
//           }

//           .about-profile-glow {
//             width: 140px;
//             height: 140px;
//           }

//           .about-stat-value {
//             font-size: 0.9rem;
//           }

//           .about-stat-label {
//             font-size: 0.75rem;
//           }

//           .about-skills-container {
//             grid-template-columns: 1fr;
//             gap: 0.8rem;
//           }

//           .about-languages-grid {
//             grid-template-columns: 1fr;
//             gap: 0.8rem;
//           }

//           .about-skill-item {
//             padding: 1rem;
//           }

//           .about-language-card {
//             padding: 1.2rem 0.8rem;
//           }

//           .about-progress-ring {
//             width: 60px;
//             height: 60px;
//           }

//           .about-progress-ring circle {
//             r: 24;
//             cx: 30;
//             cy: 30;
//           }
//         }

//         @media (max-width: 345px) {
//           .about-content-wrapper {
//             padding: 0.3rem;
//           }

//           .about-main-title {
//             font-size: 1.8rem;
//           }

//           .about-role {
//             font-size: 1rem;
//           }

//           .about-description, .about-additional-info {
//             font-size: 0.85rem;
//           }

//           .about-section-title {
//             font-size: 1.2rem;
//             padding-left: 0.6rem;
//           }

//           .about-section-title::before {
//             width: 3px;
//             height: 1.5rem;
//           }

//           .about-skill-name {
//             font-size: 0.9rem;
//           }

//           .about-skill-icon {
//             font-size: 1.5rem;
//           }

//           .about-skill-percent {
//             font-size: 0.75rem;
//             padding: 0.2rem 0.5rem;
//           }

//           .about-language-name {
//             font-size: 0.9rem;
//           }

//           .about-language-level, .about-progress-text {
//             font-size: 0.75rem;
//           }

//           .about-profile-image-container {
//             width: 100px;
//             height: 100px;
//           }

//           .about-profile-glow {
//             width: 120px;
//             height: 120px;
//           }

//           .about-stat-value {
//             font-size: 0.85rem;
//           }

//           .about-stat-label {
//             font-size: 0.7rem;
//           }

//           .about-skill-item {
//             padding: 0.8rem;
//           }

//           .about-language-card {
//             padding: 1rem 0.6rem;
//           }

//           .about-progress-ring {
//             width: 50px;
//             height: 50px;
//           }

//           .about-progress-ring circle {
//             r: 20;
//             cx: 25;
//             cy: 25;
//           }

//           .about-floating-shape {
//             transform: scale(0.8);
//           }

//           .about-mouse-follower {
//             width: 15px;
//             height: 15px;
//             margin-left: -7.5px;
//             margin-top: -7.5px;
//           }
//         }

//         @media (max-width: 320px) {
//           .about-content-wrapper {
//             padding: 0.2rem;
//           }

//           .about-main-title {
//             font-size: 1.6rem;
//           }

//           .about-role {
//             font-size: 0.95rem;
//           }

//           .about-description, .about-additional-info {
//             font-size: 0.8rem;
//           }

//           .about-section-title {
//             font-size: 1.1rem;
//             padding-left: 0.5rem;
//           }

//           .about-section-title::before {
//             width: 2px;
//             height: 1.2rem;
//           }

//           .about-skill-name {
//             font-size: 0.85rem;
//           }

//           .about-skill-icon {
//             font-size: 1.3rem;
//           }

//           .about-skill-percent {
//             font-size: 0.7rem;
//             padding: 0.15rem 0.4rem;
//           }

//           .about-language-name {
//             font-size: 0.85rem;
//           }

//           .about-language-level, .about-progress-text {
//             font-size: 0.7rem;
//           }

//           .about-profile-image-container {
//             width: 90px;
//             height: 90px;
//           }

//           .about-profile-glow {
//             width: 110px;
//             height: 110px;
//           }

//           .about-stat-value {
//             font-size: 0.8rem;
//           }

//           .about-stat-label {
//             font-size: 0.65rem;
//           }

//           .about-skill-item {
//             padding: 0.7rem;
//           }

//           .about-language-card {
//             padding: 0.8rem 0.5rem;
//           }

//           .about-progress-ring {
//             width: 45px;
//             height: 45px;
//           }

//           .about-progress-ring circle {
//             r: 18;
//             cx: 22.5;
//             cy: 22.5;
//           }

//           .about-floating-shape {
//             transform: scale(0.7);
//           }

//           .about-mouse-follower {
//             width: 12px;
//             height: 12px;
//             margin-left: -6px;
//             margin-top: -6px;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default About;


import React, { useState, useEffect, useRef } from 'react';
import profileImage from "./me.png";

const About = () => {
  const [isVisible, setIsVisible] = useState({});
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [lastScrollY, setLastScrollY] = useState(0);
  const fileInputRef = useRef(null);

  const skills = [
    { name: 'React', icon: '⚛️', level: 90, color: '#61DAFB' },
    { name: 'Node.js', icon: '🟢', level: 85, color: '#68A063' },
    { name: 'HTML5', icon: '🌐', level: 95, color: '#E34F26' },
    { name: 'CSS3', icon: '🎨', level: 90, color: '#1572B6' },
    { name: 'React Native', icon: '📱', level: 80, color: '#61DAFB' },
    { name: 'Pega', icon: '⚙️', level: 75, color: '#1E4F97' },
    { name: 'JavaScript', icon: '📜', level: 88, color: '#F7DF1E' }
  ];

  const programmingLanguages = [
    { name: 'C++', level: 80, color: '#00599C' },
    { name: 'C', level: 75, color: '#A8B9CC' },
    { name: 'Python', level: 85, color: '#3776AB' },
    { name: 'Java', level: 80, color: '#ED8B00' }
  ];

  useEffect(() => {
    let lastScrollYValue = window.scrollY;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const isIntersecting = entry.isIntersecting;
          const elementId = entry.target.id;
          const isScrollingDown = window.scrollY > lastScrollYValue;

          if (isIntersecting && isScrollingDown) {
            setIsVisible(prev => ({
              ...prev,
              [elementId]: true
            }));
          }
        });
        lastScrollYValue = window.scrollY;
      },
      { 
        threshold: [0, 0.1, 0.5, 1],
        rootMargin: '-50px 0px -50px 0px'
      }
    );

    const elements = document.querySelectorAll('[id^="about-reveal-"]');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setLastScrollY(window.scrollY);
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="about-about-container" id="about">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImageUpload}
        accept="image/*"
        style={{ display: 'none' }}
      />

      <div className="about-background-elements">
        <div className="about-floating-shape about-shape-1"></div>
        <div className="about-floating-shape about-shape-2"></div>
        <div className="about-floating-shape about-shape-3"></div>
        <div className="about-floating-shape about-shape-4"></div>
      </div>

      <div 
        className="about-mouse-follower"
        style={{
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
        }}
      ></div>

      <div className="about-content-wrapper">
        {/* Header Section */}
        <section 
          id="about-reveal-header" 
          className={`about-header-section ${isVisible['about-reveal-header'] ? 'about-visible' : ''}`}
        >
          <h1 className="about-main-title">
            <span className="about-title-word">About</span>
            <span className="about-title-word about-accent">Me</span>
          </h1>
          <div className="about-title-underline"></div>
        </section>

        {/* Introduction with Photo */}
        <section 
          id="about-reveal-intro" 
          className={`about-intro-section ${isVisible['about-reveal-intro'] ? 'about-visible' : ''}`}
        >
          <div className="about-intro-content">
            <div className="about-intro-text">
              <p className="about-role">Full Stack Developer</p>
              <p className="about-description">
                I am a skilled Full Stack Developer with a strong command of HTML5, CSS, JavaScript, 
                React.js, Express.js, MongoDB (MERN Stack), and mobile application development using 
                React Native. I also have experience with Pega for building enterprise applications.
              </p>
              <p className="about-additional-info">
                I'm a competitive programmer with experience in C++, C, Python, and Java, 
                allowing me to work efficiently to meet client needs.
              </p>
            </div>
            
            <div className="about-profile-section">
              <div className="about-profile-image-container" onClick={triggerFileInput}>
                <img 
                  src={profileImage} 
                  alt="Profile" 
                  className="about-profile-photo"
                />
                <div className="about-profile-glow"></div>
              </div>
              
              <div className="about-quick-stats">
                <div className="about-stat-card">
                  <span className="about-stat-value">45</span>
                  <span className="about-stat-label">WPM</span>
                </div>
                <div className="about-stat-card">
                  <span className="about-stat-value">5+</span>
                  <span className="about-stat-label">Languages</span>
                </div>
                <div className="about-stat-card">
                  <span className="about-stat-value">MERN</span>
                  <span className="about-stat-label">Stack</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section 
          id="about-reveal-skills" 
          className={`about-skills-section ${isVisible['about-reveal-skills'] ? 'about-visible' : ''}`}
        >
          <h3 className="about-section-title">Main Skills</h3>
          <div className="about-skills-container">
            {skills.map((skill, index) => (
              <div 
                key={skill.name} 
                className="about-skill-item"
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  '--skill-color': skill.color
                }}
              >
                <div className="about-skill-header">
                  <div className="about-skill-info">
                    <span className="about-skill-icon">{skill.icon}</span>
                    <span className="about-skill-name">{skill.name}</span>
                  </div>
                  <span className="about-skill-percent">{skill.level}%</span>
                </div>
                <div className="about-skill-bar-container">
                  <div 
                    className="about-skill-bar-fill"
                    style={{ 
                      width: isVisible['about-reveal-skills'] ? `${skill.level}%` : '0%',
                      backgroundColor: skill.color
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Programming Languages */}
        <section 
          id="about-reveal-languages" 
          className={`about-languages-section ${isVisible['about-reveal-languages'] ? 'about-visible' : ''}`}
        >
          <h3 className="about-section-title">Programming Languages</h3>
          <div className="about-languages-grid">
            {programmingLanguages.map((lang, index) => (
              <div 
                key={lang.name} 
                className="about-language-card"
                style={{ 
                  animationDelay: `${index * 0.15}s`,
                  '--lang-color': lang.color
                }}
              >
                <div className="about-language-header">
                  <h4 className="about-language-name">{lang.name}</h4>
                  <span className="about-language-level">{lang.level}%</span>
                </div>
                <div className="about-language-progress-ring">
                  <svg className="about-progress-ring" width="80" height="80">
                    <circle
                      className="about-progress-ring-bg"
                      stroke="rgba(51, 65, 85, 0.3)"
                      strokeWidth="6"
                      fill="transparent"
                      r="32"
                      cx="40"
                      cy="40"
                    />
                    <circle
                      className="about-progress-ring-fill"
                      stroke={lang.color}
                      strokeWidth="6"
                      fill="transparent"
                      r="32"
                      cx="40"
                      cy="40"
                      style={{
                        strokeDasharray: `${2 * Math.PI * 32}`,
                        strokeDashoffset: isVisible['about-reveal-languages'] 
                          ? `${2 * Math.PI * 32 * (1 - lang.level / 100)}`
                          : `${2 * Math.PI * 32}`
                      }}
                    />
                  </svg>
                  <span className="about-progress-text">{lang.level}%</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html, body {
          overflow-x: hidden;
          width: 100%;
        }

        .about-about-container {
          width: 100%;
          max-width: 100vw;
          min-height: 100vh;
          background: 
            linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #334155 75%, #475569 100%),
            radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%);
          color: #e2e8f0;
          position: relative;
          overflow-x: hidden;
          animation: about-backgroundShift 20s ease-in-out infinite;
        }

        @keyframes about-backgroundShift {
          0%, 100% { 
            background-position: 0% 50%, 20% 80%, 80% 20%; 
          }
          50% { 
            background-position: 100% 50%, 80% 20%, 20% 80%; 
          }
        }

        .about-background-elements {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }

        .about-floating-shape {
          position: absolute;
          background: linear-gradient(45deg, #1e40af, #3b82f6);
          border-radius: 50%;
          opacity: 0.08;
          animation: about-float 12s ease-in-out infinite;
          filter: blur(1px);
        }

        .about-shape-1 {
          width: 100px;
          height: 100px;
          top: 8%;
          left: 8%;
          animation-delay: 0s;
          background: radial-gradient(circle, #3b82f6, #1e40af);
        }

        .about-shape-2 {
          width: 150px;
          height: 150px;
          top: 55%;
          right: 10%;
          animation-delay: 3s;
          background: radial-gradient(circle, #8b5cf6, #3b82f6);
        }

        .about-shape-3 {
          width: 80px;
          height: 80px;
          bottom: 25%;
          left: 15%;
          animation-delay: 6s;
          background: radial-gradient(circle, #06b6d4, #3b82f6);
        }

        .about-shape-4 {
          width: 120px;
          height: 120px;
          top: 25%;
          right: 35%;
          animation-delay: 9s;
          background: radial-gradient(circle, #10b981, #3b82f6);
        }

        @keyframes about-float {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg) scale(1);
            opacity: 0.08;
          }
          25% { 
            transform: translateY(-25px) rotate(5deg) scale(1.1);
            opacity: 0.12;
          }
          50% { 
            transform: translateY(-15px) rotate(-3deg) scale(0.9);
            opacity: 0.06;
          }
          75% { 
            transform: translateY(-20px) rotate(4deg) scale(1.05);
            opacity: 0.1;
          }
        }

        .about-mouse-follower {
          position: fixed;
          width: 20px;
          height: 20px;
          background: radial-gradient(circle, #3b82f6 0%, rgba(59, 130, 246, 0.6) 40%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
          z-index: 1;
          opacity: 0.7;
          transition: transform 0.15s ease-out, opacity 0.3s ease;
          margin-left: -10px;
          margin-top: -10px;
          box-shadow: 0 0 15px rgba(59, 130, 246, 0.4);
          animation: about-mousePulse 2s ease-in-out infinite;
        }

        @keyframes about-mousePulse {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.2); opacity: 0.4; }
        }

        .about-content-wrapper {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
          width: 100%;
          box-sizing: border-box;
        }

        .about-header-section {
          text-align: center;
          margin-bottom: 4rem;
          opacity: 0;
          transform: translateY(50px);
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .about-header-section.about-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .about-main-title {
          font-weight: 700;
          margin-bottom: 1rem;
          display: flex;
          justify-content: center;
          gap: 1rem;
          font-size: 3.5rem;
          flex-wrap: wrap;
        }

        .about-title-word {
          display: inline-block;
          animation: about-titleSlide 1s ease-out forwards;
          opacity: 0;
          transform: translateY(50px);
        }

        .about-title-word:nth-child(1) {
          animation-delay: 0.2s;
        }

        .about-title-word.about-accent {
          background: linear-gradient(45deg, #3b82f6, #1d4ed8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation-delay: 0.4s;
        }

        .about-title-underline {
          width: 0;
          height: 4px;
          background: linear-gradient(90deg, #3b82f6, #1d4ed8);
          margin: 0 auto;
          animation: about-underlineExpand 1s ease-out 0.6s forwards;
        }

        @keyframes about-titleSlide {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes about-underlineExpand {
          to {
            width: 200px;
          }
        }

        .about-intro-section {
          margin-bottom: 4rem;
          opacity: 0;
          transform: translateY(50px);
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .about-intro-section.about-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .about-intro-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
          align-items: start;
        }

        .about-role {
          color: #3b82f6;
          margin-bottom: 1.5rem;
          font-weight: 600;
          font-size: 1.8rem;
        }

        .about-description, .about-additional-info {
          line-height: 1.7;
          color: #cbd5e1;
          margin-bottom: 1rem;
          font-size: 1.2rem;
        }

        .about-profile-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }

        .about-profile-image-container {
          position: relative;
          width: 300px;
          height: 300px;
          cursor: pointer;
          transition: transform 0.3s ease;
        }

        .about-profile-image-container:hover {
          transform: scale(1.05);
        }

        .about-profile-photo {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid #3b82f6;
          box-shadow: 0 0 30px rgba(59, 130, 246, 0.3);
        }

        .about-profile-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 330px;
          height: 330px;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%);
          border-radius: 50%;
          z-index: -1;
          animation: about-pulse 3s ease-in-out infinite;
        }

        @keyframes about-pulse {
          0%, 100% { opacity: 0.2; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.4; transform: translate(-50%, -50%) scale(1.1); }
        }

        .about-quick-stats {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .about-stat-card {
          background: rgba(30, 41, 59, 0.8);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(59, 130, 246, 0.3);
          border-radius: 12px;
          padding: 1rem;
          text-align: center;
          min-width: 70px;
          transition: all 0.3s ease;
        }

        .about-stat-card:hover {
          border-color: rgba(59, 130, 246, 0.6);
          transform: translateY(-2px);
        }

        .about-stat-value {
          display: block;
          font-size: 1.1rem;
          font-weight: 700;
          color: #3b82f6;
          margin-bottom: 0.25rem;
        }

        .about-stat-label {
          font-size: 0.85rem;
          color: #94a3b8;
        }

        .about-skills-section, .about-languages-section {
          margin-bottom: 4rem;
          opacity: 0;
          transform: translateY(50px);
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .about-skills-section.about-visible, .about-languages-section.about-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .about-section-title {
          font-weight: 600;
          margin-bottom: 2rem;
          color: #f8fafc;
          position: relative;
          padding-left: 1rem;
          font-size: 2rem;
        }

        .about-section-title::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 4px;
          height: 2rem;
          background: linear-gradient(180deg, #3b82f6, #1d4ed8);
          border-radius: 2px;
        }

        .about-skills-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .about-skill-item {
          background: rgba(30, 41, 59, 0.8);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(59, 130, 246, 0.3);
          border-radius: 20px;
          padding: 1.5rem;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          opacity: 0;
          transform: translateY(30px) scale(0.95);
          animation: about-skillSlideIn 0.8s ease-out forwards;
          position: relative;
          overflow: hidden;
        }

        .about-skill-item::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--skill-color), transparent);
          transition: left 0.6s ease;
        }

        .about-skill-item:hover::before {
          left: 100%;
        }

        .about-skill-item:hover {
          border-color: rgba(59, 130, 246, 0.6);
          transform: translateY(-8px) scale(1.02);
          box-shadow: 
            0 15px 35px rgba(59, 130, 246, 0.2),
            0 5px 15px rgba(0, 0, 0, 0.1);
        }

        @keyframes about-skillSlideIn {
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .about-skill-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .about-skill-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .about-skill-icon {
          font-size: 2rem;
          filter: drop-shadow(0 0 10px rgba(59, 130, 246, 0.3));
          animation: about-iconFloat 3s ease-in-out infinite;
        }

        @keyframes about-iconFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-5px) rotate(5deg); }
        }

        .about-skill-name {
          font-weight: 700;
          color: #f8fafc;
          font-size: 1.1rem;
        }

        .about-skill-percent {
          font-weight: 700;
          color: #3b82f6;
          font-size: 0.9rem;
          padding: 0.25rem 0.75rem;
          background: rgba(59, 130, 246, 0.1);
          border-radius: 20px;
          border: 1px solid rgba(59, 130, 246, 0.3);
        }

        .about-skill-bar-container {
          width: 100%;
          height: 12px;
          background: rgba(51, 65, 85, 0.6);
          border-radius: 10px;
          overflow: hidden;
          position: relative;
          box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .about-skill-bar-fill {
          height: 100%;
          border-radius: 10px;
          transition: width 2s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          background: linear-gradient(
            135deg, 
            var(--skill-color) 0%, 
            color-mix(in srgb, var(--skill-color) 70%, white) 50%,
            var(--skill-color) 100%
          );
          box-shadow: 
            0 0 20px rgba(59, 130, 246, 0.4),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
        }

        .about-skill-bar-fill::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg, 
            transparent, 
            rgba(255, 255, 255, 0.6), 
            transparent
          );
          animation: about-shimmer 3s infinite ease-in-out;
          animation-delay: var(--shimmer-delay, 0s);
        }

        @keyframes about-shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .about-languages-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
        }

        .about-language-card {
          background: rgba(30, 41, 59, 0.8);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(59, 130, 246, 0.3);
          border-radius: 24px;
          padding: 2rem 1.5rem;
          text-align: center;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          opacity: 0;
          transform: translateY(40px) rotateX(15deg);
          animation: about-langSlideUp 0.8s ease-out forwards;
          position: relative;
          overflow: hidden;
        }

        .about-language-card::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: conic-gradient(
            from 0deg at 50% 50%,
            transparent 0deg,
            var(--lang-color) 40deg,
            transparent 80deg,
            transparent 360deg
          );
          opacity: 0;
          transition: opacity 0.4s ease;
          animation: about-rotate 4s linear infinite;
          z-index: -1;
        }

        .about-language-card:hover::before {
          opacity: 0.1;
        }

        .about-language-card::after {
          content: '';
          position: absolute;
          top: 2px;
          left: 2px;
          right: 2px;
          bottom: 2px;
          background: rgba(30, 41, 59, 0.9);
          border-radius: 22px;
          z-index: -1;
        }

        .about-language-card:hover {
          border-color: rgba(59, 130, 246, 0.6);
          transform: translateY(-12px) rotateX(0deg) scale(1.05);
          box-shadow: 
            0 20px 40px rgba(59, 130, 246, 0.25),
            0 10px 20px rgba(0, 0, 0, 0.1);
        }

        @keyframes about-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes about-langSlideUp {
          to {
            opacity: 1;
            transform: translateY(0) rotateX(0deg);
          }
        }

        .about-language-header {
          margin-bottom: 2rem;
        }

        .about-language-name {
          font-weight: 700;
          color: #f8fafc;
          margin-bottom: 0.75rem;
          font-size: 1.15rem;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }

        .about-language-level {
          color: #94a3b8;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .about-language-progress-ring {
          position: relative;
          display: inline-block;
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
        }

        .about-progress-ring {
          transform: rotate(-90deg);
          transition: transform 0.3s ease;
        }

        .about-language-card:hover .about-progress-ring {
          transform: rotate(-90deg) scale(1.1);
        }

        .about-progress-ring-fill {
          transition: stroke-dashoffset 2.5s cubic-bezier(0.4, 0, 0.2, 1);
          stroke-linecap: round;
          filter: drop-shadow(0 0 8px var(--lang-color));
        }

        .about-progress-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 0.9rem;
          font-weight: 700;
          color: #3b82f6;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
          animation: about-textPulse 2s ease-in-out infinite;
        }

        @keyframes about-textPulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.1); }
        }

        @media (max-width: 768px) {
          .about-content-wrapper {
            padding: 1rem;
          }

          .about-intro-content {
            grid-template-columns: 1fr;
            gap: 1.5rem;
            text-align: center;
          }

          .about-main-title {
            font-size: 2.5rem;
            gap: 0;
          }

          .about-role {
            font-size: 1.25rem;
          }

          .about-description, .about-additional-info {
            font-size: 1.2rem;
          }

          .about-section-title {
            font-size: 1.5rem;
          }

          .about-skill-name {
            font-size: 1rem;
          }

          .about-skill-percent {
            font-size: 0.85rem;
          }

          .about-language-name {
            font-size: 1rem;
          }

          .about-language-level, .about-progress-text {
            font-size: 0.85rem;
          }

          .about-profile-image-container {
            width: 200px;
            height: 200px;
          }

          .about-profile-glow {
            width: 230px;
            height: 230px;
          }

          .about-stat-value {
            font-size: 1rem;
          }

          .about-stat-label {
            font-size: 0.8rem;
          }

          .about-skills-container {
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1rem;
          }

          .about-languages-grid {
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 1rem;
          }

          .about-skill-item {
            padding: 1.2rem;
          }

          .about-language-card {
            padding: 1.5rem 1rem;
          }
        }

        @media (max-width: 480px) {
          .about-content-wrapper {
            padding: 0.5rem;
          }

          .about-main-title {
            font-size: 2rem;
          }

          .about-role {
            font-size: 1.1rem;
          }

          .about-description, .about-additional-info {
            font-size: 1rem;
          }

          .about-section-title {
            font-size: 1.25rem;
          }

          .about-skill-name {
            font-size: 0.95rem;
          }

          .about-skill-percent {
            font-size: 0.8rem;
          }

          .about-language-name {
            font-size: 0.95rem;
          }

          .about-language-level, .about-progress-text {
            font-size: 0.8rem;
          }

          .about-profile-image-container {
            width: 150px;
            height: 150px;
          }

          .about-profile-glow {
            width: 180px;
            height: 180px;
          }

          .about-stat-value {
            font-size: 0.9rem;
          }

          .about-stat-label {
            font-size: 0.75rem;
          }

          .about-skills-container {
            grid-template-columns: 1fr;
            gap: 0.8rem;
          }

          .about-languages-grid {
            grid-template-columns: 1fr;
            gap: 0.8rem;
          }

          .about-skill-item {
            padding: 1rem;
          }

          .about-language-card {
            padding: 1.2rem 0.8rem;
          }

          .about-progress-ring {
            width: 60px;
            height: 60px;
          }

          .about-progress-ring circle {
            r: 24;
            cx: 30;
            cy: 30;
          }
        }

        @media (max-width: 345px) {
          .about-content-wrapper {
            padding: 0.3rem;
          }

          .about-main-title {
            font-size: 1.8rem;
          }

          .about-role {
            font-size: 1rem;
          }

          .about-description, .about-additional-info {
            font-size: 0.98rem;
          }

          .about-section-title {
            font-size: 1.2rem;
            padding-left: 0.6rem;
          }

          .about-section-title::before {
            width: 3px;
            height: 1.5rem;
          }

          .about-skill-name {
            font-size: 0.8rem;
          }

          .about-skill-icon {
            font-size: 1.5rem;
          }

          .about-skill-percent {
            font-size: 0.75rem;
            padding: 0.2rem 0.5rem;
          }

          .about-language-name {
            font-size: 0.8rem;
          }

          .about-language-level, .about-progress-text {
            font-size: 0.75rem;
          }

          .about-profile-image-container {
            width: 120px;
            height: 120px;
          }

          .about-profile-glow {
            width: 150px;
            height: 150px;
          }

          .about-stat-value {
            font-size: 0.85rem;
          }

          .about-stat-label {
            font-size: 0.7rem;
          }

          .about-skill-item {
            padding: 0.8rem;
          }

          .about-language-card {
            padding: 1rem 0.6rem;
          }

          .about-progress-ring {
            width: 50px;
            height: 50px;
          }

          .about-progress-ring circle {
            r: 20;
            cx: 25;
            cy: 25;
          }

          .about-floating-shape {
            transform: scale(0.8);
          }

          .about-mouse-follower {
            width: 15px;
            height: 15px;
            margin-left: -7.5px;
            margin-top: -7.5px;
          }
        }

        @media (max-width: 320px) {
          .about-content-wrapper {
            padding: 0.2rem;
          }

          .about-main-title {
            font-size: 1.6rem;
          }

          .about-role {
            font-size: 0.95rem;
          }

          .about-description, .about-additional-info {
            font-size: 1rem;
          }

          .about-section-title {
            font-size: 1.1rem;
            padding-left: 0.5rem;
          }

          .about-section-title::before {
            width: 2px;
            height: 1.2rem;
          }

          .about-skill-name {
            font-size: 0.75rem;
          }

          .about-skill-icon {
            font-size: 1.3rem;
          }

          .about-skill-percent {
            font-size: 0.7rem;
            padding: 0.15rem 0.4rem;
          }

          .about-language-name {
            font-size: 0.75rem;
          }

          .about-language-level, .about-progress-text {
            font-size: 0.7rem;
          }

          .about-profile-image-container {
            width: 100px;
            height: 100px;
          }

          .about-profile-glow {
            width: 130px;
            height: 130px;
          }

          .about-stat-value {
            font-size: 0.8rem;
          }

          .about-stat-label {
            font-size: 0.65rem;
          }

          .about-skill-item {
            padding: 0.7rem;
          }

          .about-language-card {
            padding: 0.8rem 0.5rem;
          }

          .about-progress-ring {
            width: 45px;
            height: 45px;
          }

          .about-progress-ring circle {
            r: 18;
            cx: 22.5;
            cy: 22.5;
          }

          .about-floating-shape {
            transform: scale(0.7);
          }

          .about-mouse-follower {
            width: 12px;
            height: 12px;
            margin-left: -6px;
            margin-top: -6px;
          }
        }
      `}</style>
    </div>
  );
};

export default About;