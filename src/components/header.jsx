
// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-scroll';

// const PortfolioHeader = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//   };

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//   };

//   const navItems = [
//     { name: 'Home', to: 'home' },
//     { name: 'About', to: 'about' },
//     { name: 'Projects', to: 'projects' },
//     { name: 'Skills', to: 'skills' },
//     { name: 'Certificates', to: 'certificates' },
//     { name: 'Contact', to: 'contact' },
//   ];

//   return (
//     <header className="header">
//       <nav className="nav-container">
//         <Link
//           to="home"
//           smooth={true}
//           offset={-80}
//           duration={500}
//           className="logo"
//           onClick={closeMenu}
//         >
//           Divya
//         </Link>
        
//         <ul className="nav-menu">
//           {navItems.map((item, index) => (
//             <li key={index} className="nav-item">
//               <Link
//                 to={item.to}
//                 spy={true}
//                 smooth={true}
//                 offset={-80}
//                 duration={500}
//                 className="nav-link"
//                 activeClass="nav-link-active"
//                 onClick={closeMenu}
//               >
//                 {item.name}
//               </Link>
//             </li>
//           ))}
//           <li className="nav-item">
//             <a
//               href="./22A91A4466.pdf"
//               download="Divya_Resume.pdf"
//               className="cta-button"
//               onClick={closeMenu}
//             >
//               Resume
//             </a>
//           </li>
//         </ul>

//         <button className="mobile-toggle" onClick={toggleMenu}>
//           <span className={`bar ${isMenuOpen ? 'active' : ''}`}></span>
//           <span className={`bar ${isMenuOpen ? 'active' : ''}`}></span>
//           <span className={`bar ${isMenuOpen ? 'active' : ''}`}></span>
//         </button>
//       </nav>

//       <style jsx>{`
//         .header {
//           background: ${isScrolled ? 'rgba(15, 23, 42, 0.95)' : 'rgba(30, 41, 59, 0.8)'};
//           backdrop-filter: blur(20px);
//           border-bottom: 1px solid ${isScrolled ? 'rgba(100, 116, 139, 0.3)' : 'rgba(148, 163, 184, 0.2)'};
//           position: fixed;
//           top: 0;
//           left: 0;
//           right: 0;
//           z-index: 1000;
//           transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//           box-shadow: ${isScrolled ? '0 8px 32px rgba(0, 0, 0, 0.4)' : '0 4px 20px rgba(0, 0, 0, 0.2)'};
//         }

//         .nav-container {
//           max-width: 1400px;
//           margin: 0 auto;
//           padding: 0 2rem;
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           height: 80px;
//           position: relative;
//         }

//         .logo {
//           font-size: 2rem;
//           font-weight: 800;
//           color: #e2e8f0;
//           text-decoration: none;
//           letter-spacing: -1px;
//           transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//           cursor: pointer;
//           background: linear-gradient(135deg, #3b82f6, #06b6d4, #8b5cf6);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           background-clip: text;
//           position: relative;
//           animation: logoGlow 3s ease-in-out infinite alternate;
//         }

//         @keyframes logoGlow {
//           0% { filter: drop-shadow(0 0 5px rgba(59, 130, 246, 0.3)); }
//           100% { filter: drop-shadow(0 0 15px rgba(59, 130, 246, 0.6)); }
//         }

//         .logo::after {
//           content: '';
//           position: absolute;
//           bottom: -5px;
//           left: 0;
//           width: 0;
//           height: 2px;
//           background: linear-gradient(135deg, #3b82f6, #06b6d4);
//           transition: width 0.4s ease;
//         }

//         .logo:hover::after {
//           width: 100%;
//         }

//         .logo:hover {
//           transform: scale(1.05) rotateY(5deg);
//         }

//         .nav-menu {
//           display: flex;
//           list-style: none;
//           gap: 0.5rem;
//           align-items: center;
//           margin: 0;
//           padding: 0;
//         }

//         .nav-item {
//           position: relative;
//         }

