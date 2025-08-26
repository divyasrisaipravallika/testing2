// import React, { useState, useEffect, useRef } from 'react';
// import { Download, Award, Calendar, Building2, Code2, Database, Globe, Cpu, ExternalLink, Search, Filter } from 'lucide-react';

// const CertificatesPage = () => {
//   const [isLoaded, setIsLoaded] = useState(false);
//   const [visibleElements, setVisibleElements] = useState(new Set());
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedDomain, setSelectedDomain] = useState('All');
//   const [filteredCertificates, setFilteredCertificates] = useState([]);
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

//   const certificates = [
//     {
//       id: 1,
//       name: "React Developer Professional",
//       certifiedBy: "Meta",
//       dateOfCompletion: "26 Jan 2024",
//       domain: "Web Development",
//       icon: "⚛️",
//       color: "#61dafb",
//       downloadUrl: "#",
//       verified: true
//     },
//     {
//       id: 2,
//       name: "Full Stack Web Development",
//       certifiedBy: "freeCodeCamp",
//       dateOfCompletion: "15 Mar 2024",
//       domain: "Web Development",
//       icon: "🌐",
//       color: "#0a0a23",
//       downloadUrl: "#",
//       verified: true
//     },
//     {
//       id: 3,
//       name: "Python for Data Science",
//       certifiedBy: "IBM",
//       dateOfCompletion: "8 Dec 2023",
//       domain: "Data Science",
//       icon: "🐍",
//       color: "#306998",
//       downloadUrl: "#",
//       verified: true
//     },
//     {
//       id: 4,
//       name: "JavaScript Algorithms",
//       certifiedBy: "freeCodeCamp",
//       dateOfCompletion: "22 Feb 2024",
//       domain: "Programming",
//       icon: "🔧",
//       color: "#f7df1e",
//       downloadUrl: "#",
//       verified: true
//     },
//     {
//       id: 5,
//       name: "Machine Learning Fundamentals",
//       certifiedBy: "Google",
//       dateOfCompletion: "5 Nov 2023",
//       domain: "AI/ML",
//       icon: "🤖",
//       color: "#4285f4",
//       downloadUrl: "#",
//       verified: true
//     },
//     {
//       id: 6,
//       name: "Cloud Computing Essentials",
//       certifiedBy: "Amazon",
//       dateOfCompletion: "18 Jan 2024",
//       domain: "Cloud Computing",
//       icon: "☁️",
//       color: "#ff9900",
//       downloadUrl: "#",
//       verified: true
//     },
//     {
//       id: 7,
//       name: "Database Design & Management",
//       certifiedBy: "Oracle",
//       dateOfCompletion: "12 Apr 2024",
//       domain: "Database",
//       icon: "🗄️",
//       color: "#f80000",
//       downloadUrl: "#",
//       verified: true
//     },
//     {
//       id: 8,
//       name: "Cybersecurity Fundamentals",
//       certifiedBy: "Cisco",
//       dateOfCompletion: "29 Oct 2023",
//       domain: "Security",
//       icon: "🔒",
//       color: "#00bceb",
//       downloadUrl: "#",
//       verified: true
//     }
//   ];

//   const domains = ['All', ...new Set(certificates.map(cert => cert.domain))];

//   useEffect(() => {
//     let filtered = certificates;
    
//     if (searchTerm) {
//       filtered = filtered.filter(cert => 
//         cert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         cert.certifiedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         cert.domain.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }
    
//     if (selectedDomain !== 'All') {
//       filtered = filtered.filter(cert => cert.domain === selectedDomain);
//     }
    
//     setFilteredCertificates(filtered);
//   }, [searchTerm, selectedDomain]);

//   const getAnimationStyle = (animateId, index = 0) => {
//     const isVisible = visibleElements.has(animateId);
//     return {
//       transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
//       opacity: isVisible ? 1 : 0,
//       transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s`
//     };
//   };

//   const handleDownload = (cert) => {
//     // In a real application, this would trigger an actual download
//     console.log(`Downloading certificate: ${cert.name}`);
//     // You can replace this with actual download logic
//     // window.open(cert.downloadUrl, '_blank');
//   };

//   const getDomainIcon = (domain) => {
//     const iconMap = {
//       'Web Development': Globe,
//       'Programming': Code2,
//       'Data Science': Database,
//       'AI/ML': Cpu,
//       'Cloud Computing': Globe,
//       'Database': Database,
//       'Security': Award
//     };
//     return iconMap[domain] || Award;
//   };

//   return (
//     <div id="certificates"style={{ 
//       minHeight: '100vh', 
//       background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #334155 50%, #1e3a8a 75%, #1e40af 100%)',
//       color: '#ffffff',
//       fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
//       overflow: 'hidden',
//       overflowY: 'auto'
//     }}>
//       {/* Header Section */}
//       <div style={{
//         background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 58, 138, 0.7))',
//         backdropFilter: 'blur(15px)',
//         padding: 'clamp(2rem, 5vw, 3rem) 1rem',
//         borderBottom: '1px solid rgba(59, 130, 246, 0.3)'
//       }}>
//         <div 
//           style={{ 
//             maxWidth: '1400px', 
//             margin: '0 auto', 
//             padding: '0 clamp(1rem, 3vw, 2rem)',
//             ...getAnimationStyle('header')
//           }}
//           data-animate-id="header"
//         >
//           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'clamp(0.5rem, 2vw, 1rem)' }}>
//             <Award size={48} style={{ color: '#60a5fa', marginRight: '1rem' }} />
//             <h1 style={{
//               fontSize: 'clamp(1.75rem, 8vw, 4rem)',
//               fontWeight: '700',
//               background: 'linear-gradient(135deg, #60a5fa, #3b82f6, #1d4ed8)',
//               backgroundClip: 'text',
//               WebkitBackgroundClip: 'text',
//               WebkitTextFillColor: 'transparent',
//               lineHeight: '1.1',
//               margin: 0
//             }}>
//               My Certifications
//             </h1>
//           </div>
//           <p style={{
//             fontSize: 'clamp(1rem, 3vw, 1.25rem)',
//             color: '#a1a1aa',
//             textAlign: 'center',
//             maxWidth: '700px',
//             margin: '0 auto',
//             lineHeight: '1.6',
//             padding: '0 1rem'
//           }}>
//             Professional certifications and achievements that showcase my expertise and commitment to continuous learning
//           </p>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div style={{ 
//         maxWidth: '1400px', 
//         margin: '0 auto', 
//         padding: 'clamp(2rem, 5vw, 4rem) clamp(1rem, 3vw, 2rem)'
//       }}>
        
//         {/* Search and Filter Controls */}
//         <div 
//           data-animate-id="controls"
//           style={{
//             display: 'flex',
//             flexDirection: window.innerWidth > 768 ? 'row' : 'column',
//             gap: '1rem',
//             marginBottom: '2rem',
//             ...getAnimationStyle('controls')
//           }}
//         >
//           {/* Search */}
//           <div style={{ 
//             position: 'relative', 
//             flex: window.innerWidth > 768 ? '1' : 'none',
//             maxWidth: window.innerWidth > 768 ? '400px' : '100%'
//           }}>
//             <Search size={20} style={{
//               position: 'absolute',
//               left: '1rem',
//               top: '50%',
//               transform: 'translateY(-50%)',
//               color: '#94a3b8',
//               pointerEvents: 'none'
//             }} />
//             <input
//               type="text"
//               placeholder="Search certificates..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               style={{
//                 width: '100%',
//                 padding: '0.75rem 1rem 0.75rem 3rem',
//                 background: 'rgba(30, 41, 59, 0.8)',
//                 border: '1px solid rgba(59, 130, 246, 0.3)',
//                 borderRadius: '12px',
//                 color: '#ffffff',
//                 fontSize: '1rem',
//                 outline: 'none',
//                 transition: 'all 0.3s ease'
//               }}
//               onFocus={(e) => {
//                 e.target.style.borderColor = '#60a5fa';
//                 e.target.style.boxShadow = '0 0 0 2px rgba(96, 165, 250, 0.2)';
//               }}
//               onBlur={(e) => {
//                 e.target.style.borderColor = 'rgba(59, 130, 246, 0.3)';
//                 e.target.style.boxShadow = 'none';
//               }}
//             />
//           </div>

