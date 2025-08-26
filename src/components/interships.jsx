


// import React, { useState, useEffect, useRef } from 'react';
// import { Calendar, MapPin, ExternalLink, Award, Code, Users, Lightbulb, ChevronDown } from 'lucide-react';

// const InternshipPage = () => {
//   const [selectedInternship, setSelectedInternship] = useState(null);
//   const [isLoaded, setIsLoaded] = useState(false);
//   const [visibleElements, setVisibleElements] = useState(new Set());
//   const observerRef = useRef(null);

//   useEffect(() => {
//     setIsLoaded(true);
    
//     // Intersection Observer for scroll animations
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setVisibleElements(prev => new Set([...prev, entry.target.dataset.animateId]));
//           }
//         });
//       },
//       {
//         threshold: 0.1,
//         rootMargin: '50px 0px -50px 0px'
//       }
//     );

//     observerRef.current = observer;

//     // Observe all animated elements after a short delay
//     setTimeout(() => {
//       const animatedElements = document.querySelectorAll('[data-animate-id]');
//       animatedElements.forEach(el => observer.observe(el));
//     }, 100);

//     return () => {
//       if (observerRef.current) {
//         observerRef.current.disconnect();
//       }
//     };
//   }, []);

//   const internships = [
//     {
//       id: 1,
//       company: "Areteans",
//       role: "Technology Specialist Intern",
//       duration: "January 2025 - June 2025",
//       location: "Virtual",
//       type: "Remote",
//       description: "Undergoing training focused on Pega technology, including application development, case management, and workflow automation. Gaining hands-on experience in building scalable and efficient solutions using Pega’s low-code platform. Enhancing understanding of business process automation through real-world case implementations and integrations.",
//       technologies: ["Pega", "Java", "JavaScript", "SQL", "REST APIs"],
//       achievements: [
//         "Developed scalable Pega applications for business process automation",
//         "Implemented workflow automation for real-world case studies",
//         "Integrated third-party APIs to enhance application functionality"
//       ],
//       projects: [
//         {
//           name: "Pega Workflow Automation",
//           description: "Built a workflow automation system using Pega’s low-code platform",
//           link: "#",
//           certificate: "/certificates/areteans-internship-certificate.pdf" // Placeholder path, replace with actual URL or file path
//         },
//         {
//           name: "Case Management System",
//           description: "Developed a case management solution for business processes",
//           link: "#",
//           certificate: "/certificates/areteans-case-management-certificate.pdf" // Placeholder path, replace with actual URL or file path
//         }
//       ],
//       logo: "⚙️"
//     },
//     {
//       id: 2,
//       company: "Technical Hub",
//       role: "Full Stack Developer Trainee",
//       duration: "June 2024 - August 2024",
//       location: "Onsite",
//       type: "On-site",
//       description: "Utilized HTML, CSS, and JavaScript to develop a range of projects. Optimized code to enhance performance and reduce response times.",
//       technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Git"],
//       achievements: [
//         "Developed multiple responsive web projects with optimized performance",
//         "Reduced page response times by 30% through code optimization",
//         "Collaborated with a team to deliver user-friendly web applications"
//       ],
//       projects: [
//         {
//           name: "Responsive Web Application",
//           description: "Built a responsive web app using HTML, CSS, and JavaScript",
//           link: "#",
//           certificate: "/certificates/technical-hub-certificate.pdf" // Placeholder path, replace with actual URL or file path
//         },
//         {
//           name: "Performance Dashboard",
//           description: "Created a dashboard with optimized code for real-time data",
//           link: "#",
//           certificate: "/certificates/technical-hub-dashboard-certificate.pdf" // Placeholder path, replace with actual URL or file path
//         }
//       ],
//       logo: "💻"
//     }
//   ];

//   const skills = [
//     { category: "Frontend", items: ["React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"] },
//     { category: "Backend", items: ["Node.js", "Express", "Python", "MongoDB", "PostgreSQL", "API Design"] },
//     { category: "Tools", items: ["Git", "Docker", "AWS", "Figma", "Jira", "VS Code"] },
//     { category: "Soft Skills", items: ["Team Collaboration", "Problem Solving", "Communication", "Agile/Scrum"] }
//   ];

//   const getAnimationStyle = (animateId, index = 0) => {
//     const isVisible = visibleElements.has(animateId);
//     return {
//       transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
//       opacity: isVisible ? 1 : 0,
//       transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s`
//     };
//   };

