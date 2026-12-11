import { useEffect, useState } from 'react';
import calcBuildingImg from '../assets/calc-building.jpg';
import calcClassroomImg from '../assets/calc-classroom.jpg';
import RedBookHandScene from './RedBookHandScene';
import './Hero.css';

const SLIDES = [
  {
    id: 'campus',
    type: 'photo',
    src: calcBuildingImg,
    alt: 'CAL C Computer and Academic Learning Center building in Dhalpur, Kullu',
    position: 'center 32%',
  },
  {
    id: 'classroom',
    type: 'photo',
    src: calcClassroomImg,
    alt: 'Students learning practical tech skills at CAL C Institute',
    position: 'center center',
  },
  {
    id: 'skills-interactive',
    type: 'interactive',
  },
];

const SLIDE_INTERVAL_MS = 10000;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [activeIndex]);

  return (
    <section className="hero-section" aria-label="Welcome to CAL C Institute">
      <div
        className="hero-slides-track"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;

          if (slide.type === 'interactive') {
            return (
              <div
                key={slide.id}
                className={`hero-slide hero-slide-interactive ${isActive ? 'is-active' : ''}`}
              >
                <RedBookHandScene isActive={isActive} />

                <div className="hero-container hero-container-right">
                  <div
                    key={isActive ? 'slide3-active' : 'slide3-idle'}
                    className="hero-content hero-content-right"
                  >
                    <div className="hero-badge hero-badge-right">
                      <svg
                        className="hero-badge-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          cx="12"
                          cy="9"
                          r="6"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        />
                        <path
                          d="M8.5 14L7 21L12 18.5L17 21L15.5 14"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>Industry-Ready Training Programs</span>
                    </div>

                    <h1 className="hero-title hero-title-right">
                      Do More Than Learn
                      <span className="hero-title-line">
                        <span className="hero-title-red">Master the Skills</span> That Matter
                      </span>
                    </h1>

                    <p className="hero-subtitle hero-subtitle-right">
                      Learn cutting-edge skills from experienced professionals with 100%
                      placement assistance and industry-recognized certifications.
                    </p>

                    <div className="hero-actions hero-actions-right">
                      <a href="#enquire" className="hero-btn hero-btn-primary">
                        <span>Apply Now</span>
                        <svg
                          className="hero-btn-icon"
                          viewBox="0 0 20 20"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          }

          return (
            <div
              key={slide.id}
              className={`hero-slide ${isActive ? 'is-active' : ''}`}
            >
              <div className="hero-bg-wrap" aria-hidden="true">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="hero-bg-image"
                  style={{ objectPosition: slide.position }}
                />
                <div className="hero-overlay" />
              </div>

              <div className="hero-container">
                <div className="hero-content">
                  <div className="hero-badge">
                    <svg
                      className="hero-badge-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 3L2 8.5L12 14L22 8.5L12 3Z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M6 11V16.5C6 18.433 8.686 20 12 20C15.314 20 18 18.433 18 16.5V11"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M22 8.5V15"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span>Since 2006</span>
                  </div>

                  <h1 className="hero-title">
                    Welcome to
                    <span className="hero-title-line">
                      <span className="hero-title-red">CAL C</span> Institute
                    </span>
                  </h1>

                  <p className="hero-subtitle">
                    Transforming careers through quality education and practical training.
                    Join thousands of successful alumni.
                  </p>

                  <div className="hero-actions">
                    <a href="#courses" className="hero-btn hero-btn-primary">
                      <span>Explore Courses</span>
                      <svg
                        className="hero-btn-icon"
                        viewBox="0 0 20 20"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>

                    <a href="tel:09418047474" className="hero-btn hero-btn-secondary">
                      <svg
                        className="hero-btn-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M22 16.92V19.92C22.001 20.48 21.766 21.015 21.352 21.394C20.938 21.774 20.382 21.964 19.822 21.92C16.743 21.586 13.787 20.534 11.19 18.85C8.774 17.315 6.725 15.266 5.19 12.85C3.5 10.241 2.448 7.271 2.12 4.18C2.076 3.621 2.265 3.068 2.642 2.654C3.02 2.24 3.552 2.004 4.11 2H7.11C8.116 1.99 8.972 2.728 9.11 3.72C9.237 4.68 9.471 5.623 9.81 6.53C10.088 7.269 9.914 8.1 9.36 8.66L8.09 9.93C9.514 12.434 11.586 14.506 14.09 15.93L15.36 14.66C15.92 14.106 16.751 13.932 17.49 14.21C18.397 14.549 19.34 14.783 20.3 14.91C21.303 15.049 22.044 15.918 22 16.92Z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>Contact Us</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="hero-indicator" role="tablist" aria-label="Hero background slides">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show slide ${idx + 1}`}
              className={`indicator-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            />
          );
        })}
      </div>
    </section>
  );
}