//           {/* Domain Filter */}
//           <div style={{ position: 'relative', minWidth: '200px' }}>
//             <Filter size={20} style={{
//               position: 'absolute',
//               left: '1rem',
//               top: '50%',
//               transform: 'translateY(-50%)',
//               color: '#94a3b8',
//               pointerEvents: 'none'
//             }} />
//             <select
//               value={selectedDomain}
//               onChange={(e) => setSelectedDomain(e.target.value)}
//               style={{
//                 width: '100%',
//                 padding: '0.75rem 1rem 0.75rem 3rem',
//                 background: 'rgba(30, 41, 59, 0.8)',
//                 border: '1px solid rgba(59, 130, 246, 0.3)',
//                 borderRadius: '12px',
//                 color: '#ffffff',
//                 fontSize: '1rem',
//                 outline: 'none',
//                 cursor: 'pointer',
//                 appearance: 'none'
//               }}
//             >
//               {domains.map(domain => (
//                 <option key={domain} value={domain} style={{ background: '#1e293b', color: '#ffffff' }}>
//                   {domain}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>

//         {/* Statistics Cards */}
//         <div 
//           data-animate-id="stats"
//           style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//             gap: '1rem',
//             marginBottom: '3rem',
//             ...getAnimationStyle('stats')
//           }}
//         >
//           <div style={{
//             background: 'rgba(15, 23, 42, 0.6)',
//             border: '1px solid rgba(59, 130, 246, 0.2)',
//             borderRadius: '12px',
//             padding: '1.5rem',
//             textAlign: 'center'
//           }}>
//             <h3 style={{ fontSize: '2rem', fontWeight: '700', color: '#60a5fa', margin: '0 0 0.5rem 0' }}>
//               {certificates.length}
//             </h3>
//             <p style={{ color: '#94a3b8', margin: 0 }}>Total Certificates</p>
//           </div>
//           <div style={{
//             background: 'rgba(15, 23, 42, 0.6)',
//             border: '1px solid rgba(59, 130, 246, 0.2)',
//             borderRadius: '12px',
//             padding: '1.5rem',
//             textAlign: 'center'
//           }}>
//             <h3 style={{ fontSize: '2rem', fontWeight: '700', color: '#10b981', margin: '0 0 0.5rem 0' }}>
//               {domains.length - 1}
//             </h3>
//             <p style={{ color: '#94a3b8', margin: 0 }}>Domains</p>
//           </div>
//           <div style={{
//             background: 'rgba(15, 23, 42, 0.6)',
//             border: '1px solid rgba(59, 130, 246, 0.2)',
//             borderRadius: '12px',
//             padding: '1.5rem',
//             textAlign: 'center'
//           }}>
//             <h3 style={{ fontSize: '2rem', fontWeight: '700', color: '#f59e0b', margin: '0 0 0.5rem 0' }}>
//               {filteredCertificates.length}
//             </h3>
//             <p style={{ color: '#94a3b8', margin: 0 }}>Showing</p>
//           </div>
//         </div>

//         {/* Certificates Table */}
//         <div 
//           data-animate-id="table-container"
//           style={{
//             background: 'rgba(15, 23, 42, 0.6)',
//             border: '1px solid rgba(59, 130, 246, 0.2)',
//             borderRadius: '16px',
//             overflow: 'hidden',
//             position: 'relative',
//             ...getAnimationStyle('table-container')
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

//           {/* Table Header - Hidden on mobile, shown on tablet+ */}
//           <div style={{
//             display: window.innerWidth > 768 ? 'grid' : 'none',
//             gridTemplateColumns: '80px 1fr 200px 180px 150px 120px',
//             gap: '1rem',
//             padding: '1.5rem 2rem',
//             background: 'rgba(30, 41, 59, 0.5)',
//             borderBottom: '1px solid rgba(59, 130, 246, 0.2)',
//             alignItems: 'center'
//           }}>
//             <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem' }}>S.No</div>
//             <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem' }}>Certificate Name</div>
//             <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem' }}>Certified By</div>
//             <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem' }}>Date of Completion</div>
//             <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem' }}>Domain</div>
//             <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem', textAlign: 'center' }}>Download</div>
//           </div>

//           {/* Table Body */}
//           <div>
//             {filteredCertificates.length === 0 ? (
//               <div style={{
//                 padding: '3rem 2rem',
//                 textAlign: 'center',
//                 color: '#94a3b8'
//               }}>
//                 <Award size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
//                 <p style={{ fontSize: '1.1rem', margin: 0 }}>
//                   No certificates found matching your criteria
//                 </p>
//               </div>
//             ) : (
//               filteredCertificates.map((cert, index) => {
//                 const DomainIcon = getDomainIcon(cert.domain);
                
//                 return (
//                   <div
//                     key={cert.id}
//                     data-animate-id={`cert-${cert.id}`}
//                     style={{
//                       display: window.innerWidth > 768 ? 'grid' : 'block',
//                       gridTemplateColumns: window.innerWidth > 768 ? '80px 1fr 200px 180px 150px 120px' : 'none',
//                       gap: window.innerWidth > 768 ? '1rem' : '0',
//                       padding: window.innerWidth > 768 ? '1.5rem 2rem' : '1.5rem',
//                       borderBottom: index < filteredCertificates.length - 1 ? '1px solid rgba(59, 130, 246, 0.1)' : 'none',
//                       alignItems: 'center',
//                       transition: 'all 0.3s ease',
//                       cursor: 'pointer',
//                       ...getAnimationStyle(`cert-${cert.id}`, index)
//                     }}
//                     onMouseEnter={(e) => {
//                       if (window.innerWidth > 768) {
//                         e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)';
//                         e.currentTarget.style.transform = 'translateX(4px)';
//                       }
//                     }}
//                     onMouseLeave={(e) => {
//                       if (window.innerWidth > 768) {
//                         e.currentTarget.style.background = 'transparent';
//                         e.currentTarget.style.transform = 'translateX(0)';
//                       }
//                     }}
//                   >
//                     {/* Mobile Layout */}
//                     {window.innerWidth <= 768 ? (
//                       <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
//                         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//                           <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
//                             <span style={{ 
//                               fontSize: '1.5rem',
//                               background: 'rgba(30, 41, 59, 0.5)',
//                               padding: '0.5rem',
//                               borderRadius: '8px',
//                               display: 'flex',
//                               alignItems: 'center',
//                               justifyContent: 'center',
//                               minWidth: '40px',
//                               height: '40px'
//                             }}>
//                               {cert.icon}
//                             </span>
//                             <div>
//                               <h3 style={{ 
//                                 color: '#60a5fa', 
//                                 fontWeight: '600', 
//                                 margin: '0 0 0.25rem 0',
//                                 fontSize: 'clamp(1rem, 3vw, 1.1rem)',
//                                 lineHeight: '1.2'
//                               }}>
//                                 {cert.name}
//                               </h3>
//                               <p style={{ 
//                                 color: '#94a3b8', 
//                                 margin: 0, 
//                                 fontSize: 'clamp(0.8rem, 2.5vw, 0.9rem)'
//                               }}>
//                                 {cert.certifiedBy}
//                               </p>
//                             </div>
//                           </div>
//                           <span style={{
//                             background: 'rgba(59, 130, 246, 0.2)',
//                             color: '#93c5fd',
//                             padding: '0.25rem 0.75rem',
//                             borderRadius: '20px',
//                             fontSize: '0.75rem',
//                             fontWeight: '500',
//                             flexShrink: 0
//                           }}>
//                             #{index + 1}
//                           </span>
//                         </div>
                        
//                         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.9rem' }}>
//                           <div>
//                             <span style={{ color: '#94a3b8', display: 'block', marginBottom: '0.25rem' }}>Date:</span>
//                             <span style={{ color: '#e2e8f0', fontWeight: '500' }}>{cert.dateOfCompletion}</span>
//                           </div>
//                           <div>
//                             <span style={{ color: '#94a3b8', display: 'block', marginBottom: '0.25rem' }}>Domain:</span>
//                             <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
//                               <DomainIcon size={16} style={{ color: cert.color }} />
//                               <span style={{ color: '#e2e8f0', fontWeight: '500' }}>{cert.domain}</span>
//                             </div>
//                           </div>
//                         </div>

