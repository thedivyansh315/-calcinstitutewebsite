import calcBuildingImg from '../assets/calc-building.jpg';
import './WhyUsSection.css';

const TRUST_POINTS = [
  {
    title: 'Govt. Authorized Institute',
    description:
      'We are a recognized training institute, ensuring your NIELIT and computer certifications are valid, trusted, and valued by employers.',
    variant: 'red',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M16 21V19C16 17.343 14.657 16 13 16H6C4.343 16 3 17.343 3 19V21"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="9.5" cy="9.5" r="3.5" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M21 21V19.2C21 17.9 20.1 16.8 18.8 16.5M16.5 6.2C17.8 6.6 18.7 7.8 18.7 9.2C18.7 10.6 17.8 11.8 16.5 12.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: 'Certified Courses',
    description:
      'Our industry-approved curriculum in Programming, Data Analytics, AI, Web Apps, and Tally boosts your market value for better job opportunities.',
    variant: 'black',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'Job-Oriented Training',
    description:
      'We focus on employability with practical, hands-on lab training designed specifically to make you confident and job-ready from day one.',
    variant: 'red',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="3.5"
          y="4.5"
          width="17"
          height="11.5"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M2 19.5H22"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: 'Trusted Legacy Since 2006',
    description:
      'Serving Kullu since 2006 with 5.0 Google-rated mentoring, helping 10+2 students and graduates build successful tech careers.',
    variant: 'black',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 21C12 21 4 14.8 4 9.2C4 6.5 6.1 4.5 8.6 4.5C10.2 4.5 11.4 5.3 12 6.4C12.6 5.3 13.8 4.5 15.4 4.5C17.9 4.5 20 6.5 20 9.2C20 14.8 12 21 12 21Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 11.5L11.2 13.2L14.8 9.6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function WhyUsSection() {
  return (
    <section id="why-us" className="whyus-section" aria-labelledby="whyus-heading">
      <div className="whyus-container">
        {/* Centered Header */}
        <header className="whyus-header">
          <h2 id="whyus-heading" className="whyus-title">
            Why Students
            <span className="whyus-title-accent">Trust CAL C Institute</span>
          </h2>
          <p className="whyus-subtitle">
            CAL C Institute delivers government-recognized, practical training designed
            to build successful careers. We combine expert faculty with real-world
            exposure to ensure you are industry-ready.
          </p>
        </header>

        {/* 2-Column Content */}
        <div className="whyus-grid">
          <div className="whyus-media">
            <div className="whyus-image-card">
              <img
                src={calcBuildingImg}
                alt="CAL C Computer and Academic Learning Center campus at Dhalpur, Kullu"
                className="whyus-image"
              />
            </div>
          </div>

          <div className="whyus-list">
            {TRUST_POINTS.map((point) => (
              <article key={point.title} className="whyus-item">
                <div
                  className={`whyus-icon-box whyus-icon-${point.variant}`}
                  aria-hidden="true"
                >
                  {point.icon}
                </div>
                <div className="whyus-item-body">
                  <h3 className="whyus-item-title">{point.title}</h3>
                  <p className="whyus-item-desc">{point.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
