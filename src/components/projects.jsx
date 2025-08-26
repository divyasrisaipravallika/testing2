import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Github, ExternalLink, Calendar, Code, Play, Pause } from 'lucide-react';

const ProjectsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [slidesToShow, setSlidesToShow] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const sectionRef = useRef(null);
  const autoPlayRef = useRef(null);

  // Your projects data
  const projects = [
    {
      id: 1,
      title: "Feedback Fusion",
      description: "Developed a student feedback system using Java Swing for a graphical user interface (GUI). Leverages a MySQL database to store and manage feedback. Includes 'Give Feedback' and 'View Feedback' buttons for intuitive submission and review of student input on faculty performance.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
      technologies: ["Java", "MySQL"],
      date: "July 2023"
    },
    {
      id: 2,
      title: "Care Connect",
      description: "Developed a hospital management website with features for hospital information, services, and appointment booking using HTML, CSS, and JavaScript. Included a secure admin panel for updating room availability and service details.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop",
      technologies: ["HTML", "CSS", "JavaScript", "LocalStorage"],
      date: "June 2024"
    },
    {
      id: 3,
      title: "Live Bus",
      description: "Built a Bus Tracker website enabling over 100,000 students to track college buses in real-time and locate buses along their route. Integrated intelligent route finder and real-time updates for effortless tracking.",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=500&h=300&fit=crop",
      technologies: ["ReactJs", "ExpressJs", "NodeJs", "MongoDB"],
      date: "August 2024"
    },
    {
      id: 4,
      title: "GrowHive",
      description: "Developed a mobile app connecting users to share and learn technologies based on mutual interests. Implemented user registration, skill-based search, connection requests, real-time chat, certificate uploads, and peer ratings with a user-friendly, responsive UI.",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500&h=300&fit=crop",
      technologies: ["React Native", "Node.js", "MongoDB"],
      date: "May 2025"
    },
    {
      id: 5,
      title: "Arena Booking System",
      description: "Designed a dynamic slot booking application in Pega to streamline arena reservations. Configured case types, data models, flow rules, and UI logic for slot availability, booking validation, and confirmation workflows. Enabled real-time booking status updates and smooth user experience.",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=500&h=300&fit=crop",
      technologies: ["Pega Platform"],
      date: "May 2025"
    }
  ];

  // Update slides to show based on screen size
  useEffect(() => {
    const updateSlidesToShow = () => {
      if (window.innerWidth >= 1200) {
        setSlidesToShow(3);
      } else if (window.innerWidth >= 768) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(1);
      }
    };

    updateSlidesToShow();
    window.addEventListener('resize', updateSlidesToShow);
    return () => window.removeEventListener('resize', updateSlidesToShow);
  }, []);

  // Intersection Observer for scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Circular auto-slide functionality
  useEffect(() => {
    if (isAutoPlaying && !isHovering && projects.length > 1) {
      autoPlayRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % projects.length);
      }, 3000);
    } else {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying, isHovering, projects.length]);

  // Circular navigation functions
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  // Get visible projects in circular fashion
  const getVisibleProjects = () => {
    const visible = [];
    for (let i = 0; i < slidesToShow; i++) {
      const index = (currentSlide + i) % projects.length;
      visible.push({ ...projects[index], slideIndex: i, originalIndex: index });
    }
    return visible;
  };

  // Check if a slide is the center one (for highlighting)
  const isCenterSlide = (slideIndex) => {
    if (slidesToShow === 1) return true;
    if (slidesToShow === 2) return slideIndex === 0;
    return slideIndex === 1; // Center slide in 3-slide view
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{
        minHeight: '100vh',
        
        background: 'rgba(15, 23, 42, 0.4)',
        backdropFilter: 'blur(5px)',
        padding: '40px 15px',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <div
        style={{
          
          maxWidth: '1400px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 10,
        }}
      >
        {/* Section Title */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: '20px',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.6s ease',
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
              fontWeight: '700',
              background: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '8px',
            }}
          >
            My Projects
          </h2>
          <p
            style={{
              fontSize: 'clamp(0.8rem, 2vw, 1rem)',
              color: '#cbd5e1',
              maxWidth: '400px',
              margin: '0 auto',
            }}
          >
            Showcasing innovative solutions and user experiences
          </p>
        </div>

        {/* Carousel Container */}
        <div
          style={{
            position: 'relative',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.6s ease',
            transitionDelay: '0.2s',
            padding: '0 40px',
          }}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {/* Projects Grid */}
          <div
            style={{
              display: 'flex',
              gap: '15px',
              transition: 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              padding: '0 5px',
            }}
          >
            {getVisibleProjects().map((project, index) => {
              const isCenter = isCenterSlide(project.slideIndex);
              return (
                <div
                  key={`${project.id}-${project.originalIndex}-${currentSlide}`}
                  style={{
                    flex: slidesToShow === 1 ? '0 0 100%' : slidesToShow === 2 ? '0 0 calc(50% - 8px)' : '0 0 calc(33.333% - 10px)',
                    transform: isCenter ? 'scale(1.05)' : 'scale(1)',
                    transition: 'all 0.5s ease',
                    zIndex: isCenter ? 2 : 1,
                  }}
                >
                  <div
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                      borderRadius: '10px',
                      background: isCenter ? 'rgba(59, 130, 246, 0.1)' : 'rgba(15, 23, 42, 0.5)',
                      backdropFilter: 'blur(5px)',
                      border: isCenter ? '2px solid rgba(59, 130, 246, 0.6)' : '1px solid rgba(71, 85, 105, 0.3)',
                      boxShadow: isCenter
                        ? '0 15px 30px -5px rgba(59, 130, 246, 0.3), 0 0 0 1px rgba(59, 130, 246, 0.2)'
                        : '0 8px 20px -5px rgba(0, 0, 0, 0.4)',
                      maxWidth: '100%',
                      height: 'fit-content',
                    }}
                  >
                    {/* Featured Badge */}
                    {isCenter && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '8px',
                          right: '8px',
                          background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                          color: 'white',
                          padding: '3px 10px',
                          borderRadius: '15px',
                          fontSize: '0.7rem',
                          fontWeight: '600',
                          zIndex: 3,
                          boxShadow: '0 3px 10px rgba(59, 130, 246, 0.4)',
                        }}
                      >
                        Featured
                      </div>
                    )}

                    {/* Project Image */}
                    <div
                      style={{
                        width: '100%',
                        height: slidesToShow === 1 ? '160px' : '140px',
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.5s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = 'scale(1.1)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = 'scale(1)';
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'linear-gradient(to bottom, transparent, rgba(15, 23, 42, 0.2))',
                        }}
                      ></div>
                    </div>

                    {/* Project Content */}
                    <div
                      style={{
                        padding: slidesToShow === 1 ? '16px' : '12px',
                        flex: 1,
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '5px',
                          marginBottom: '10px',
                        }}
                      >
                        <Calendar size={12} color={isCenter ? '#60a5fa' : '#60a5fa'} />
                        <span
                          style={{
                            color: isCenter ? '#60a5fa' : '#60a5fa',
                            fontSize: '0.75rem',
                            fontWeight: '500',
                          }}
                        >
                          {project.date}
                        </span>
                      </div>

                      <h3
                        style={{
                          fontSize: isCenter ? 'clamp(1.1rem, 2.5vw, 1.4rem)' : 'clamp(1rem, 2vw, 1.2rem)',
                          fontWeight: '600',
                          color: 'white',
                          marginBottom: '10px',
                          lineHeight: '1.3',
                        }}
                      >
                        {project.title}
                      </h3>

                      <p
                        style={{
                          color: '#cbd5e1',
                          fontSize: isCenter ? 'clamp(0.8rem, 1.8vw, 0.9rem)' : 'clamp(0.7rem, 1.6vw, 0.85rem)',
                          lineHeight: '1.5',
                          marginBottom: '12px',
                        }}
                      >
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div style={{ marginBottom: '16px' }}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px',
                            marginBottom: '6px',
                          }}
                        >
                          <Code size={12} color='#93c5fd' />
                          <span
                            style={{
                              color: '#93c5fd',
                              fontSize: '0.75rem',
                              fontWeight: '500',
                            }}
                          >
                            Tech Stack
                          </span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '5px',
                          }}
                        >
                          {project.technologies.map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              style={{
                                padding: '3px 8px',
                                background: isCenter ? 'rgba(59, 130, 246, 0.3)' : 'rgba(59, 130, 246, 0.2)',
                                border: isCenter ? '1px solid rgba(59, 130, 246, 0.5)' : '1px solid rgba(59, 130, 246, 0.3)',
                                borderRadius: '12px',
                                color: '#bfdbfe',
                                fontSize: '0.7rem',
                                fontWeight: '400',
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Buttons */}
                      <div
                        style={{
                          display: 'flex',
                          gap: '8px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <button
                          disabled
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '6px 12px',
                            background: isCenter
                              ? 'linear-gradient(135deg, #2563eb, #1d4ed8)'
                              : 'linear-gradient(135deg, rgba(37, 99, 235, 0.8), rgba(29, 78, 216, 0.8))',
                            borderRadius: '6px',
                            color: 'white',
                            fontSize: '0.8rem',
                            fontWeight: '500',
                            textDecoration: 'none',
                            transition: 'all 0.3s ease',
                            cursor: 'not-allowed',
                            border: 'none',
                            boxShadow: isCenter ? '0 3px 10px rgba(37, 99, 235, 0.4)' : 'none',
                          }}
                        >
                          <ExternalLink size={12} />
                          Demo
                        </button>
                        <button
                          disabled
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '6px 12px',
                            background: 'rgba(71, 85, 105, 0.6)',
                            border: '1px solid rgba(100, 116, 139, 0.4)',
                            borderRadius: '6px',
                            color: 'white',
                            fontSize: '0.8rem',
                            fontWeight: '500',
                            textDecoration: 'none',
                            transition: 'all 0.3s ease',
                            cursor: 'not-allowed',
                          }}
                        >
                          <Github size={12} />
                          Code
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            style={{
              position: 'absolute',
              left: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              padding: '10px',
              background: 'rgba(15, 23, 42, 0.9)',
              border: '1px solid rgba(59, 130, 246, 0.5)',
              borderRadius: '50%',
              color: 'white',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              zIndex: 20,
              boxShadow: '0 4px 10px rgba(0, 0, 0, 0.3)',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(59, 130, 246, 1)';
              e.target.style.transform = 'translateY(-50%) scale(1.15)';
              e.target.style.boxShadow = '0 6px 15px rgba(59, 130, 246, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(15, 23, 42, 0.9)';
              e.target.style.transform = 'translateY(-50%) scale(1)';
              e.target.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.3)';
            }}
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={nextSlide}
            style={{
              position: 'absolute',
              right: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              padding: '10px',
              background: 'rgba(15, 23, 42, 0.9)',
              border: '1px solid rgba(59, 130, 246, 0.5)',
              borderRadius: '50%',
              color: 'white',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              zIndex: 20,
              boxShadow: '0 4px 10px rgba(0, 0, 0, 0.3)',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(59, 130, 246, 1)';
              e.target.style.transform = 'translateY(-50%) scale(1.15)';
              e.target.style.boxShadow = '0 6px 15px rgba(59, 130, 246, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(15, 23, 42, 0.9)';
              e.target.style.transform = 'translateY(-50%) scale(1)';
              e.target.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.3)';
            }}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Controls Section */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '15px',
            marginTop: '20px',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.6s ease',
            transitionDelay: '0.3s',
          }}
        >
          {/* Auto-play toggle */}
          <button
            onClick={toggleAutoPlay}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              padding: '6px 12px',
              background: isAutoPlaying ? 'linear-gradient(135deg, #059669, #047857)' : 'rgba(71, 85, 105, 0.6)',
              border: '1px solid rgba(100, 116, 139, 0.4)',
              borderRadius: '15px',
              color: 'white',
              fontSize: '0.75rem',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
            }}
          >
            {isAutoPlaying ? <Pause size={12} /> : <Play size={12} />}
            {isAutoPlaying ? 'Pause' : 'Play'}
          </button>

          {/* Indicators */}
          <div
            style={{
              display: 'flex',
              gap: '6px',
              alignItems: 'center',
            }}
          >
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                style={{
                  width: currentSlide === index ? '24px' : '6px',
                  height: '6px',
                  borderRadius: '3px',
                  background: currentSlide === index ? 'linear-gradient(135deg, #60a5fa, #3b82f6)' : 'rgba(71, 85, 105, 0.6)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  border: 'none',
                }}
              />
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div
          style={{
            marginTop: '15px',
            background: 'rgba(71, 85, 105, 0.3)',
            borderRadius: '3px',
            height: '3px',
            overflow: 'hidden',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.6s ease',
            transitionDelay: '0.4s',
          }}
        >
          <div
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #60a5fa, #6366f1)',
              transition: 'all 0.5s ease',
              width: `${((currentSlide + 1) / projects.length) * 100}%`,
              boxShadow: '0 0 8px rgba(96, 165, 250, 0.5)',
            }}
          />
        </div>

        {/* Counter */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '12px',
            color: '#94a3b8',
            fontSize: '0.8rem',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.6s ease',
            transitionDelay: '0.5s',
          }}
        >
          Slide {currentSlide + 1} of {projects.length} • Showing {Math.min(slidesToShow, projects.length)} project{Math.min(slidesToShow, projects.length) > 1 ? 's' : ''}
        </div>
      </div>

      <style jsx>{`
        @media screen and (max-width: 375px) {
          section#projects {
            padding: 30px 10px;
          }
          .section-title h2 {
            font-size: clamp(1.5rem, 3.5vw, 2rem);
          }
          .section-title p {
            font-size: clamp(0.7rem, 1.8vw, 0.9rem);
            max-width: 300px;
          }
          .carousel-container {
            padding: 0 30px;
          }
          .project-card {
            border-radius: 8px;
          }
          .project-image {
            height: 140px;
          }
          .project-content {
            padding: 12px;
          }
          .project-content h3 {
            font-size: clamp(0.9rem, 2vw, 1.1rem);
          }
          .project-content p {
            font-size: clamp(0.65rem, 1.5vw, 0.8rem);
          }
          .project-content .tech-stack {
            gap: 4px;
          }
          .project-content .tech-stack span {
            padding: 2px 6px;
            font-size: 0.65rem;
          }
          .project-content .buttons {
            gap: 6px;
          }
          .project-content .buttons button {
            padding: 5px 10px;
            font-size: 0.75rem;
          }
          .project-content .buttons svg {
            width: 10px;
            height: 10px;
          }
          .nav-arrow {
            padding: 8px;
            left: 8px;
            right: 8px;
          }
          .nav-arrow svg {
            width: 16px;
            height: 16px;
          }
          .controls {
            gap: 10px;
            margin-top: 15px;
          }
          .controls button {
            padding: 5px 10px;
            font-size: 0.7rem;
          }
          .controls button svg {
            width: 10px;
            height: 10px;
          }
          .indicators {
            gap: 5px;
          }
          .indicators button {
            width: currentSlide === index ? 20px : 5px;
            height: 5px;
          }
          .progress-bar {
            margin-top: 10px;
            height: 2px;
          }
          .counter {
            font-size: 0.75rem;
          }
        }

        @media screen and (max-width: 320px) {
          section#projects {
            padding: 20px 8px;
          }
          .section-title h2 {
            font-size: clamp(1.4rem, 3vw, 1.8rem);
          }
          .section-title p {
            font-size: clamp(0.65rem, 1.6vw, 0.85rem);
            max-width: 280px;
          }
          .carousel-container {
            padding: 0 25px;
          }
          .project-image {
            height: 120px;
          }
          .project-content {
            padding: 10px;
          }
          .project-content h3 {
            font-size: clamp(0.85rem, 1.8vw, 1rem);
          }
          .project-content p {
            font-size: clamp(0.6rem, 1.4vw, 0.75rem);
          }
          .project-content .tech-stack span {
            padding: 2px 5px;
            font-size: 0.6rem;
          }
          .project-content .buttons {
            gap: 5px;
          }
          .project-content .buttons button {
            padding: 4px 8px;
            font-size: 0.7rem;
          }
          .project-content .buttons svg {
            width: 9px;
            height: 9px;
          }
          .nav-arrow {
            padding: 7px;
            left: 8px;
            right: 8px;
          }
          .nav-arrow svg {
            width: 14px;
            height: 14px;
          }
          .controls {
            gap: 8px;
            margin-top: 12px;
          }
          .controls button {
            padding: 4px 8px;
            font-size: 0.65rem;
          }
          .controls button svg {
            width: 9px;
            height: 9px;
          }
          .indicators {
            gap: 4px;
          }
          .indicators button {
            width: currentSlide === index ? 18px : 4px;
            height: 4px;
          }
          .progress-bar {
            margin-top: 8px;
            height: 2px;
          }
          .counter {
            font-size: 0.7rem;
          }
        }
      `}</style>
    </section>
  );
};

export default ProjectsSection;