//                         <button
//                           onClick={() => handleDownload(cert)}
//                           style={{
//                             background: 'linear-gradient(135deg, #10b981, #059669)',
//                             color: '#ffffff',
//                             border: 'none',
//                             padding: '0.75rem 1.5rem',
//                             borderRadius: '8px',
//                             fontSize: '0.9rem',
//                             fontWeight: '500',
//                             cursor: 'pointer',
//                             display: 'flex',
//                             alignItems: 'center',
//                             justifyContent: 'center',
//                             gap: '0.5rem',
//                             transition: 'all 0.3s ease',
//                             width: '100%'
//                           }}
//                           onMouseEnter={(e) => {
//                             e.target.style.transform = 'translateY(-2px)';
//                             e.target.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.3)';
//                           }}
//                           onMouseLeave={(e) => {
//                             e.target.style.transform = 'translateY(0)';
//                             e.target.style.boxShadow = 'none';
//                           }}
//                         >
//                           <Download size={16} />
//                           Download Certificate
//                         </button>
//                       </div>
//                     ) : (
//                       /* Desktop Layout */
//                       <>
//                         <div style={{ 
//                           background: 'rgba(59, 130, 246, 0.2)',
//                           color: '#93c5fd',
//                           padding: '0.5rem',
//                           borderRadius: '8px',
//                           textAlign: 'center',
//                           fontWeight: '600',
//                           fontSize: '0.9rem'
//                         }}>
//                           {index + 1}
//                         </div>
                        
//                         <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', minWidth: '0' }}>
//                           <span style={{ 
//                             fontSize: '1.5rem',
//                             background: 'rgba(30, 41, 59, 0.5)',
//                             padding: '0.75rem',
//                             borderRadius: '8px',
//                             display: 'flex',
//                             alignItems: 'center',
//                             justifyContent: 'center',
//                             flexShrink: 0
//                           }}>
//                             {cert.icon}
//                           </span>
//                           <div style={{ minWidth: '0' }}>
//                             <h3 style={{ 
//                               color: '#60a5fa', 
//                               fontWeight: '600', 
//                               margin: '0 0 0.25rem 0',
//                               fontSize: '1.1rem',
//                               wordBreak: 'break-word'
//                             }}>
//                               {cert.name}
//                             </h3>
//                             {cert.verified && (
//                               <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
//                                 <div style={{
//                                   width: '8px',
//                                   height: '8px',
//                                   background: '#10b981',
//                                   borderRadius: '50%'
//                                 }} />
//                                 <span style={{ color: '#10b981', fontSize: '0.8rem', fontWeight: '500' }}>
//                                   Verified
//                                 </span>
//                               </div>
//                             )}
//                           </div>
//                         </div>
                        
//                         <div style={{ color: '#e2e8f0', fontWeight: '500', fontSize: '1rem' }}>
//                           {cert.certifiedBy}
//                         </div>
                        
//                         <div style={{ 
//                           color: '#cbd5e1',
//                           display: 'flex',
//                           alignItems: 'center',
//                           gap: '0.5rem'
//                         }}>
//                           <Calendar size={16} />
//                           {cert.dateOfCompletion}
//                         </div>
                        
//                         <div style={{ 
//                           display: 'flex',
//                           alignItems: 'center',
//                           gap: '0.75rem'
//                         }}>
//                           <DomainIcon size={18} style={{ color: cert.color }} />
//                           <span style={{ color: '#e2e8f0', fontWeight: '500' }}>
//                             {cert.domain}
//                           </span>
//                         </div>
                        
//                         <div style={{ textAlign: 'center' }}>
//                           <button
//                             onClick={() => handleDownload(cert)}
//                             style={{
//                               background: 'linear-gradient(135deg, #10b981, #059669)',
//                               color: '#ffffff',
//                               border: 'none',
//                               padding: '0.5rem 1rem',
//                               borderRadius: '8px',
//                               fontSize: '0.9rem',
//                               fontWeight: '500',
//                               cursor: 'pointer',
//                               display: 'flex',
//                               alignItems: 'center',
//                               justifyContent: 'center',
//                               gap: '0.5rem',
//                               transition: 'all 0.3s ease',
//                               minWidth: '100px'
//                             }}
//                             onMouseEnter={(e) => {
//                               e.target.style.transform = 'translateY(-2px)';
//                               e.target.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.3)';
//                             }}
//                             onMouseLeave={(e) => {
//                               e.target.style.transform = 'translateY(0)';
//                               e.target.style.boxShadow = 'none';
//                             }}
//                           >
//                             <Download size={16} />
//                             Download
//                           </button>
//                         </div>
//                       </>
//                     )}
//                   </div>
//                 );
//               })
//             )}
//           </div>
//         </div>

//         {/* Footer Note */}
//         {filteredCertificates.length > 0 && (
//           <div 
//             data-animate-id="footer-note"
//             style={{
//               marginTop: '2rem',
//               padding: '1.5rem',
//               background: 'rgba(15, 23, 42, 0.4)',
//               borderRadius: '12px',
//               border: '1px solid rgba(59, 130, 246, 0.2)',
//               textAlign: 'center',
//               ...getAnimationStyle('footer-note')
//             }}
//           >
//             <p style={{
//               color: '#94a3b8',
//               margin: 0,
//               fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)',
//               lineHeight: '1.6'
//             }}>
//               All certificates are verified and can be downloaded in PDF format. 
//               Click on any download button to get the certificate file.
//             </p>
//           </div>
//         )}
//       </div>

//       <style jsx>{`
//         * {
//           box-sizing: border-box;
//         }
        
//         body {
//           margin: 0;
//           padding: 0;
//         }

//         html {
//           scroll-behavior: smooth;
//         }

//         select option {
//           background: #1e293b !important;
//           color: #ffffff !important;
//         }
        
//         @media (max-width: 768px) {
//           button:hover {
//             transform: none !important;
//             box-shadow: none !important;
//           }
//         }
        
//         @media (max-width: 480px) {
//           h1, h2, h3 {
//             word-break: break-word;
//           }
          
//           * {
//             word-wrap: break-word;
//             overflow-wrap: break-word;
//           }
//         }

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

// export default CertificatesPage;



// import React, { useState, useEffect, useRef } from 'react';
// import { Download, Award, Calendar, Building2, Code2, Database, Globe, Cpu, ExternalLink, Search, Filter } from 'lucide-react';

// const CertificatesPage = () => {
//   const [isLoaded, setIsLoaded] = useState(false);
//   const [visibleElements, setVisibleElements] = useState(new Set());
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedDomain, setSelectedDomain] = useState('All');
//   const [filteredCertificates, setFilteredCertificates] = useState([]);
//   const observerRef = useRef(null);

//   useEffect(() => {
//     setIsLoaded(true);
    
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