//   // Function to handle certificate download
//   const handleCertificateDownload = (certificateUrl, projectName) => {
//     const link = document.createElement('a');
//     link.href = certificateUrl;
//     link.download = `${projectName}-certificate.pdf`; // Set the download file name
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   return (
//     <div  id="skills" style={{ 
//       minHeight: '100vh', 
//       background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #334155 50%, #1e3a8a 75%, #1e40af 100%)',
//       color: '#ffffff',
//       fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
//       overflow: 'hidden',
//       overflowY: 'auto'
//     }}>
//       {/* Header Section */}
//       <div style={{
//         // background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 58, 138, 0.7))',
//         backdropFilter: 'blur(15px)',
//         padding: 'clamp(2rem, 5vw, 3rem) 1rem',
//         // borderBottom: '1px solid rgba(59, 130, 246, 0.3)'
//       }}>
//         <div 
//           style={{ 
//             maxWidth: '1200px', 
//             margin: '0 auto', 
//             padding: '0 clamp(1rem, 3vw, 2rem)',
//             ...getAnimationStyle('header')
//           }}
//           data-animate-id="header"
//         >
//           <h1 style={{
//             fontSize: 'clamp(1.75rem, 8vw, 4rem)',
//             fontWeight: '700',
//             background: 'linear-gradient(135deg, #60a5fa, #3b82f6, #1d4ed8)',
//             backgroundClip: 'text',
//             WebkitBackgroundClip: 'text',
//             WebkitTextFillColor: 'transparent',
//             marginBottom: 'clamp(0.5rem, 2vw, 1rem)',
//             textAlign: 'center',
//             lineHeight: '1.1'
//           }}>
//             My Internship Journey
//           </h1>
//           <p style={{
//             fontSize: 'clamp(1rem, 3vw, 1.25rem)',
//             color: '#a1a1aa',
//             textAlign: 'center',
//             maxWidth: '600px',
//             margin: '0 auto',
//             lineHeight: '1.6',
//             padding: '0 1rem'
//           }}>
//             Exploring the world of technology through hands-on experience and continuous learning
//           </p>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div style={{ 
//         maxWidth: '1200px', 
//         margin: '0 auto', 
//         padding: 'clamp(2rem, 5vw, 4rem) clamp(1rem, 3vw, 2rem)'
//       }}>
        
//         {/* Internships Grid */}
//         <div style={{
//           display: 'grid',
//           gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
//           gap: 'clamp(1rem, 3vw, 2rem)',
//           marginBottom: 'clamp(2rem, 5vw, 4rem)'
//         }}>
//           {internships.map((internship, index) => (
//             <div
//               key={internship.id}
//               data-animate-id={`internship-${internship.id}`}
//               style={{
//                 background: 'rgba(15, 23, 42, 0.6)',
//                 border: '1px solid rgba(59, 130, 246, 0.2)',
//                 borderRadius: '16px',
//                 padding: 'clamp(1.25rem, 4vw, 2rem)',
//                 cursor: 'pointer',
//                 position: 'relative',
//                 overflow: 'hidden',
//                 minWidth: '0',
//                 ...getAnimationStyle(`internship-${internship.id}`, index)
//               }}
//               onMouseEnter={(e) => {
//                 if (window.innerWidth > 768) {
//                   e.currentTarget.style.transform = 'translateY(-8px)';
//                   e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.5)';
//                 }
//               }}
//               onMouseLeave={(e) => {
//                 if (window.innerWidth > 768) {
//                   const isVisible = visibleElements.has(`internship-${internship.id}`);
//                   e.currentTarget.style.transform = isVisible ? 'translateY(0)' : 'translateY(50px)';
//                   e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.2)';
//                 }
//               }}
//               onClick={() => setSelectedInternship(selectedInternship === internship.id ? null : internship.id)}
//             >
//               {/* Background Gradient */}
//               <div style={{
//                 position: 'absolute',
//                 top: 0,
//                 left: 0,
//                 right: 0,
//                 height: '4px',
//                 background: 'linear-gradient(90deg, #3b82f6, #1d4ed8, #1e40af)'
//               }} />

//               <div style={{ 
//                 display: 'flex', 
//                 alignItems: 'flex-start', 
//                 marginBottom: '1rem',
//                 flexWrap: 'wrap',
//                 gap: '0.75rem'
//               }}>
//                 <span style={{ 
//                   fontSize: 'clamp(1.5rem, 4vw, 2rem)', 
//                   flexShrink: 0 
//                 }}>
//                   {internship.logo}
//                 </span>
//                 <div style={{ minWidth: '0', flex: '1' }}>
//                   <h3 style={{ 
//                     fontSize: 'clamp(1.1rem, 4vw, 1.5rem)', 
//                     fontWeight: '600', 
//                     color: '#60a5fa',
//                     marginBottom: '0.25rem',
//                     wordBreak: 'break-word',
//                     lineHeight: '1.2'
//                   }}>
//                     {internship.company}
//                   </h3>
//                   <p style={{ 
//                     color: '#e2e8f0', 
//                     fontSize: 'clamp(0.9rem, 3vw, 1.1rem)', 
//                     fontWeight: '500',
//                     wordBreak: 'break-word',
//                     lineHeight: '1.3'
//                   }}>
//                     {internship.role}
//                   </p>
//                 </div>
//               </div>

//               <div style={{ 
//                 display: 'flex', 
//                 flexDirection: 'column',
//                 gap: '0.75rem', 
//                 marginBottom: '1rem'
//               }}>
//                 <div style={{ display: 'flex', alignItems: 'center', color: '#94a3b8' }}>
//                   <Calendar size={14} style={{ marginRight: '0.5rem', flexShrink: 0 }} />
//                   <span style={{ fontSize: 'clamp(0.75rem, 2.5vw, 0.9rem)' }}>{internship.duration}</span>
//                 </div>
//                 <div style={{ display: 'flex', alignItems: 'center', color: '#94a3b8' }}>
//                   <MapPin size={14} style={{ marginRight: '0.5rem', flexShrink: 0 }} />
//                   <span style={{ fontSize: 'clamp(0.75rem, 2.5vw, 0.9rem)' }}>{internship.location}</span>
//                 </div>
//               </div>

//               <div style={{
//                 display: 'inline-block',
//                 background: internship.type === 'Remote' ? 'rgba(34, 197, 94, 0.2)' : 
//                            internship.type === 'Hybrid' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(168, 85, 247, 0.2)',
//                 color: internship.type === 'Remote' ? '#4ade80' : 
//                        internship.type === 'Hybrid' ? '#fbbf24' : '#a855f7',
//                 padding: '0.25rem 0.75rem',
//                 borderRadius: '20px',
//                 fontSize: 'clamp(0.7rem, 2vw, 0.8rem)',
//                 fontWeight: '500',
//                 marginBottom: '1rem'
//               }}>
//                 {internship.type}
//               </div>

//               <p style={{ 
//                 color: '#cbd5e1', 
//                 lineHeight: '1.6', 
//                 marginBottom: '1rem',
//                 fontSize: 'clamp(0.85rem, 2.5vw, 1rem)'
//               }}>
//                 {internship.description}
//               </p>

//               <div style={{ 
//                 display: 'flex', 
//                 alignItems: 'center', 
//                 justifyContent: 'space-between',
//                 flexWrap: 'wrap',
//                 gap: '1rem'
//               }}>
//                 <div style={{ 
//                   display: 'flex', 
//                   flexWrap: 'wrap', 
//                   gap: '0.5rem',
//                   flex: '1',
//                   minWidth: '0'
//                 }}>
//                   {internship.technologies.slice(0, 3).map((tech, i) => (
//                     <span
//                       key={i}
//                       style={{
//                         background: 'rgba(59, 130, 246, 0.2)',
//                         color: '#93c5fd',
//                         padding: '0.25rem 0.5rem',
//                         borderRadius: '8px',
//                         fontSize: 'clamp(0.65rem, 2vw, 0.75rem)',
//                         fontWeight: '500',
//                         whiteSpace: 'nowrap'
//                       }}
//                     >
//                       {tech}
//                     </span>
//                   ))}
//                   {internship.technologies.length > 3 && (
//                     <span style={{ 
//                       color: '#94a3b8', 
//                       fontSize: 'clamp(0.65rem, 2vw, 0.75rem)',
//                       whiteSpace: 'nowrap'
//                     }}>
//                       +{internship.technologies.length - 3} more
//                     </span>
//                   )}
//                 </div>
//                 <ChevronDown 
//                   size={18} 
//                   style={{ 
//                     color: '#3b82f6',
//                     transform: selectedInternship === internship.id ? 'rotate(180deg)' : 'rotate(0)',
//                     transition: 'transform 0.3s ease',
//                     flexShrink: 0
//                   }} 
//                 />
//               </div>

//               {/* Expanded Content */}
//               {selectedInternship === internship.id && (
//                 <div style={{
//                   marginTop: '2rem',
//                   paddingTop: '2rem',
//                   borderTop: '1px solid rgba(59, 130, 246, 0.2)',
//                   animation: 'expandIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
//                 }}>
//                   {/* Achievements */}
//                   <div style={{ marginBottom: '2rem' }}>
//                     <h4 style={{ 
//                       color: '#60a5fa', 
//                       marginBottom: '1rem', 
//                       display: 'flex', 
//                       alignItems: 'center',
//                       fontSize: 'clamp(1rem, 3vw, 1.1rem)'
//                     }}>
//                       <Award size={16} style={{ marginRight: '0.5rem', flexShrink: 0 }} />
//                       Key Achievements
//                     </h4>
//                     <div style={{ display: 'grid', gap: '0.75rem' }}>
//                       {internship.achievements.map((achievement, i) => (
//                         <div key={i} style={{ display: 'flex', alignItems: 'flex-start' }}>
//                           <div style={{
//                             width: '6px',
//                             height: '6px',
//                             borderRadius: '50%',
//                             background: '#3b82f6',
//                             marginTop: '0.75rem',
//                             marginRight: '1rem',
//                             flexShrink: 0
//                           }} />
//                           <span style={{ 
//                             color: '#e2e8f0', 
//                             lineHeight: '1.6',
//                             fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)'
//                           }}>
//                             {achievement}
//                           </span>
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Projects */}
//                   <div style={{ marginBottom: '2rem' }}>
//                     <h4 style={{ 
//                       color: '#60a5fa', 
//                       marginBottom: '1rem', 
//                       display: 'flex', 
//                       alignItems: 'center',
//                       fontSize: 'clamp(1rem, 3vw, 1.1rem)'
//                     }}>
//                       <Code size={16} style={{ marginRight: '0.5rem', flexShrink: 0 }} />
//                       Key Projects
//                     </h4>
//                     <div style={{ display: 'grid', gap: '1rem' }}>
//                       {internship.projects.map((project, i) => (
//                         <div key={i} style={{
//                           background: 'rgba(30, 41, 59, 0.5)',
//                           padding: 'clamp(0.75rem, 3vw, 1rem)',
//                           borderRadius: '8px',
//                           border: '1px solid rgba(59, 130, 246, 0.1)'
//                         }}>
//                           <div style={{ 
//                             display: 'flex', 
//                             justifyContent: 'space-between', 
//                             alignItems: 'flex-start',
//                             gap: '1rem'
//                           }}>
//                             <div style={{ minWidth: '0', flex: '1' }}>
//                               <h5 style={{ 
//                                 color: '#93c5fd', 
//                                 fontWeight: '600', 
//                                 marginBottom: '0.5rem',
//                                 fontSize: 'clamp(0.9rem, 3vw, 1rem)',
//                                 wordBreak: 'break-word'
//                               }}>
//                                 {project.name}
//                               </h5>
//                               <p style={{ 
//                                 color: '#cbd5e1', 
//                                 fontSize: 'clamp(0.8rem, 2.5vw, 0.9rem)', 
//                                 lineHeight: '1.5'
//                               }}>
//                                 {project.description}
//                               </p>
//                             </div>
//                             <ExternalLink 
//                               size={14} 
//                               style={{ 
//                                 color: '#3b82f6', 
//                                 cursor: 'pointer', 
//                                 flexShrink: 0
//                               }} 
//                               onClick={() => {
//                                 if (project.certificate) {
//                                   handleCertificateDownload(project.certificate, project.name);
//                                 } else {
//                                   window.open(project.link, '_blank'); // Fallback to opening link if no certificate
//                                 }
//                               }}
//                             />
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   {/* All Technologies */}
//                   <div>
//                     <h4 style={{ 
//                       color: '#60a5fa', 
//                       marginBottom: '1rem', 
//                       display: 'flex', 
//                       alignItems: 'center',
//                       fontSize: 'clamp(1rem, 3vw, 1.1rem)'
//                     }}>
//                       <Lightbulb size={16} style={{ marginRight: '0.5rem', flexShrink: 0 }} />
//                       Technologies Used
//                     </h4>
//                     <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
//                       {internship.technologies.map((tech, i) => (
//                         <span
//                           key={i}
//                           style={{
//                             background: 'rgba(59, 130, 246, 0.2)',
//                             color: '#93c5fd',
//                             padding: '0.5rem clamp(0.75rem, 2vw, 1rem)',
//                             borderRadius: '20px',
//                             fontSize: 'clamp(0.75rem, 2.5vw, 0.85rem)',
//                             fontWeight: '500',
//                             border: '1px solid rgba(59, 130, 246, 0.3)',
//                             whiteSpace: 'nowrap'
//                           }}
//                         >
//                           {tech}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* Skills Section */}
//         <div 
//           data-animate-id="skills-section"
//           style={{
//             background: 'rgba(15, 23, 42, 0.6)',
//             border: '1px solid rgba(59, 130, 246, 0.2)',
//             borderRadius: '16px',
//             padding: 'clamp(1.5rem, 5vw, 3rem)',
//             position: 'relative',
//             overflow: 'hidden',
//             ...getAnimationStyle('skills-section')
//           }}
//         >
//           <div style={{
//             position: 'absolute',
//             top: 0,
//             left: 0,
//             right: 0,
//             height: '4px',
//             background: 'linear-gradient(90deg, #3b82f6, #1d4ed8, #1e40af)'
//           }} />

