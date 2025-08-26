import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import Image from './images.jpeg';

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [typewriterText, setTypewriterText] = useState('');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const heroRef = useRef(null);

  const typewriterWords = ['Developer', 'Designer', 'Creator', 'Problem Solver'];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    setTimeout(() => setIsVisible(true), 100);

    return () => {
      if (heroRef.current) observer.unobserve(heroRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const timeout = setTimeout(() => {
      const currentWord = typewriterWords[currentWordIndex];
      
      if (!isDeleting) {
        setTypewriterText(currentWord.substring(0, typewriterText.length + 1));
        
        if (typewriterText === currentWord) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setTypewriterText(currentWord.substring(0, typewriterText.length - 1));
        
        if (typewriterText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % typewriterWords.length);
        }
      }
    }, isDeleting ? 80 : 120);

    return () => clearTimeout(timeout);
  }, [typewriterText, isDeleting, currentWordIndex, isVisible]);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="floating-elements">
        <div className="floating-element"></div>
        <div className="floating-element"></div>
        <div className="floating-element"></div>
      </div>
      
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-greeting">Hello, I'm</div>
          <h1>
            Divya<br />
            <span className="hero-title-animated">
              {typewriterText}
            </span>
          </h1>
          <div className="hero-roles">
            Full Stack Developer || Mobile Application Developer || Competitive Coder
          </div>
          <div className="hero-pega">
            Certified Pega Developer
          </div>
          <div className="hero-socials">
            <a
              href="https://github.com/divyasrisaipravallika"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              title="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/divya-sri-vetsa-a1515a258/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              title="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:divyasrivetsa@gmail.com"
              className="hero-social-link"
              title="Email"
            >
              <FaEnvelope />
            </a>
          </div>
          <div className="hero-buttons">
            <Link
              to="projects"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              className="hero-button primary"
            >
              View My Work
            </Link>
            <Link
              to="contact"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              className="hero-button secondary"
            >
              Let's Connect
            </Link>
          </div>
        </div>
        
        <div className="hero-image">
          <div className="image-container">
            <img 
              src={Image}
              alt="Profile" 
              className="hero-image-element"
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          margin-top: 80px;
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          padding: 2rem;
          position: relative;
          overflow: hidden;
        }

        .hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.08) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.08) 0%, transparent 50%),
            radial-gradient(circle at 40% 60%, rgba(6, 182, 212, 0.08) 0%, transparent 50%);
          z-index: -1;
          animation: backgroundFloat 8s ease-in-out infinite;
        }

        @keyframes backgroundFloat {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(20px, -20px) rotate(1deg); }
          66% { transform: translate(-15px, 15px) rotate(-1deg); }
        }

        .hero-container {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: center;
          width: 100%;
        }

        .hero-content {
          opacity: ${isVisible ? 1 : 0};
          transform: ${isVisible ? 'translateX(0)' : 'translateX(-50px)'};
          transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .hero-image {
          opacity: ${isVisible ? 1 : 0};
          transform: ${isVisible ? 'translateX(0)' : 'translateX(50px)'};
          transition: all 1s cubic-bezier(0.4, 0, 0.2, 1) 0.2s;
          position: relative;
        }

        .hero-greeting {
          font-size: clamp(0.9rem, 2vw, 1rem);
          color: #94a3b8;
          margin-bottom: 0.5rem;
          animation: ${isVisible ? 'slideInLeft 1s ease-out 0.2s both' : 'none'};
        }

        .hero h1 {
          font-size: clamp(2rem, 5vw, 2.8rem);
          margin-bottom: 1rem;
          font-weight: 800;
          line-height: 1.1;
          color: #f8fafc;
          animation: ${isVisible ? 'slideInLeft 1s ease-out 0.4s both' : 'none'};
        }

        .hero-title-animated {
          color: #3b82f6;
          position: relative;
          display: inline-block;
          font-size: clamp(1.8rem, 4vw, 2.2rem);
        }

        .hero-title-animated::after {
          content: '|';
          color: #06b6d4;
          animation: blink 1s infinite;
          margin-left: 2px;
          font-size: clamp(1.8rem, 4vw, 2.2rem);
        }

        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }

        .hero-roles {
          font-size: clamp(0.9rem, 2vw, 1.1rem);
          color: #94a3b8;
          line-height: 1.6;
          margin-bottom: 1rem;
          animation: ${isVisible ? 'slideInLeft 1s ease-out 0.6s both' : 'none'};
        }

        .hero-pega {
          font-size: clamp(0.9rem, 2vw, 1.1rem);
          color: #94a3b8;
          line-height: 1.6;
          margin-bottom: 1rem;
          animation: ${isVisible ? 'slideInLeft 1s ease-out 0.7s both' : 'none'};
        }

        .hero-socials {
          display: flex;
          gap: 0.8rem;
          margin-bottom: 1.5rem;
          animation: ${isVisible ? 'slideInLeft 1s ease-out 0.8s both' : 'none'};
          justify-content: flex-start;
        }

        .hero-social-link {
          color: #e2e8f0;
          font-size: clamp(1.1rem, 2.5vw, 1.3rem);
          text-decoration: none;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(59, 130, 246, 0.1);
          border: 1px solid rgba(59, 130, 246, 0.4);
          backdrop-filter: blur(8px);
        }

        .hero-social-link:hover {
          transform: translateY(-3px) scale(1.1);
          background: rgba(59, 130, 246, 0.2);
          border-color: #3b82f6;
          box-shadow: 0 6px 15px rgba(59, 130, 246, 0.3);
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          animation: ${isVisible ? 'slideInLeft 1s ease-out 0.9s both' : 'none'};
        }

        .hero-button {
          padding: 0.8rem 2rem;
          border-radius: 40px;
          text-decoration: none;
          font-weight: 600;
          font-size: clamp(0.9rem, 2vw, 1rem);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          border: none;
          position: relative;
          overflow: hidden;
        }

        .hero-button.primary {
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
          color: white;
          box-shadow: 0 6px 20px rgba(59, 130, 246, 0.3);
        }

        .hero-button.secondary {
          background: transparent;
          color: #e2e8f0;
          border: 1px solid rgba(59, 130, 246, 0.4);
          backdrop-filter: blur(8px);
        }

        .hero-button:hover {
          transform: translateY(-3px) scale(1.05);
        }

        .hero-button.primary:hover {
          box-shadow: 0 10px 25px rgba(59, 130, 246, 0.5);
        }

        .hero-button.secondary:hover {
          background: rgba(59, 130, 246, 0.1);
          border-color: #3b82f6;
        }

        .image-container {
          position: relative;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
          animation: float 6s ease-in-out infinite;
          max-width: 100%;
        }

        .image-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(139, 92, 246, 0.15));
          z-index: 1;
          transition: opacity 0.3s ease;
        }

        .image-container:hover::before {
          opacity: 0;
        }

        .hero-image-element {
          width: 100%;
          height: 350px;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .image-container:hover .hero-image-element {
          transform: scale(1.05);
        }

        .floating-elements {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .floating-element {
          position: absolute;
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(139, 92, 246, 0.05));
          border-radius: 50%;
          animation: floatAround 12s infinite linear;
        }

        .floating-element:nth-child(1) {
          width: 40px;
          height: 40px;
          top: 15%;
          left: 10%;
          animation-delay: 0s;
        }

        .floating-element:nth-child(2) {
          width: 50px;
          height: 50px;
          top: 55%;
          right: 10%;
          animation-delay: -2s;
        }

        .floating-element:nth-child(3) {
          width: 30px;
          height: 30px;
          top: 75%;
          left: 60%;
          animation-delay: -4s;
        }

        @keyframes floatAround {
          0% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(80px, -40px) rotate(90deg); }
          50% { transform: translate(40px, -80px) rotate(180deg); }
          75% { transform: translate(-40px, -40px) rotate(270deg); }
          100% { transform: translate(0, 0) rotate(360deg); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @media screen and (max-width: 1024px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 2rem;
            text-align: center;
          }

          .hero-image {
            order: -1;
          }

          .image-container {
            max-width: 320px;
            margin: 0 auto;
          }

          .hero-image-element {
            height: 320px;
          }

          .hero-socials {
            justify-content: center;
          }

          .hero-buttons {
            justify-content: center;
          }
        }

        @media screen and (max-width: 768px) {
          .hero {
            padding: 1.5rem;
          }

          .hero h1 {
            font-size: clamp(1.8rem, 4.5vw, 2.2rem);
          }

          .hero-title-animated {
            font-size: clamp(1.6rem, 3.5vw, 2rem);
          }

          .hero-title-animated::after {
            font-size: clamp(1.6rem, 3.5vw, 2rem);
          }

          .hero-roles, .hero-pega {
            font-size: clamp(0.85rem, 2vw, 0.95rem);
          }

          .hero-socials {
            gap: 0.6rem;
          }

          .hero-social-link {
            font-size: clamp(1rem, 2.2vw, 1.2rem);
            width: 32px;
            height: 32px;
          }

          .hero-buttons {
            flex-direction: column;
            align-items: center;
            gap: 0.8rem;
          }

          .hero-button {
            width: 100%;
            max-width: 260px;
            padding: 0.8rem 1.8rem;
            font-size: clamp(0.85rem, 1.8vw, 0.95rem);
          }

          .image-container {
            max-width: 280px;
          }

          .hero-image-element {
            height: 280px;
          }

          .floating-element:nth-child(1) {
            width: 35px;
            height: 35px;
          }

          .floating-element:nth-child(2) {
            width: 45px;
            height: 45px;
          }

          .floating-element:nth-child(3) {
            width: 25px;
            height: 25px;
          }
        }

        @media screen and (max-width: 375px) {
          .hero {
            padding: 1rem;
          }

          .hero h1 {
            font-size: clamp(1.6rem, 4vw, 1.9rem);
          }

          .hero-title-animated {
            font-size: clamp(1.4rem, 3.2vw, 1.8rem);
          }

          .hero-title-animated::after {
            font-size: clamp(1.4rem, 3.2vw, 1.8rem);
          }

          .hero-roles, .hero-pega {
            font-size: clamp(0.8rem, 1.8vw, 0.9rem);
            line-height: 1.4;
          }

          .hero-socials {
            gap: 0.5rem;
          }

          .hero-social-link {
            font-size: clamp(0.95rem, 2vw, 1.1rem);
            width: 30px;
            height: 30px;
          }

          .hero-button {
            padding: 0.7rem 1.6rem;
            font-size: clamp(0.8rem, 1.7vw, 0.9rem);
            max-width: 240px;
          }

          .image-container {
            max-width: 260px;
          }

          .hero-image-element {
            height: 260px;
          }

          .floating-element:nth-child(1) {
            width: 30px;
            height: 30px;
          }

          .floating-element:nth-child(2) {
            width: 40px;
            height: 40px;
          }

          .floating-element:nth-child(3) {
            width: 20px;
            height: 20px;
          }

          @keyframes floatAround {
            0% { transform: translate(0, 0) rotate(0deg); }
            25% { transform: translate(60px, -30px) rotate(90deg); }
            50% { transform: translate(30px, -60px) rotate(180deg); }
            75% { transform: translate(-30px, -30px) rotate(270deg); }
            100% { transform: translate(0, 0) rotate(360deg); }
          }
        }

        @media screen and (max-width: 320px) {
          .hero {
            padding: 0.8rem;
          }

          .hero h1 {
            font-size: clamp(1.5rem, 3.8vw, 1.8rem);
          }

          .hero-title-animated {
            font-size: clamp(1.3rem, 3vw, 1.7rem);
          }

          .hero-title-animated::after {
            font-size: clamp(1.3rem, 3vw, 1.7rem);
          }

          .hero-roles, .hero-pega {
            font-size: clamp(0.75rem, 1.6vw, 0.85rem);
            line-height: 1.3;
          }

          .hero-socials {
            gap: 0.4rem;
          }

          .hero-social-link {
            font-size: clamp(0.9rem, 1.8vw, 1rem);
            width: 28px;
            height: 28px;
          }

          .hero-button {
            padding: 0.6rem 1.5rem;
            font-size: clamp(0.75rem, 1.6vw, 0.85rem);
            max-width: 220px;
          }

          .image-container {
            max-width: 240px;
          }

          .hero-image-element {
            height: 240px;
          }

          .floating-element:nth-child(1) {
            width: 25px;
            height: 25px;
          }

          .floating-element:nth-child(2) {
            width: 35px;
            height: 35px;
          }

          .floating-element:nth-child(3) {
            width: 18px;
            height: 18px;
          }

          @keyframes floatAround {
            0% { transform: translate(0, 0) rotate(0deg); }
            25% { transform: translate(50px, -25px) rotate(90deg); }
            50% { transform: translate(25px, -50px) rotate(180deg); }
            75% { transform: translate(-25px, -25px) rotate(270deg); }
            100% { transform: translate(0, 0) rotate(360deg); }
          }
        }
      `}</style>
    </section>
  );
};

export default Home;