//   const certificates = [
//     {
//       id: 1,
//       name: "HTML and CSS",
//       certifiedBy: "Certiport",
//       dateOfCompletion: "15 Jan 2024",
//       domain: "Web Development",
//       icon: "🌐",
//       color: "#e34f26",
//       downloadUrl: "/html.png",
//       verified: true
//     },
//     {
//       id: 2,
//       name: "Python Programming",
//       certifiedBy: "Certiport",
//       dateOfCompletion: "20 Feb 2024",
//       domain: "Programming",
//       icon: "🐍",
//       color: "#306998",
//       downloadUrl: "/python_itspecialist.png",
//       verified: true
//     },
//     {
//       id: 3,
//       name: "JavaScript",
//       certifiedBy: "Certiport",
//       dateOfCompletion: "10 Mar 2024",
//       domain: "Web Development",
//       icon: "🔧",
//       color: "#f7df1e",
//       downloadUrl: "/certificates/JavaScript_Certiport.pdf",
//       verified: true
//     },
//     {
//       id: 4,
//       name: "C Programming",
//       certifiedBy: "Cisco Networking Academy",
//       dateOfCompletion: "5 Dec 2023",
//       domain: "Programming",
//       icon: "💻",
//       color: "#00bceb",
//       downloadUrl: "/certificates/C_Cisco.pdf",
//       verified: true
//     },
//     {
//       id: 5,
//       name: "Python",
//       certifiedBy: "Cisco Networking Academy",
//       dateOfCompletion: "12 Jan 2024",
//       domain: "Programming",
//       icon: "🐍",
//       color: "#306998",
//       downloadUrl: "/certificates/Python_Cisco.pdf",
//       verified: true
//     },
//     {
//       id: 6,
//       name: "Java",
//       certifiedBy: "Cisco Networking Academy",
//       dateOfCompletion: "25 Feb 2024",
//       domain: "Programming",
//       icon: "☕",
//       color: "#b07219",
//       downloadUrl: "/certificates/Java_Cisco.pdf",
//       verified: true
//     },
//     {
//       id: 7,
//       name: "CCNA Programming",
//       certifiedBy: "Cisco Networking Academy",
//       dateOfCompletion: "30 Mar 2024",
//       domain: "Networking",
//       icon: "🌐",
//       color: "#00bceb",
//       downloadUrl: "/certificates/CCNA_Cisco.pdf",
//       verified: true
//     },
//     {
//       id: 8,
//       name: "Database Management System",
//       certifiedBy: "NPTEL",
//       dateOfCompletion: "18 Apr 2024",
//       domain: "Database",
//       icon: "🗄️",
//       color: "#008080",
//       downloadUrl: "/certificates/DBMS_NPTEL.pdf",
//       verified: true
//     },
//     {
//       id: 9,
//       name: "JavaScript Basics",
//       certifiedBy: "HackerRank",
//       dateOfCompletion: "10 Feb 2024",
//       domain: "Web Development",
//       icon: "🔧",
//       color: "#2ecc71",
//       downloadUrl: "/certificates/JavaScript_HackerRank.pdf",
//       verified: true
//     },
//     {
//       id: 10,
//       name: "Certified Pega System Administrator",
//       certifiedBy: "Pega",
//       dateOfCompletion: "28 Apr 2024",
//       domain: "Business Process Management",
//       icon: "⚙️",
//       color: "#1e40af",
//       downloadUrl: "/certificates/Pega_Administrator.pdf",
//       verified: true
//     }
//   ];

//   const domains = ['All', ...new Set(certificates.map(cert => cert.domain))];

//   useEffect(() => {
//     let filtered = certificates;
    
//     if (searchTerm) {
//       filtered = filtered.filter(cert => 
//         cert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         cert.certifiedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         cert.domain.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }
    
//     if (selectedDomain !== 'All') {
//       filtered = filtered.filter(cert => cert.domain === selectedDomain);
//     }
    
//     setFilteredCertificates(filtered);
//   }, [searchTerm, selectedDomain]);

//   const getAnimationStyle = (animateId, index = 0) => {
//     const isVisible = visibleElements.has(animateId);
//     return {
//       transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
//       opacity: isVisible ? 1 : 0,
//       transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s`
//     };
//   };