//           <h2 style={{
//             fontSize: 'clamp(1.75rem, 6vw, 2.5rem)',
//             fontWeight: '700',
//             color: '#60a5fa',
//             marginBottom: 'clamp(1.5rem, 4vw, 2rem)',
//             textAlign: 'center'
//           }}>
//             Skills Acquired
//           </h2>

//           <div style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
//             gap: 'clamp(1rem, 3vw, 2rem)'
//           }}>
//             {skills.map((skillGroup, index) => (
//               <div 
//                 key={index} 
//                 data-animate-id={`skill-${index}`}
//                 style={{
//                   background: 'rgba(30, 41, 59, 0.5)',
//                   padding: 'clamp(1.25rem, 4vw, 2rem)',
//                   borderRadius: '12px',
//                   border: '1px solid rgba(59, 130, 246, 0.1)',
//                   minWidth: '0',
//                   ...getAnimationStyle(`skill-${index}`, index)
//                 }}
//               >
//                 <h3 style={{
//                   color: '#93c5fd',
//                   fontWeight: '600',
//                   marginBottom: '1rem',
//                   fontSize: 'clamp(1rem, 3.5vw, 1.25rem)',
//                   display: 'flex',
//                   alignItems: 'center',
//                   flexWrap: 'wrap',
//                   gap: '0.5rem'
//                 }}>
//                   {skillGroup.category === 'Frontend' && <Code size={18} style={{ flexShrink: 0 }} />}
//                   {skillGroup.category === 'Backend' && <Lightbulb size={18} style={{ flexShrink: 0 }} />}
//                   {skillGroup.category === 'Tools' && <Award size={18} style={{ flexShrink: 0 }} />}
//                   {skillGroup.category === 'Soft Skills' && <Users size={18} style={{ flexShrink: 0 }} />}
//                   <span>{skillGroup.category}</span>
//                 </h3>
//                 <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
//                   {skillGroup.items.map((skill, i) => (
//                     <span
//                       key={i}
//                       style={{
//                         background: 'rgba(59, 130, 246, 0.15)',
//                         color: '#e2e8f0',
//                         padding: '0.5rem clamp(0.75rem, 2.5vw, 1rem)',
//                         borderRadius: '20px',
//                         fontSize: 'clamp(0.75rem, 2.5vw, 0.9rem)',
//                         fontWeight: '500',
//                         border: '1px solid rgba(59, 130, 246, 0.2)',
//                         transition: 'all 0.3s ease',
//                         cursor: 'default',
//                         whiteSpace: 'nowrap'
//                       }}
//                       onMouseEnter={(e) => {
//                         if (window.innerWidth > 768) {
//                           e.target.style.background = 'rgba(59, 130, 246, 0.3)';
//                           e.target.style.transform = 'translateY(-2px)';
//                         }
//                       }}
//                       onMouseLeave={(e) => {
//                         if (window.innerWidth > 768) {
//                           e.target.style.background = 'rgba(59, 130, 246, 0.15)';
//                           e.target.style.transform = 'translateY(0)';
//                         }
//                       }}
//                     >
//                       {skill}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes expandIn {
//           from { 
//             opacity: 0; 
//             transform: translateY(-20px) scaleY(0.8); 
//             transformOrigin: top;
//           }
//           to { 
//             opacity: 1; 
//             transform: translateY(0) scaleY(1); 
//             transformOrigin: top;
//           }
//         }
        
