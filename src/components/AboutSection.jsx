import calcClassroomImg from '../assets/calc-classroom.jpg';
import './AboutSection.css';

const FEATURES = [
  {
    title: 'Govt. & Industry Recognized Certification',
    variant: 'red',
  },
  {
    title: 'Expert Faculty (10+ Years Exp.)',
    variant: 'black',
  },
  {
    title: 'Advanced High-Tech Computer Labs',
    variant: 'black',
  },
  {
    title: 'Dedicated Career & Placement Support',
    variant: 'red',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <div className="about-container">
        {/* Left Column */}
        <div className="about-left">
          <div className="about-pill">
            <svg
              className="about-pill-icon"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 21C12 21 4 14.8 4 9.2C4 6.5 6.1 4.5 8.6 4.5C10.2 4.5 11.4 5.3 12 6.4C12.6 5.3 13.8 4.5 15.4 4.5C17.9 4.5 20 6.5 20 9.2C20 14.8 12 21 12 21Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>EMPOWERING STUDENTS SINCE 2006</span>
          </div>

          <h2 id="about-heading" className="about-title">
            <span>Transforming Students</span>
            <span>Into</span>
            <span className="about-title-red">Future-Ready</span>
            <span className="about-title-red">Professionals</span>
          </h2>

          <p className="about-description">
            CAL C Institute, Kullu&apos;s most trusted IT &amp; Academic Learning Center at
            Dhalpur, delivering hands-on learning, industry-driven curriculum, and modern
            lab infrastructure for real career growth.
          </p>

          <div className="about-features-grid">
            {FEATURES.map((item) => (
              <div key={item.title} className="about-feature-item">
                <span
                  className={`about-feature-icon about-feature-icon-${item.variant}`}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle
                      cx="12"
                      cy="12"
                      r="8.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M8.8 12.2L11 14.4L15.4 9.8"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="about-feature-text">{item.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="about-right">
          <div className="about-image-card">
            <img
              src={calcClassroomImg}
              alt="Students learning together in the practical lab at CAL C Institute Kullu"
              className="about-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