//   const handleDownload = (cert) => {
//     const link = document.createElement('a');
//     link.href = cert.downloadUrl;
//     link.download = cert.name.replace(/\s+/g, '_') + '.pdf';
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const getDomainIcon = (domain) => {
//     const iconMap = {
//       'Web Development': Globe,
//       'Programming': Code2,
//       'Networking': Globe,
//       'Database': Database,
//       'Business Process Management': Cpu
//     };
//     return iconMap[domain] || Award;
//   };

//   return (
//     <div id="certificates" style={{ 
//       minHeight: '100vh', 
//       // background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #334155 50%, #1e3a8a 75%, #1e40af 100%)',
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
//             maxWidth: '1400px', 
//             margin: '0 auto', 
//             padding: '0 clamp(1rem, 3vw, 2rem)',
//             ...getAnimationStyle('header')
//           }}
//           data-animate-id="header"
//         >
//           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'clamp(0.5rem, 2vw, 1rem)' }}>
//             <Award size={48} style={{ color: '#60a5fa', marginRight: '1rem' }} />
//             <h1 style={{
//               fontSize: 'clamp(1.75rem, 8vw, 4rem)',
//               fontWeight: '700',
//               background: 'linear-gradient(135deg, #60a5fa, #3b82f6, #1d4ed8)',
//               backgroundClip: 'text',
//               WebkitBackgroundClip: 'text',
//               WebkitTextFillColor: 'transparent',
//               lineHeight: '1.1',
//               margin: 0
//             }}>
//               My Certifications
//             </h1>
//           </div>
//           <p style={{
//             fontSize: 'clamp(1rem, 3vw, 1.25rem)',
//             color: '#a1a1aa',
//             textAlign: 'center',
//             maxWidth: '700px',
//             margin: '0 auto',
//             lineHeight: '1.6',
//             padding: '0 1rem'
//           }}>
//             Professional certifications and achievements that showcase my expertise and commitment to continuous learning
//           </p>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div style={{ 
//         maxWidth: '1400px', 
//         margin: '0 auto', 
//         padding: 'clamp(2rem, 5vw, 4rem) clamp(1rem, 3vw, 2rem)'
//       }}>
        
//         {/* Search and Filter Controls */}
//         <div 
//           data-animate-id="controls"
//           style={{
//             display: 'flex',
//             flexDirection: window.innerWidth > 768 ? 'row' : 'column',
//             gap: '1rem',
//             marginBottom: '2rem',
//             ...getAnimationStyle('controls')
//           }}
//         >
//           <div style={{ 
//             position: 'relative', 
//             flex: window.innerWidth > 768 ? '1' : 'none',
//             maxWidth: window.innerWidth > 768 ? '400px' : '100%'
//           }}>
//             <Search size={20} style={{
//               position: 'absolute',
//               left: '1rem',
//               top: '50%',
//               transform: 'translateY(-50%)',
//               color: '#94a3b8',
//               pointerEvents: 'none'
//             }} />
//             <input
//               type="text"
//               placeholder="Search certificates..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               style={{
//                 width: '100%',
//                 padding: '0.75rem 1rem 0.75rem 3rem',
//                 background: 'rgba(30, 41, 59, 0.8)',
//                 border: '1px solid rgba(59, 130, 246, 0.3)',
//                 borderRadius: '12px',
//                 color: '#ffffff',
//                 fontSize: '1rem',
//                 outline: 'none',
//                 transition: 'all 0.3s ease'
//               }}
//               onFocus={(e) => {
//                 e.target.style.borderColor = '#60a5fa';
//                 e.target.style.boxShadow = '0 0 0 2px rgba(96, 165, 250, 0.2)';
//               }}
//               onBlur={(e) => {
//                 e.target.style.borderColor = 'rgba(59, 130, 246, 0.3)';
//                 e.target.style.boxShadow = 'none';
//               }}
//             />
//           </div>

//           <div style={{ position: 'relative', minWidth: '200px' }}>
//             <Filter size={20} style={{
//               position: 'absolute',
//               left: '1rem',
//               top: '50%',
//               transform: 'translateY(-50%)',
//               color: '#94a3b8',
//               pointerEvents: 'none'
//             }} />
//             <select
//               value={selectedDomain}
//               onChange={(e) => setSelectedDomain(e.target.value)}
//               style={{
//                 width: '100%',
//                 padding: '0.75rem 1rem 0.75rem 3rem',
//                 background: 'rgba(30, 41, 59, 0.8)',
//                 border: '1px solid rgba(59, 130, 246, 0.3)',
//                 borderRadius: '12px',
//                 color: '#ffffff',
//                 fontSize: '1rem',
//                 outline: 'none',
//                 cursor: 'pointer',
//                 appearance: 'none'
//               }}
//             >
//               {domains.map(domain => (
//                 <option key={domain} value={domain} style={{ background: '#1e293b', color: '#ffffff' }}>
//                   {domain}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>

//         {/* Statistics Cards */}
//         <div 
//           data-animate-id="stats"
//           style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//             gap: '1rem',
//             marginBottom: '3rem',
//             ...getAnimationStyle('stats')
//           }}
//         >
//           <div style={{
//             background: 'rgba(15, 23, 42, 0.6)',
//             border: '1px solid rgba(59, 130, 246, 0.2)',
//             borderRadius: '12px',
//             padding: '1.5rem',
//             textAlign: 'center'
//           }}>
//             <h3 style={{ fontSize: '2rem', fontWeight: '700', color: '#60a5fa', margin: '0 0 0.5rem 0' }}>
//               {certificates.length}
//             </h3>
//             <p style={{ color: '#94a3b8', margin: 0 }}>Total Certificates</p>
//           </div>
//           <div style={{
//             background: 'rgba(15, 23, 42, 0.6)',
//             border: '1px solid rgba(59, 130, 246, 0.2)',
//             borderRadius: '12px',
//             padding: '1.5rem',
//             textAlign: 'center'
//           }}>
//             <h3 style={{ fontSize: '2rem', fontWeight: '700', color: '#10b981', margin: '0 0 0.5rem 0' }}>
//               {domains.length - 1}
//             </h3>
//             <p style={{ color: '#94a3b8', margin: 0 }}>Domains</p>
//           </div>
//           <div style={{
//             background: 'rgba(15, 23, 42, 0.6)',
//             border: '1px solid rgba(59, 130, 246, 0.2)',
//             borderRadius: '12px',
//             padding: '1.5rem',
//             textAlign: 'center'
//           }}>
//             <h3 style={{ fontSize: '2rem', fontWeight: '700', color: '#f59e0b', margin: '0 0 0.5rem 0' }}>
//               {filteredCertificates.length}
//             </h3>
//             <p style={{ color: '#94a3b8', margin: 0 }}>Showing</p>
//           </div>
//         </div>

//         {/* Certificates Table */}
//         <div 
//           data-animate-id="table-container"
//           style={{
//             background: 'rgba(15, 23, 42, 0.6)',
//             border: '1px solid rgba(59, 130, 246, 0.2)',
//             borderRadius: '16px',
//             overflow: 'hidden',
//             position: 'relative',
//             ...getAnimationStyle('table-container')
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

//           <div style={{
//             display: window.innerWidth > 768 ? 'grid' : 'none',
//             gridTemplateColumns: '80px 1fr 200px 180px 150px 120px',
//             gap: '1rem',
//             padding: '1.5rem 2rem',
//             background: 'rgba(30, 41, 59, 0.5)',
//             borderBottom: '1px solid rgba(59, 130, 246, 0.2)',
//             alignItems: 'center'
//           }}>
//             <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem' }}>S.No</div>
//             <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem' }}>Certificate Name</div>
//             <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem' }}>Certified By</div>
//             <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem' }}>Date of Completion</div>
//             <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem' }}>Domain</div>
//             <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem', textAlign: 'center' }}>Download</div>
//           </div>

//           <div>
//             {filteredCertificates.length === 0 ? (
//               <div style={{
//                 padding: '3rem 2rem',
//                 textAlign: 'center',
//                 color: '#94a3b8'
//               }}>
//                 <Award size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
//                 <p style={{ fontSize: '1.1rem', margin: 0 }}>
//                   No certificates found matching your criteria
//                 </p>
//               </div>
//             ) : (
//               filteredCertificates.map((cert, index) => {
//                 const DomainIcon = getDomainIcon(cert.domain);
                
//                 return (
//                   <div
//                     key={cert.id}
//                     data-animate-id={`cert-${cert.id}`}
//                     style={{
//                       display: window.innerWidth > 768 ? 'grid' : 'block',
//                       gridTemplateColumns: window.innerWidth > 768 ? '80px 1fr 200px 180px 150px 120px' : 'none',
//                       gap: window.innerWidth > 768 ? '1rem' : '0',
//                       padding: window.innerWidth > 768 ? '1.5rem 2rem' : '1.5rem',
//                       borderBottom: index < filteredCertificates.length - 1 ? '1px solid rgba(59, 130, 246, 0.1)' : 'none',
//                       alignItems: 'center',
//                       transition: 'all 0.3s ease',
//                       cursor: 'pointer',
//                       ...getAnimationStyle(`cert-${cert.id}`, index)
//                     }}
//                     onMouseEnter={(e) => {
//                       if (window.innerWidth > 768) {
//                         e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)';
//                         e.currentTarget.style.transform = 'translateX(4px)';
//                       }
//                     }}
//                     onMouseLeave={(e) => {
//                       if (window.innerWidth > 768) {
//                         e.currentTarget.style.background = 'transparent';
//                         e.currentTarget.style.transform = 'translateX(0)';
//                       }
//                     }}
//                   >
//                     {window.innerWidth <= 768 ? (
//                       <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
//                         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//                           <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
//                             <span style={{ 
//                               fontSize: '1.5rem',
//                               background: 'rgba(30, 41, 59, 0.5)',
//                               padding: '0.5rem',
//                               borderRadius: '8px',
//                               display: 'flex',
//                               alignItems: 'center',
//                               justifyContent: 'center',
//                               minWidth: '40px',
//                               height: '40px'
//                             }}>
//                               {cert.icon}
//                             </span>
//                             <div>
//                               <h3 style={{ 
//                                 color: '#60a5fa', 
//                                 fontWeight: '600', 
//                                 margin: '0 0 0.25rem 0',
//                                 fontSize: 'clamp(1rem, 3vw, 1.1rem)',
//                                 lineHeight: '1.2'
//                               }}>
//                                 {cert.name}
//                               </h3>
//                               <p style={{ 
//                                 color: '#94a3b8', 
//                                 margin: 0, 
//                                 fontSize: 'clamp(0.8rem, 2.5vw, 0.9rem)'
//                               }}>
//                                 {cert.certifiedBy}
//                               </p>
//                             </div>
//                           </div>
//                           <span style={{
//                             background: 'rgba(59, 130, 246, 0.2)',
//                             color: '#93c5fd',
//                             padding: '0.25rem 0.75rem',
//                             borderRadius: '20px',
//                             fontSize: '0.75rem',
//                             fontWeight: '500',
//                             flexShrink: 0
//                           }}>
//                             #{index + 1}
//                           </span>
//                         </div>
                        
//                         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.9rem' }}>
//                           <div>
//                             <span style={{ color: '#94a3b8', display: 'block', marginBottom: '0.25rem' }}>Date:</span>
//                             <span style={{ color: '#e2e8f0', fontWeight: '500' }}>{cert.dateOfCompletion}</span>
//                           </div>
//                           <div>
//                             <span style={{ color: '#94a3b8', display: 'block', marginBottom: '0.25rem' }}>Domain:</span>
//                             <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
//                               <DomainIcon size={16} style={{ color: cert.color }} />
//                               <span style={{ color: '#e2e8f0', fontWeight: '500' }}>{cert.domain}</span>
//                             </div>
//                           </div>
//                         </div>

//                         <button
//                           onClick={() => handleDownload(cert)}
//                           style={{
//                             background: 'linear-gradient(135deg, #10b981, #059669)',
//                             color: '#ffffff',
//                             border: 'none',
//                             padding: '0.75rem 1.5rem',
//                             borderRadius: '8px',
//                             fontSize: '0.9rem',
//                             fontWeight: '500',
//                             cursor: 'pointer',
//                             display: 'flex',
//                             alignItems: 'center',
//                             justifyContent: 'center',
//                             gap: '0.5rem',
//                             transition: 'all 0.3s ease',
//                             width: '100%'
//                           }}
//                           onMouseEnter={(e) => {
//                             e.target.style.transform = 'translateY(-2px)';
//                             e.target.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.3)';
//                           }}
//                           onMouseLeave={(e) => {
//                             e.target.style.transform = 'translateY(0)';
//                             e.target.style.boxShadow = 'none';
//                           }}
//                         >
//                           <Download size={16} />
//                           Download Certificate
//                         </button>
//                       </div>
//                     ) : (
//                       <>
//                         <div style={{ 
//                           background: 'rgba(59, 130, 246, 0.2)',
//                           color: '#93c5fd',
//                           padding: '0.5rem',
//                           borderRadius: '8px',
//                           textAlign: 'center',
//                           fontWeight: '600',
//                           fontSize: '0.9rem'
//                         }}>
//                           {index + 1}
//                         </div>
                        
//                         <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', minWidth: '0' }}>
//                           <span style={{ 
//                             fontSize: '1.5rem',
//                             background: 'rgba(30, 41, 59, 0.5)',
//                             padding: '0.75rem',
//                             borderRadius: '8px',
//                             display: 'flex',
//                             alignItems: 'center',
//                             justifyContent: 'center',
//                             flexShrink: 0
//                           }}>
//                             {cert.icon}
//                           </span>
//                           <div style={{ minWidth: '0' }}>
//                             <h3 style={{ 
//                               color: '#60a5fa', 
//                               fontWeight: '600', 
//                               margin: '0 0 0.25rem 0',
//                               fontSize: '1.1rem',
//                               wordBreak: 'break-word'
//                             }}>
//                               {cert.name}
//                             </h3>
//                             {cert.verified && (
//                               <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
//                                 <div style={{
//                                   width: '8px',
//                                   height: '8px',
//                                   background: '#10b981',
//                                   borderRadius: '50%'
//                                 }} />
//                                 <span style={{ color: '#10b981', fontSize: '0.8rem', fontWeight: '500' }}>
//                                   Verified
//                                 </span>
//                               </div>
//                             )}
//                           </div>
//                         </div>
                        
//                         <div style={{ color: '#e2e8f0', fontWeight: '500', fontSize: '1rem' }}>
//                           {cert.certifiedBy}
//                         </div>
                        
//                         <div style={{ 
//                           color: '#cbd5e1',
//                           display: 'flex',
//                           alignItems: 'center',
//                           gap: '0.5rem'
//                         }}>
//                           <Calendar size={16} />
//                           {cert.dateOfCompletion}
//                         </div>
                        
//                         <div style={{ 
//                           display: 'flex',
//                           alignItems: 'center',
//                           gap: '0.75rem'
//                         }}>
//                           <DomainIcon size={18} style={{ color: cert.color }} />
//                           <span style={{ color: '#e2e8f0', fontWeight: '500' }}>
//                             {cert.domain}
//                           </span>
//                         </div>
                        
//                         <div style={{ textAlign: 'center' }}>
//                           <button
//                             onClick={() => handleDownload(cert)}
//                             style={{
//                               background: 'linear-gradient(135deg, #10b981, #059669)',
//                               color: '#ffffff',
//                               border: 'none',
//                               padding: '0.5rem 1rem',
//                               borderRadius: '8px',
//                               fontSize: '0.9rem',
//                               fontWeight: '500',
//                               cursor: 'pointer',
//                               display: 'flex',
//                               alignItems: 'center',
//                               justifyContent: 'center',
//                               gap: '0.5rem',
//                               transition: 'all 0.3s ease',
//                               minWidth: '100px'
//                             }}
//                             onMouseEnter={(e) => {
//                               e.target.style.transform = 'translateY(-2px)';
//                               e.target.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.3)';
//                             }}
//                             onMouseLeave={(e) => {
//                               e.target.style.transform = 'translateY(0)';
//                               e.target.style.boxShadow = 'none';
//                             }}
//                           >
//                             <Download size={16} />
//                             Download
//                           </button>
//                         </div>
//                       </>
//                     )}
//                   </div>
//                 );
//               })
//             )}
//           </div>
//         </div>

//         {filteredCertificates.length > 0 && (
//           <div 
//             data-animate-id="footer-note"
//             style={{
//               marginTop: '2rem',
//               padding: '1.5rem',
//               background: 'rgba(15, 23, 42, 0.4)',
//               borderRadius: '12px',
//               border: '1px solid rgba(59, 130, 246, 0.2)',
//               textAlign: 'center',
//               ...getAnimationStyle('footer-note')
//             }}
//           >
//             <p style={{
//               color: '#94a3b8',
//               margin: 0,
//               fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)',
//               lineHeight: '1.6'
//             }}>
//               All certificates are verified and can be downloaded in PDF format. 
//               Click on any download button to get the certificate file.
//             </p>
//           </div>
//         )}
//       </div>

//       <style jsx>{`
//         * {
//           box-sizing: border-box;
//         }
        
//         body {
//           margin: 0;
//           padding: 0;
//         }

//         html {
//           scroll-behavior: smooth;
//         }

//         select option {
//           background: #1e293b !important;
//           color: #ffffff !important;
//         }
        
//         @media (max-width: 768px) {
//           button:hover {
//             transform: none !important;
//             box-shadow: none !important;
//           }
//         }
        
//         @media (max-width: 480px) {
//           h1, h2, h3 {
//             word-break: break-word;
//           }
          
//           * {
//             word-wrap: break-word;
//             overflow-wrap: break-word;
//           }
//         }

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

// export default CertificatesPage;




import React, { useState, useEffect, useRef } from 'react';
import { Download, Award, Calendar, Building2, Code2, Database, Globe, Cpu, ExternalLink, Search, Filter } from 'lucide-react';

const CertificatesPage = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [visibleElements, setVisibleElements] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [filteredCertificates, setFilteredCertificates] = useState([]);
  const [submitStatus, setSubmitStatus] = useState('');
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

  const certificates = [
    {
      id: 1,
      name: "HTML and CSS",
      certifiedBy: "Certiport",
      dateOfCompletion: "15 Jan 2024",
      domain: "Web Development",
      icon: "🌐",
      color: "#e34f26",
      downloadUrl: "/certificates/html.pdf",
      verified: true
    },
    {
      id: 2,
      name: "Python Programming",
      certifiedBy: "Cisco Networking Academy",
      dateOfCompletion: "20 Feb 2024",
      domain: "Programming",
      icon: "🐍",
      color: "#306998",
      downloadUrl: "/certificates/Cisco python.pdf",
      verified: true
    },
    {
      id: 3,
      name: "JavaScript",
      certifiedBy: "Cisco Networking Academy",
      dateOfCompletion: "10 Mar 2024",
      domain: "Web Development",
      icon: "🔧",
      color: "#f7df1e",
      downloadUrl: "/certificates/JavaScript1.pdf",
      verified: true
    },
    {
      id: 4,
      name: "C Programming",
      certifiedBy: "Cisco Networking Academy",
      dateOfCompletion: "5 Dec 2023",
      domain: "Programming",
      icon: "💻",
      color: "#00bceb",
      downloadUrl: "/certificates/Cisco C.pdf",
      verified: true
    },
   
    {
      id: 5,
      name: "JavaScript",
      certifiedBy: "Cisco Networking Academy",
      dateOfCompletion: "25 Feb 2024",
      domain: "Programming",
      icon: "☕",
      color: "#b07219",
      downloadUrl: "/certificates/Javascript2.pdf",
      verified: true
    },
    {
      id: 6,
      name: "CCNA Programming",
      certifiedBy: "Cisco Networking Academy",
      dateOfCompletion: "30 Mar 2024",
      domain: "Networking",
      icon: "🌐",
      color: "#00bceb",
      downloadUrl: "/certificates/CCNA_Cisco.pdf",
      verified: true
    },
    {
      id:7,
      name: "Database Management System",
      certifiedBy: "NPTEL",
      dateOfCompletion: "18 Apr 2024",
      domain: "Database",
      icon: "🗄️",
      color: "#008080",
      downloadUrl: "/certificates/DBMS_NPTEL.pdf",
      verified: true
    },
    {
      id: 8,
      name: "JavaScript Basics",
      certifiedBy: "HackerRank",
      dateOfCompletion: "10 Feb 2024",
      domain: "Web Development",
      icon: "🔧",
      color: "#2ecc71",
      downloadUrl: "/certificates/JavaScript_HackerRank.pdf",
      verified: true
    },
    {
      id: 9,
      name: "Certified Pega System Administrator",
      certifiedBy: "Pega",
      dateOfCompletion: "28 Apr 2024",
      domain: "Business Process Management",
      icon: "⚙️",
      color: "#1e40af",
      downloadUrl: "/certificates/22A91A4466 ...pdf",
      verified: true
    }
  ];

  const domains = ['All', ...new Set(certificates.map(cert => cert.domain))];

  useEffect(() => {
    let filtered = certificates;
    
    if (searchTerm) {
      filtered = filtered.filter(cert => 
        cert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.certifiedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.domain.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedDomain !== 'All') {
      filtered = filtered.filter(cert => cert.domain === selectedDomain);
    }
    
    setFilteredCertificates(filtered);
  }, [searchTerm, selectedDomain]);

  const getAnimationStyle = (animateId, index = 0) => {
    const isVisible = visibleElements.has(animateId);
    return {
      transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
      opacity: isVisible ? 1 : 0,
      transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s`
    };
  };

  const handleDownload = async (cert) => {
    try {
      const response = await fetch(cert.downloadUrl);
      if (!response.ok) {
        throw new Error(`File not found: ${cert.downloadUrl}`);
      }

      const link = document.createElement('a');
      link.href = cert.downloadUrl;
      link.download = cert.name.replace(/\s+/g, '_') + '.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setSubmitStatus(`Downloaded ${cert.name} successfully`);
    } catch (error) {
      setSubmitStatus(`Error downloading ${cert.name}: File not found`);
    }

    setTimeout(() => setSubmitStatus(''), 3000);
  };

  const getDomainIcon = (domain) => {
    const iconMap = {
      'Web Development': Globe,
      'Programming': Code2,
      'Networking': Globe,
      'Database': Database,
      'Business Process Management': Cpu
    };
    return iconMap[domain] || Award;
  };

  return (
    <div id="certificates" style={{ 
      minHeight: '100vh', 
      color: '#ffffff',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      overflow: 'hidden',
      overflowY: 'auto'
    }}>
      {/* Header Section */}
      <div style={{
        backdropFilter: 'blur(15px)',
        padding: 'clamp(2rem, 5vw, 3rem) 1rem',
      }}>
        <div 
          style={{ 
            maxWidth: '1400px', 
            margin: '0 auto', 
            padding: '0 clamp(1rem, 3vw, 2rem)',
            ...getAnimationStyle('header')
          }}
          data-animate-id="header"
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'clamp(0.5rem, 2vw, 1rem)' }}>
            <Award size={48} style={{ color: '#60a5fa', marginRight: '1rem' }} />
            <h1 style={{
              fontSize: 'clamp(1.75rem, 8vw, 4rem)',
              fontWeight: '700',
              background: 'linear-gradient(135deg, #60a5fa, #3b82f6, #1d4ed8)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: '1.1',
              margin: 0
            }}>
              My Certifications
            </h1>
          </div>
          <p style={{
            fontSize: 'clamp(1rem, 3vw, 1.25rem)',
            color: '#a1a1aa',
            textAlign: 'center',
            maxWidth: '700px',
            margin: '0 auto',
            lineHeight: '1.6',
            padding: '0 1rem'
          }}>
            Professional certifications and achievements that showcase my expertise and commitment to continuous learning
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ 
        maxWidth: '1400px', 
        margin: '0 auto', 
        padding: 'clamp(2rem, 5vw, 4rem) clamp(1rem, 3vw, 2rem)'
      }}>
        {/* Search and Filter Controls */}
        <div 
          data-animate-id="controls"
          style={{
            display: 'flex',
            flexDirection: window.innerWidth > 768 ? 'row' : 'column',
            gap: '1rem',
            marginBottom: '2rem',
            ...getAnimationStyle('controls')
          }}
        >
          <div style={{ 
            position: 'relative', 
            flex: window.innerWidth > 768 ? '1' : 'none',
            maxWidth: window.innerWidth > 768 ? '400px' : '100%'
          }}>
            <Search size={20} style={{
              position: 'absolute',
              left: '1rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#94a3b8',
              pointerEvents: 'none'
            }} />
            <input
              type="text"
              placeholder="Search certificates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem 1rem 0.75rem 3rem',
                background: 'rgba(30, 41, 59, 0.8)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                borderRadius: '12px',
                color: '#ffffff',
                fontSize: '1rem',
                outline: 'none',
                transition: 'all 0.3s ease'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#60a5fa';
                e.target.style.boxShadow = '0 0 0 2px rgba(96, 165, 250, 0.2)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(59, 130, 246, 0.3)';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          <div style={{ position: 'relative', minWidth: '200px' }}>
            <Filter size={20} style={{
              position: 'absolute',
              left: '1rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#94a3b8',
              pointerEvents: 'none'
            }} />
            <select
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem 1rem 0.75rem 3rem',
                background: 'rgba(30, 41, 59, 0.8)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                borderRadius: '12px',
                color: '#ffffff',
                fontSize: '1rem',
                outline: 'none',
                cursor: 'pointer',
                appearance: 'none'
              }}
            >
              {domains.map(domain => (
                <option key={domain} value={domain} style={{ background: '#1e293b', color: '#ffffff' }}>
                  {domain}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Download Status Message */}
        {submitStatus && (
          <div style={{
            textAlign: 'center',
            padding: '0.75rem',
            marginBottom: '1.5rem',
            borderRadius: '8px',
            background: submitStatus.includes('successfully') ? 'rgba(16, 185, 129, 0.2)' : 'rgba(244, 67, 54, 0.2)',
            border: submitStatus.includes('successfully') ? '1px solid #10b981' : '1px solid #f44336',
            color: submitStatus.includes('successfully') ? '#10b981' : '#f44336',
            fontSize: '0.9rem',
            fontWeight: '500'
          }}>
            {submitStatus}
          </div>
        )}

        {/* Statistics Cards */}
        <div 
          data-animate-id="stats"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginBottom: '3rem',
            ...getAnimationStyle('stats')
          }}
        >
          <div style={{
            background: 'rgba(15, 23, 42, 0.6)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            borderRadius: '12px',
            padding: '1.5rem',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '2rem', fontWeight: '700', color: '#60a5fa', margin: '0 0 0.5rem 0' }}>
              {certificates.length}
            </h3>
            <p style={{ color: '#94a3b8', margin: 0 }}>Total Certificates</p>
          </div>
          <div style={{
            background: 'rgba(15, 23, 42, 0.6)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            borderRadius: '12px',
            padding: '1.5rem',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '2rem', fontWeight: '700', color: '#10b981', margin: '0 0 0.5rem 0' }}>
              {domains.length - 1}
            </h3>
            <p style={{ color: '#94a3b8', margin: 0 }}>Domains</p>
          </div>
          <div style={{
            background: 'rgba(15, 23, 42, 0.6)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            borderRadius: '12px',
            padding: '1.5rem',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '2rem', fontWeight: '700', color: '#f59e0b', margin: '0 0 0.5rem 0' }}>
              {filteredCertificates.length}
            </h3>
            <p style={{ color: '#94a3b8', margin: 0 }}>Showing</p>
          </div>
        </div>

        {/* Certificates Table */}
        <div 
          data-animate-id="table-container"
          style={{
            background: 'rgba(15, 23, 42, 0.6)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            borderRadius: '16px',
            overflow: 'hidden',
            position: 'relative',
            ...getAnimationStyle('table-container')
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

          <div style={{
            display: window.innerWidth > 768 ? 'grid' : 'none',
            gridTemplateColumns: '80px 1fr 200px 180px 150px 120px',
            gap: '1rem',
            padding: '1.5rem 2rem',
            background: 'rgba(30, 41, 59, 0.5)',
            borderBottom: '1px solid rgba(59, 130, 246, 0.2)',
            alignItems: 'center'
          }}>
            <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem' }}>S.No</div>
            <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem' }}>Certificate Name</div>
            <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem' }}>Certified By</div>
            <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem' }}>Date of Completion</div>
            <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem' }}>Domain</div>
            <div style={{ color: '#94a3b8', fontWeight: '600', fontSize: '0.9rem', textAlign: 'center' }}>Download</div>
          </div>

          <div>
            {filteredCertificates.length === 0 ? (
              <div style={{
                padding: '3rem 2rem',
                textAlign: 'center',
                color: '#94a3b8'
              }}>
                <Award size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
                <p style={{ fontSize: '1.1rem', margin: 0 }}>
                  No certificates found matching your criteria
                </p>
              </div>
            ) : (
              filteredCertificates.map((cert, index) => {
                const DomainIcon = getDomainIcon(cert.domain);
                
                return (
                  <div
                    key={cert.id}
                    data-animate-id={`cert-${cert.id}`}
                    style={{
                      display: window.innerWidth > 768 ? 'grid' : 'block',
                      gridTemplateColumns: window.innerWidth > 768 ? '80px 1fr 200px 180px 150px 120px' : 'none',
                      gap: window.innerWidth > 768 ? '1rem' : '0.7rem',
                      padding: window.innerWidth > 768 ? '1.5rem 2rem' : '1.75rem',
                      borderBottom: index < filteredCertificates.length - 1 ? '1px solid rgba(59, 130, 246, 0.1)' : 'none',
                      alignItems: 'center',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      ...getAnimationStyle(`cert-${cert.id}`, index)
                    }}
                    onMouseEnter={(e) => {
                      if (window.innerWidth > 768) {
                        e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)';
                        e.currentTarget.style.transform = 'translateX(4px)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (window.innerWidth > 768) {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.transform = 'translateX(0)';
                      }
                    }}
                  >
                    {window.innerWidth <= 768 ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <span style={{ 
                              fontSize: '1.5rem',
                              background: 'rgba(30, 41, 59, 0.5)',
                              padding: '0.5rem',
                              borderRadius: '8px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              minWidth: '40px',
                              height: '40px'
                            }}>
                              {cert.icon}
                            </span>
                            <div>
                              <h3 style={{ 
                                color: '#60a5fa', 
                                fontWeight: '600', 
                                margin: '0 0 0.25rem 0',
                                fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
                                lineHeight: '1.2',
                                wordBreak: 'break-word',
                                maxWidth: '100%'
                              }}>
                                {cert.name}
                              </h3>
                              <p style={{ 
                                color: '#94a3b8', 
                                margin: 0, 
                                fontSize: 'clamp(0.7rem, 2vw, 0.75rem)',
                                wordBreak: 'break-word',
                                maxWidth: '100%'
                              }}>
                                {cert.certifiedBy}
                              </p>
                            </div>
                          </div>
                          <span style={{
                            background: 'rgba(59, 130, 246, 0.2)',
                            color: '#93c5fd',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '20px',
                            fontSize: '0.75rem',
                            fontWeight: '500',
                            flexShrink: 0
                          }}>
                            #{index + 1}
                          </span>
                        </div>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.7rem', fontSize: '0.9rem' }}>
                          <div>
                            <span style={{ color: '#94a3b8', display: 'block', marginBottom: '0.25rem', wordBreak: 'break-word', maxWidth: '100%' }}>Date:</span>
                            <span style={{ color: '#e2e8f0', fontWeight: '500', wordBreak: 'break-word', maxWidth: '100%' }}>{cert.dateOfCompletion}</span>
                          </div>
                          <div>
                            <span style={{ color: '#94a3b8', display: 'block', marginBottom: '0.25rem', wordBreak: 'break-word', maxWidth: '100%' }}>Domain:</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              <DomainIcon size={16} style={{ color: cert.color }} />
                              <span style={{ color: '#e2e8f0', fontWeight: '500', wordBreak: 'break-word', maxWidth: '100%' }}>{cert.domain}</span>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => handleDownload(cert)}
                          style={{
                            background: 'linear-gradient(135deg, #10b981, #059669)',
                            color: '#ffffff',
                            border: 'none',
                            padding: '0.75rem 1.5rem',
                            borderRadius: '8px',
                            fontSize: '0.9rem',
                            fontWeight: '500',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            transition: 'all 0.3s ease',
                            width: '100%'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-2px)';
                            e.target.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.3)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = 'none';
                          }}
                        >
                          <Download size={16} />
                          Download Certificate
                        </button>
                      </div>
                    ) : (
                      <>
                        <div style={{ 
                          background: 'rgba(59, 130, 246, 0.2)',
                          color: '#93c5fd',
                          padding: '0.5rem',
                          borderRadius: '8px',
                          textAlign: 'center',
                          fontWeight: '600',
                          fontSize: '0.9rem'
                        }}>
                          {index + 1}
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', minWidth: '0' }}>
                          <span style={{ 
                            fontSize: '1.5rem',
                            background: 'rgba(30, 41, 59, 0.5)',
                            padding: '0.75rem',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                          }}>
                            {cert.icon}
                          </span>
                          <div style={{ minWidth: '0' }}>
                            <h3 style={{ 
                              color: '#60a5fa', 
                              fontWeight: '600', 
                              margin: '0 0 0.25rem 0',
                              fontSize: '1rem',
                              wordBreak: 'break-word',
                              maxWidth: '100%'
                            }}>
                              {cert.name}
                            </h3>
                            {cert.verified && (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <div style={{
                                  width: '8px',
                                  height: '8px',
                                  background: '#10b981',
                                  borderRadius: '50%'
                                }} />
                                <span style={{ color: '#10b981', fontSize: '0.8rem', fontWeight: '500' }}>
                                  Verified
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div style={{ color: '#e2e8f0', fontWeight: '500', fontSize: '1rem', wordBreak: 'break-word', maxWidth: '100%' }}>
                          {cert.certifiedBy}
                        </div>
                        
                        <div style={{ 
                          color: '#cbd5e1',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          wordBreak: 'break-word',
                          maxWidth: '100%'
                        }}>
                          <Calendar size={16} />
                          {cert.dateOfCompletion}
                        </div>
                        
                        <div style={{ 
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem'
                        }}>
                          <DomainIcon size={18} style={{ color: cert.color }} />
                          <span style={{ color: '#e2e8f0', fontWeight: '500', wordBreak: 'break-word', maxWidth: '100%' }}>
                            {cert.domain}
                          </span>
                        </div>
                        
                        <div style={{ textAlign: 'center' }}>
                          <button
                            onClick={() => handleDownload(cert)}
                            style={{
                              background: 'linear-gradient(135deg, #10b981, #059669)',
                              color: '#ffffff',
                              border: 'none',
                              padding: '0.5rem 1rem',
                              borderRadius: '8px',
                              fontSize: '0.9rem',
                              fontWeight: '500',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '0.5rem',
                              transition: 'all 0.3s ease',
                              minWidth: '100px'
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.transform = 'translateY(-2px)';
                              e.target.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.3)';
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.transform = 'translateY(0)';
                              e.target.style.boxShadow = 'none';
                            }}
                          >
                            <Download size={16} />
                            Download
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {filteredCertificates.length > 0 && (
          <div 
            data-animate-id="footer-note"
            style={{
              marginTop: '2rem',
              padding: '1.5rem',
              background: 'rgba(15, 23, 42, 0.4)',
              borderRadius: '12px',
              border: '1px solid rgba(59, 130, 246, 0.2)',
              textAlign: 'center',
              ...getAnimationStyle('footer-note')
            }}
          >
            <p style={{
              color: '#94a3b8',
              margin: 0,
              fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)',
              lineHeight: '1.6',
              wordBreak: 'break-word',
              maxWidth: '100%'
            }}>
              All certificates are verified and can be downloaded in PDF format. 
              Click on any download button to get the certificate file.
            </p>
          </div>
        )}
      </div>

      <style jsx>{`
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

        select option {
          background: #1e293b !important;
          color: #ffffff !important;
        }
        
        @media (max-width: 768px) {
          button:hover {
            transform: none !important;
            box-shadow: none !important;
          }
        }
        
        @media (max-width: 480px) {
          h1, h2, h3 {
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

        @media (max-width: 375px) {
          .certificates-table > div {
            padding: '1.5rem' !important;
          }
          
          h3 {
            font-size: clamp(0.8rem, 2vw, 0.9rem) !important;
          }
          
          p {
            font-size: clamp(0.7rem, 2vw, 0.75rem) !important;
          }
          
          button {
            padding: '0.6rem 1.2rem' !important;
            font-size: '0.85rem' !important;
          }
        }

        @media (max-width: 320px) {
          h3 {
            font-size: clamp(0.75rem, 2vw, 0.85rem) !important;
          }
          
          p {
            font-size: clamp(0.65rem, 2vw, 0.7rem) !important;
          }
          
          button {
            padding: '0.5rem 1rem' !important;
            font-size: '0.8rem' !important;
          }
        }
      `}</style>
    </div>
  );
};

export default CertificatesPage;