//         * {
//           box-sizing: border-box;
//         }
        
//         body {
//           margin: 0;
//           padding: 0;
//         }

//         /* Smooth scrolling */
//         html {
//           scroll-behavior: smooth;
//         }
        
//         /* Mobile optimizations */
//         @media (max-width: 768px) {
//           /* Disable hover effects on mobile */
//           .skill-item:hover {
//             background: rgba(59, 130, 246, 0.15) !important;
//             transform: none !important;
//           }
          
//           /* Improve touch targets */
//           [data-animate-id] {
//             touch-action: manipulation;
//           }
//         }
        
//         @media (max-width: 480px) {
//           /* Further optimizations for very small screens */
//           h1 {
//             word-break: break-word;
//           }
          
//           /* Ensure text doesn't overflow */
//           * {
//             word-wrap: break-word;
//             overflow-wrap: break-word;
//           }
//         }

//         /* Reduced motion for accessibility */
//         @media (prefers-reduced-motion: reduce) {
//           * {
//             animation-duration: 0.01ms !important;
//             animation-iteration-count: 1 !important;
//             transition-duration: 0.01ms !important;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default InternshipPage;


import React, { useState, useEffect, useRef } from 'react';
import { Calendar, MapPin, ExternalLink, Award, Code, Users, Lightbulb, ChevronDown } from 'lucide-react';