//         .nav-link {
//           color: rgba(226, 232, 240, 0.9);
//           text-decoration: none;
//           font-weight: 500;
//           font-size: 0.95rem;
//           padding: 0.75rem 1.25rem;
//           border-radius: 30px;
//           transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//           position: relative;
//           overflow: hidden;
//           cursor: pointer;
//           display: block;
//           backdrop-filter: blur(10px);
//         }

//         .nav-link-active {
//           color: #3b82f6;
//         }

//         .nav-link::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2));
//           transition: left 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//           z-index: -1;
//         }

//         .nav-link::after {
//           content: '';
//           position: absolute;
//           bottom: 0;
//           left: 50%;
//           width: 0;
//           height: 2px;
//           background: linear-gradient(135deg, #3b82f6, #8b5cf6);
//           transition: all 0.4s ease;
//           transform: translateX(-50%);
//         }

//         .nav-link:hover::before {
//           left: 0;
//         }

//         .nav-link:hover::after {
//           width: 80%;
//         }

//         .nav-link:hover {
//           color: #f8fafc;
//           transform: translateY(-3px);
//           box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
//         }

//         .cta-button {
//           background: linear-gradient(135deg, #3b82f6, #1d4ed8);
//           color: white;
//           padding: 0.75rem 2rem;
//           border-radius: 50px;
//           text-decoration: none;
//           font-weight: 600;
//           transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//           box-shadow: 0 6px 20px rgba(59, 130, 246, 0.4);
//           cursor: pointer;
//           border: none;
//           display: inline-block;
//           position: relative;
//           overflow: hidden;
//           font-size: 0.95rem;
//         }

//         .cta-button::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(135deg, #1d4ed8, #2563eb);
//           transition: left 0.4s ease;
//           z-index: -1;
//         }

//         .cta-button:hover::before {
//           left: 0;
//         }

//         .cta-button:hover {
//           transform: translateY(-4px) scale(1.05);
//           box-shadow: 0 12px 35px rgba(59, 130, 246, 0.6);
//         }

//         .mobile-toggle {
//           display: none;
//           flex-direction: column;
//           cursor: pointer;
//           padding: 0.5rem;
//           background: none;
//           border: none;
//           position: relative;
//           z-index: 1001;
//         }

//         .bar {
//           width: 28px;
//           height: 3px;
//           background: #e2e8f0;
//           margin: 4px 0;
//           transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//           border-radius: 3px;
//         }

//         .bar.active:nth-child(1) {
//           transform: translateY(11px) rotate(45deg);
//         }

//         .bar.active:nth-child(2) {
//           opacity: 0;
//           transform: translateX(20px);
//         }

//         .bar.active:nth-child(3) {
//           transform: translateY(-11px) rotate(-45deg);
//         }

//         @media screen and (max-width: 768px) {
//           .mobile-toggle {
//             display: flex;
//           }

//           .nav-menu {
//             position: fixed;
//             left: ${isMenuOpen ? '0' : '-100%'};
//             top: 80px;
//             flex-direction: column;
//             background: rgba(15, 23, 42, 0.98);
//             backdrop-filter: blur(20px);
//             width: 100%;
//             text-align: center;
//             transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//             padding: 3rem 0;
//             gap: 1rem;
//             height: calc(100vh - 80px);
//             overflow-y: auto;
//             border-right: 1px solid rgba(100, 116, 139, 0.3);
//           }

//           .nav-link, .cta-button {
//             padding: 1.25rem 2rem;
//             display: block;
//             width: 90%;
//             margin: 0 auto;
//             border-radius: 15px;
//           }
//         }

//         @media screen and (max-width: 480px) {
//           .nav-container {
//             padding: 0 1rem;
//           }

//           .logo {
//             font-size: 1.6rem;
//           }
//         }
//       `}</style>
//     </header>
//   );
// };

// export default PortfolioHeader;





import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';

const PortfolioHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleResumeDownload = (e) => {
    e.preventDefault();
    const link = document.createElement('a');
    link.href = '/22A91A4466.pdf';
    link.download = 'Divya_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    closeMenu();
  };

  const navItems = [
    { name: 'Home', to: 'home' },
    { name: 'About', to: 'about' },
    { name: 'Projects', to: 'projects' },
    { name: 'Interships', to: 'Interships' },
    { name: 'Certificates', to: 'certificates' },
    { name: 'Contact', to: 'contact' },
  ];

  return (
    <header className="header">
      <nav className="nav-container">
        <Link
          to="home"
          smooth={true}
          offset={-80}
          duration={500}
          className="logo"
          onClick={closeMenu}
        >
          Divya
        </Link>
        
        <ul className="nav-menu">
          {navItems.map((item, index) => (
            <li key={index} className="nav-item">
              <Link
                to={item.to}
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                className="nav-link"
                activeClass="nav-link-active"
                onClick={closeMenu}
              >
                {item.name}
              </Link>
            </li>
          ))}
          <li className="nav-item">
            <a
              href="/resume.pdf"
              className="cta-button"
              onClick={handleResumeDownload}
            >
              Resume
            </a>
          </li>
        </ul>

        <button className="mobile-toggle" onClick={toggleMenu}>
          <span className={`bar ${isMenuOpen ? 'active' : ''}`}></span>
          <span className={`bar ${isMenuOpen ? 'active' : ''}`}></span>
          <span className={`bar ${isMenuOpen ? 'active' : ''}`}></span>
        </button>
      </nav>

      <style jsx>{`
        .header {
          background: ${isScrolled ? 'rgba(15, 23, 42, 0.95)' : 'rgba(30, 41, 59, 0.8)'};
          backdrop-filter: blur(20px);
          border-bottom: 1px solid ${isScrolled ? 'rgba(100, 116, 139, 0.3)' : 'rgba(148, 163, 184, 0.2)'};
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: ${isScrolled ? '0 8px 32px rgba(0, 0, 0, 0.4)' : '0 4px 20px rgba(0, 0, 0, 0.2)'};
        }

        .nav-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 80px;
          position: relative;
        }

        .logo {
          font-size: 2rem;
          font-weight: 800;
          color: #e2e8f0;
          text-decoration: none;
          letter-spacing: -1px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          background: linear-gradient(135deg, #3b82f6, #06b6d4, #8b5cf6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          position: relative;
          animation: logoGlow 3s ease-in-out infinite alternate;
        }

        @keyframes logoGlow {
          0% { filter: drop-shadow(0 0 5px rgba(59, 130, 246, 0.3)); }
          100% { filter: drop-shadow(0 0 15px rgba(59, 130, 246, 0.6)); }
        }

        .logo::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(135deg, #3b82f6, #06b6d4);
          transition: width 0.4s ease;
        }

        .logo:hover::after {
          width: 100%;
        }

        .logo:hover {
          transform: scale(1.05) rotateY(5deg);
        }

        .nav-menu {
          display: flex;
          list-style: none;
          gap: 0.5rem;
          align-items: center;
          margin: 0;
          padding: 0;
        }

        .nav-item {
          position: relative;
        }

        .nav-link {
          color: rgba(226, 232, 240, 0.9);
          text-decoration: none;
          font-weight: 500;
          font-size: 0.95rem;
          padding: 0.75rem 1.25rem;
          border-radius: 30px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          cursor: pointer;
          display: block;
          box-sizing: border-box;
        }

        .nav-link-active {
          color: #3b82f6;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0;
          height: 2px;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          transition: all 0.4s ease;
          transform: translateX(-50%);
        }

        .nav-link:hover::after,
        .nav-link-active::after {
          width: 80%;
        }

        .nav-link:hover {
          color: #f8fafc;
        }

        .cta-button {
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
          color: white;
          padding: 0.75rem 2rem;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 6px 20px rgba(59, 130, 246, 0.4);
          cursor: pointer;
          border: none;
          display: inline-block;
          position: relative;
          overflow: hidden;
          font-size: 0.95rem;
          box-sizing: border-box;
        }

        .cta-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #1d4ed8, #2563eb);
          transition: left 0.4s ease;
          z-index: -1;
        }

        .cta-button:hover::before {
          left: 0;
        }

        .cta-button:hover {
          transform: translateY(-4px) scale(1.05);
          box-shadow: 0 12px 35px rgba(59, 130, 246, 0.6);
        }

        .mobile-toggle {
          display: none;
          flex-direction: column;
          cursor: pointer;
          padding: 0.5rem;
          background: none;
          border: none;
          position: relative;
          z-index: 1001;
        }

        .bar {
          width: 28px;
          height: 3px;
          background: #e2e8f0;
          margin: 4px 0;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border-radius: 3px;
        }

        .bar.active:nth-child(1) {
          transform: translateY(11px) rotate(45deg);
        }

        .bar.active:nth-child(2) {
          opacity: 0;
          transform: translateX(20px);
        }

        .bar.active:nth-child(3) {
          transform: translateY(-11px) rotate(-45deg);
        }

        @media screen and (max-width: 768px) {
          .mobile-toggle {
            display: flex;
          }

          .nav-menu {
            position: fixed;
            left: ${isMenuOpen ? '0' : '-100%'};
            top: 80px;
            flex-direction: column;
            background: rgba(15, 23, 42, 0.98);
            backdrop-filter: blur(20px);
            width: 100%;
            text-align: center;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            padding: 2rem 0;
            gap: 1.5rem;
            height: calc(100vh - 80px);
            overflow-y: auto;
            border-right: 1px solid rgba(100, 116, 139, 0.3);
            align-items: center;
            justify-content: flex-start;
          }

          .nav-link, .cta-button {
            padding: 0.8rem 1rem;
            display: block;
            width: 100%;
            max-width: 300px;
            margin: 0 auto;
            border-radius: 15px;
            font-size: clamp(1rem, 2.8vw, 1.2rem);
            box-sizing: border-box;
            text-align: center;
          }

          .nav-link::after {
            bottom: -2px;
          }

          .nav-link:hover::after,
          .nav-link-active::after {
            width: 80%;
          }
        }

        @media screen and (max-width: 375px) {
          .nav-container {
            padding: 0 1rem;
            height: 70px;
          }

          .logo {
            font-size: clamp(1.5rem, 3.5vw, 1.7rem);
          }

          .mobile-toggle {
            padding: 0.4rem;
          }

          .bar {
            width: 24px;
            height: 2.5px;
            margin: 3px 0;
          }

          .nav-menu {
            gap: 1.2rem;
            padding: 2rem 0;
            top: 70px;
            height: calc(100vh - 70px);
            justify-content: flex-start;
            padding-top: 3rem;
          }

          .nav-link, .cta-button {
            padding: 0.7rem 0.9rem;
            width: 100%;
            max-width: 300px;
            font-size: clamp(0.9rem, 2.5vw, 1rem);
            box-sizing: border-box;
            text-align: center;
          }
        }

        @media screen and (max-width: 320px) {
          .nav-container {
            padding: 0 0.8rem;
            height: 65px;
          }

          .logo {
            font-size: clamp(1.4rem, 3.2vw, 1.6rem);
          }

          .mobile-toggle {
            padding: 0.3rem;
          }

          .bar {
            width: 22px;
            height: 2px;
            margin: 2.5px 0;
          }

          .nav-menu {
            gap: 1rem;
            padding: 2rem 0;
            top: 65px;
            height: calc(100vh - 65px);
            justify-content: flex-start;
            padding-top: 2.5rem;
          }

          .nav-link, .cta-button {
            padding: 0.6rem 0.8rem;
            width: 100%;
            max-width: 260px;
            font-size: clamp(0.85rem, 2.3vw, 0.95rem);
            box-sizing: border-box;
            text-align: center;
          }
        }
      `}</style>
    </header>
  );
};

export default PortfolioHeader;