const InternshipPage = () => {
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [visibleElements, setVisibleElements] = useState(new Set());
  const observerRef = useRef(null);

  useEffect(() => {
    setIsLoaded(true);
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleElements(prev => new Set([...prev, entry.target.dataset.animateId]));
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '50px 0px -50px 0px'
      }
    );

    observerRef.current = observer;

    setTimeout(() => {
      const animatedElements = document.querySelectorAll('[data-animate-id]');
      animatedElements.forEach(el => observer.observe(el));
    }, 100);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const internships = [
    {
      id: 1,
      company: "Areteans",
      role: "Technology Specialist Intern",
      duration: "January 2025 - June 2025",
      location: "Virtual",
      type: "Remote",
      description: "Undergoing training focused on Pega technology, including application development, case management, and workflow automation. Gaining hands-on experience in building scalable and efficient solutions using Pega’s low-code platform. Enhancing understanding of business process automation through real-world case implementations and integrations.",
      technologies: ["Pega", "Java", "JavaScript", "SQL", "REST APIs"],
      achievements: [
        "Developed scalable Pega applications for business process automation",
        "Implemented workflow automation for real-world case studies",
        "Integrated third-party APIs to enhance application functionality"
      ],
      projects: [
        {
          name: "Pega Workflow Automation",
          description: "Built a workflow automation system using Pega’s low-code platform",
          link: "#",
          certificate: "/certificates/areteans-internship-certificate.pdf"
        },
        {
          name: "Case Management System",
          description: "Developed a case management solution for business processes",
          link: "#",
          certificate: "/certificates/areteans-case-management-certificate.pdf"
        }
      ],
      logo: "⚙️"
    },
    {
      id: 2,
      company: "Technical Hub",
      role: "Full Stack Developer Trainee",
      duration: "June 2024 - August 2024",
      location: "Onsite",
      type: "On-site",
      description: "Utilized HTML, CSS, and JavaScript to develop a range of projects. Optimized code to enhance performance and reduce response times.",
      technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Git"],
      achievements: [
        "Developed multiple responsive web projects with optimized performance",
        "Reduced page response times by 30% through code optimization",
        "Collaborated with a team to deliver user-friendly web applications"
      ],
      projects: [
        {
          name: "Responsive Web Application",
          description: "Built a responsive web app using HTML, CSS, and JavaScript",
          link: "#",
          certificate: "/certificates/technical-hub-certificate.pdf"
        },
        {
          name: "Performance Dashboard",
          description: "Created a dashboard with optimized code for real-time data",
          link: "#",
          certificate: "/certificates/technical-hub-dashboard-certificate.pdf"
        }
      ],
      logo: "💻"
    }
  ];

const skills = [
  { category: "Frontend", items: ["React", "JavaScript", "React Native", "HTML5", "CSS3"] },
  { category: "Backend", items: ["Node.js", "Express", "MongoDB", "API Design"] },
  { category: "Platforms", items: ["Pega"] },   // ✅ Added here
  { category: "Tools", items: ["Git", "Trello", "Github", "VS Code"] },
  { category: "Soft Skills", items: ["Team Collaboration", "Problem Solving", "Communication", "Agile/Scrum"] }
];


  const getAnimationStyle = (animateId, index = 0) => {
    const isVisible = visibleElements.has(animateId);
    return {
      transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
      opacity: isVisible ? 1 : 0,
      transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s`
    };
  };

  const handleCertificateDownload = async (certificateUrl, projectName) => {
    if (!certificateUrl || certificateUrl === "#") {
      alert("Certificate not available for this project.");
      return;
    }

    try {
      const response = await fetch(certificateUrl);
      if (!response.ok) {
        throw new Error('Failed to fetch certificate');
      }
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${projectName.replace(/\s+/g, '-')}-certificate.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      alert("Error downloading certificate. Please try again or contact support.");
      console.error("Download error:", error);
    }
  };

  const toggleInternship = (id) => {
    setSelectedInternship(prev => (prev === id ? null : id));
  };

  return (
    <div id="Interships" style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #334155 50%, #1e3a8a 75%, #1e40af 100%)',
      color: '#ffffff',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      overflow: 'hidden',
      overflowY: 'auto'
    }}>
      <div style={{
        backdropFilter: 'blur(15px)',
        padding: 'clamp(2rem, 5vw, 3rem) 1rem',
      }}>
        <div 
          style={{ 
            maxWidth: '1200px', 
            margin: '0 auto', 
            padding: '0 clamp(1rem, 3vw, 2rem)',
            ...getAnimationStyle('header')
          }}
          data-animate-id="header"
        >
          <h1 style={{
            fontSize: 'clamp(1.75rem, 8vw, 4rem)',
            fontWeight: '700',
            background: 'linear-gradient(135deg, #60a5fa, #3b82f6, #1d4ed8)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: 'clamp(0.5rem, 2vw, 1rem)',
            textAlign: 'center',
            lineHeight: '1.1'
          }}>
            My Internship Journey
          </h1>
          <p style={{
            fontSize: 'clamp(1rem, 3vw, 1.25rem)',
            color: '#a1a1aa',
            textAlign: 'center',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: '1.6',
            padding: '0 1rem'
          }}>
            Exploring the world of technology through hands-on experience and continuous learning
          </p>
        </div>
      </div>

      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: 'clamp(2rem, 5vw, 4rem) clamp(1rem, 3vw, 2rem)'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: 'clamp(1rem, 3vw, 2rem)',
          marginBottom: 'clamp(2rem, 5vw, 4rem)'
        }}>
          {internships.map((internship, index) => (
            <div
              key={internship.id}
              data-animate-id={`internship-${internship.id}`}
              style={{
                background: 'rgba(15, 23, 42, 0.6)',
                border: '1px solid rgba(59, 130, 246, 0.2)',
                borderRadius: '16px',
                padding: 'clamp(1.25rem, 4vw, 2rem)',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                minWidth: '0',
                ...getAnimationStyle(`internship-${internship.id}`, index)
              }}
              onMouseEnter={(e) => {
                if (window.innerWidth > 768) {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.5)';
                }
              }}
              onMouseLeave={(e) => {
                if (window.innerWidth > 768) {
                  const isVisible = visibleElements.has(`internship-${internship.id}`);
                  e.currentTarget.style.transform = isVisible ? 'translateY(0)' : 'translateY(50px)';
                  e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.2)';
                }
              }}
              onClick={() => toggleInternship(internship.id)}
            >
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, #3b82f6, #1d4ed8, #1e40af)'
              }} />

              <div style={{ 
                display: 'flex', 
                alignItems: 'flex-start', 
                marginBottom: '1rem',
                flexWrap: 'wrap',
                gap: '0.75rem'
              }}>
                <span style={{ 
                  fontSize: 'clamp(1.5rem, 4vw, 2rem)', 
                  flexShrink: 0 
                }}>
                  {internship.logo}
                </span>
                <div style={{ minWidth: '0', flex: '1' }}>
                  <h3 style={{ 
                    fontSize: 'clamp(1.1rem, 4vw, 1.5rem)', 
                    fontWeight: '600', 
                    color: '#60a5fa',
                    marginBottom: '0.25rem',
                    wordBreak: 'break-word',
                    lineHeight: '1.2'
                  }}>
                    {internship.company}
                  </h3>
                  <p style={{ 
                    color: '#e2e8f0', 
                    fontSize: 'clamp(0.9rem, 3vw, 1.1rem)', 
                    fontWeight: '500',
                    wordBreak: 'break-word',
                    lineHeight: '1.3'
                  }}>
                    {internship.role}
                  </p>
                </div>
              </div>

              <div style={{ 
                display: 'flex', 
                flexDirection: 'column',
                gap: '0.75rem', 
                marginBottom: '1rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', color: '#94a3b8' }}>
                  <Calendar size={14} style={{ marginRight: '0.5rem', flexShrink: 0 }} />
                  <span style={{ fontSize: 'clamp(0.75rem, 2.5vw, 0.9rem)' }}>{internship.duration}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', color: '#94a3b8' }}>
                  <MapPin size={14} style={{ marginRight: '0.5rem', flexShrink: 0 }} />
                  <span style={{ fontSize: 'clamp(0.75rem, 2.5vw, 0.9rem)' }}>{internship.location}</span>
                </div>
              </div>

              <div style={{
                display: 'inline-block',
                background: internship.type === 'Remote' ? 'rgba(34, 197, 94, 0.2)' : 
                           internship.type === 'Hybrid' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(168, 85, 247, 0.2)',
                color: internship.type === 'Remote' ? '#4ade80' : 
                       internship.type === 'Hybrid' ? '#fbbf24' : '#a855f7',
                padding: '0.25rem 0.75rem',
                borderRadius: '20px',
                fontSize: 'clamp(0.7rem, 2vw, 0.8rem)',
                fontWeight: '500',
                marginBottom: '1rem'
              }}>
                {internship.type}
              </div>

              <p style={{ 
                color: '#cbd5e1', 
                lineHeight: '1.6', 
                marginBottom: '1rem',
                fontSize: 'clamp(0.85rem, 2.5vw, 1rem)'
              }}>
                {internship.description}
              </p>

              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem'
              }}>
                <div style={{ 
                  display: 'flex', 
                  flexWrap: 'wrap', 
                  gap: '0.5rem',
                  flex: '1',
                  minWidth: '0'
                }}>
                  {internship.technologies.slice(0, 3).map((tech, i) => (
                    <span
                      key={i}
                      style={{
                        background: 'rgba(59, 130, 246, 0.2)',
                        color: '#93c5fd',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '8px',
                        fontSize: 'clamp(0.65rem, 2vw, 0.75rem)',
                        fontWeight: '500',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                  {internship.technologies.length > 3 && (
                    <span style={{ 
                      color: '#94a3b8', 
                      fontSize: 'clamp(0.65rem, 2vw, 0.75rem)',
                      whiteSpace: 'nowrap'
                    }}>
                      +{internship.technologies.length - 3} more
                    </span>
                  )}
                </div>
                <ChevronDown 
                  size={18} 
                  style={{ 
                    color: '#3b82f6',
                    transform: selectedInternship === internship.id ? 'rotate(180deg)' : 'rotate(0)',
                    transition: 'transform 0.3s ease',
                    flexShrink: 0
                  }} 
                />
              </div>

              {selectedInternship === internship.id && (
                <div style={{
                  marginTop: '2rem',
                  paddingTop: '2rem',
                  borderTop: '1px solid rgba(59, 130, 246, 0.2)',
                  animation: 'expandIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                }}>
                  <div style={{ marginBottom: '2rem' }}>
                    <h4 style={{ 
                      color: '#60a5fa', 
                      marginBottom: '1rem', 
                      display: 'flex', 
                      alignItems: 'center',
                      fontSize: 'clamp(1rem, 3vw, 1.1rem)'
                    }}>
                      <Award size={16} style={{ marginRight: '0.5rem', flexShrink: 0 }} />
                      Key Achievements
                    </h4>
                    <div style={{ display: 'grid', gap: '0.75rem' }}>
                      {internship.achievements.map((achievement, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'flex-start' }}>
                          <div style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                            background: '#3b82f6',
                            marginTop: '0.75rem',
                            marginRight: '1rem',
                            flexShrink: 0
                          }} />
                          <span style={{ 
                            color: '#e2e8f0', 
                            lineHeight: '1.6',
                            fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)'
                          }}>
                            {achievement}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ marginBottom: '2rem' }}>
                    <h4 style={{ 
                      color: '#60a5fa', 
                      marginBottom: '1rem', 
                      display: 'flex', 
                      alignItems: 'center',
                      fontSize: 'clamp(1rem, 3vw, 1.1rem)'
                    }}>
                      <Code size={16} style={{ marginRight: '0.5rem', flexShrink: 0 }} />
                      Key Projects
                    </h4>
                    <div style={{ display: 'grid', gap: '1rem' }}>
                      {internship.projects.map((project, i) => (
                        <div key={i} style={{
                          background: 'rgba(30, 41, 59, 0.5)',
                          padding: 'clamp(0.75rem, 3vw, 1rem)',
                          borderRadius: '8px',
                          border: '1px solid rgba(59, 130, 246, 0.1)'
                        }}>
                          <div style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'flex-start',
                            gap: '1rem'
                          }}>
                            <div style={{ minWidth: '0', flex: '1' }}>
                              <h5 style={{ 
                                color: '#93c5fd', 
                                fontWeight: '600', 
                                marginBottom: '0.5rem',
                                fontSize: 'clamp(0.9rem, 3vw, 1rem)',
                                wordBreak: 'break-word'
                              }}>
                                {project.name}
                              </h5>
                              <p style={{ 
                                color: '#cbd5e1', 
                                fontSize: 'clamp(0.8rem, 2.5vw, 0.9rem)', 
                                lineHeight: '1.5'
                              }}>
                                {project.description}
                              </p>
                            </div>
                            <ExternalLink 
                              size={14} 
                              style={{ 
                                color: '#3b82f6', 
                                cursor: 'pointer', 
                                flexShrink: 0
                              }} 
                              onClick={() => handleCertificateDownload(project.certificate, project.name)}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 style={{ 
                      color: '#60a5fa', 
                      marginBottom: '1rem', 
                      display: 'flex', 
                      alignItems: 'center',
                      fontSize: 'clamp(1rem, 3vw, 1.1rem)'
                    }}>
                      <Lightbulb size={16} style={{ marginRight: '0.5rem', flexShrink: 0 }} />
                      Technologies Used
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {internship.technologies.map((tech, i) => (
                        <span
                          key={i}
                          style={{
                            background: 'rgba(59, 130, 246, 0.2)',
                            color: '#93c5fd',
                            padding: '0.5rem clamp(0.75rem, 2vw, 1rem)',
                            borderRadius: '20px',
                            fontSize: 'clamp(0.75rem, 2.5vw, 0.85rem)',
                            fontWeight: '500',
                            border: '1px solid rgba(59, 130, 246, 0.3)',
                            whiteSpace: 'nowrap'
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div 
          data-animate-id="skills-section"
          style={{
            background: 'rgba(15, 23, 42, 0.6)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            borderRadius: '16px',
            padding: 'clamp(1.5rem, 5vw, 3rem)',
            position: 'relative',
            overflow: 'hidden',
            ...getAnimationStyle('skills-section')
          }}
        >
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(90deg, #3b82f6, #1d4ed8, #1e40af)'
          }} />

          <h2 style={{
            fontSize: 'clamp(1.75rem, 6vw, 2.5rem)',
            fontWeight: '700',
            color: '#60a5fa',
            marginBottom: 'clamp(1.5rem, 4vw, 2rem)',
            textAlign: 'center'
          }}>
            Skills Acquired
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
            gap: 'clamp(1rem, 3vw, 2rem)'
          }}>
            {skills.map((skillGroup, index) => (
              <div 
                key={index} 
                data-animate-id={`skill-${index}`}
                style={{
                  background: 'rgba(30, 41, 59, 0.5)',
                  padding: 'clamp(1.25rem, 4vw, 2rem)',
                  borderRadius: '12px',
                  border: '1px solid rgba(59, 130, 246, 0.1)',
                  minWidth: '0',
                  ...getAnimationStyle(`skill-${index}`, index)
                }}
              >
                <h3 style={{
                  color: '#93c5fd',
                  fontWeight: '600',
                  marginBottom: '1rem',
                  fontSize: 'clamp(1rem, 3.5vw, 1.25rem)',
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.5rem'
                }}>
                  {skillGroup.category === 'Frontend' && <Code size={18} style={{ flexShrink: 0 }} />}
                  {skillGroup.category === 'Backend' && <Lightbulb size={18} style={{ flexShrink: 0 }} />}
                  {skillGroup.category === 'Tools' && <Award size={18} style={{ flexShrink: 0 }} />}
                  {skillGroup.category === 'Soft Skills' && <Users size={18} style={{ flexShrink: 0 }} />}
                  <span>{skillGroup.category}</span>
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  {skillGroup.items.map((skill, i) => (
                    <span
                      key={i}
                      style={{
                        background: 'rgba(59, 130, 246, 0.15)',
                        color: '#e2e8f0',
                        padding: '0.5rem clamp(0.75rem, 2.5vw, 1rem)',
                        borderRadius: '20px',
                        fontSize: 'clamp(0.75rem, 2.5vw, 0.9rem)',
                        fontWeight: '500',
                        border: '1px solid rgba(59, 130, 246, 0.2)',
                        transition: 'all 0.3s ease',
                        cursor: 'default',
                        whiteSpace: 'nowrap'
                      }}
                      onMouseEnter={(e) => {
                        if (window.innerWidth > 768) {
                          e.target.style.background = 'rgba(59, 130, 246, 0.3)';
                          e.target.style.transform = 'translateY(-2px)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (window.innerWidth > 768) {
                          e.target.style.background = 'rgba(59, 130, 246, 0.15)';
                          e.target.style.transform = 'translateY(0)';
                        }
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes expandIn {
          from { 
            opacity: 0; 
            transform: translateY(-20px) scaleY(0.8); 
            transformOrigin: top;
          }
          to { 
            opacity: 1; 
            transform: translateY(0) scaleY(1); 
            transformOrigin: top;
          }
        }
        
        * {
          box-sizing: border-box;
        }
        
        body {
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
        }
        
        @media (max-width: 768px) {
          .skill-item:hover {
            background: rgba(59, 130, 246, 0.15) !important;
            transform: none !important;
          }
          
          [data-animate-id] {
            touch-action: manipulation;
          }
        }
        
        @media (max-width: 480px) {
          h1 {
            word-break: break-word;
          }
          
          * {
            word-wrap: break-word;
            overflow-wrap: break-word;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
};

export default InternshipPage;