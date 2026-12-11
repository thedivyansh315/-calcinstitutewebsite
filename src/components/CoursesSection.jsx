import { useEffect, useState } from 'react';
import calcClassroomImg from '../assets/calc-classroom.jpg';
import courseDataAiImg from '../assets/course-data-ai.jpg';
import courseSoftwareLabImg from '../assets/course-software-lab.jpg';
import './CoursesSection.css';

const COURSES = [
  {
    id: 'ccc',
    badge: 'Beginner',
    title: 'Course on Computer Concepts (CCC)',
    image: calcClassroomImg,
    imageAlt: 'Students learning fundamentals in the CAL C classroom',
    summary:
      'Government certified computer literacy program by NIELIT for students & job aspirants',
    duration: '3 Months',
    tag: 'NIELIT Certified',
    eligibility: '10th / 10+2 & Beginners',
    mode: 'Offline Practical Lab (Dhalpur, Kullu)',
    highlights: [
      'Computer Fundamentals',
      'Office Tools & Spreadsheets',
      'Internet & Digital Services',
    ],
    fullTopics: [
      'Computer Fundamentals & OS Basics',
      'Word Processing, Spreadsheets & Presentations',
      'Internet Applications & Email Communication',
      'Digital Financial Tools & e-Governance',
    ],
  },
  {
    id: 'data-ai',
    badge: 'Job-Ready',
    title: 'Data Analytics, Python & AI',
    image: courseDataAiImg,
    imageAlt: 'Students practicing data analytics and Python in computer lab',
    summary:
      'Practical data analytics, Python & AI foundations designed for 10+2 and graduate students',
    duration: '8 Weeks',
    tag: '10+2 / Graduates',
    eligibility: '10+2 / Graduates',
    mode: 'Hands-on Lab & Project Batches',
    highlights: [
      'Data Science with Python',
      'Data Analytics & Charts',
      'AI Tools & Real Projects',
    ],
    fullTopics: [
      'Python Programming & Data Structures',
      'Data Cleaning, Analytics & Visualization',
      'Introduction to Artificial Intelligence Workflows',
      'Practical Mini-Projects & Career Guidance',
    ],
  },
  {
    id: 'web-cpp',
    badge: 'Popular',
    title: 'Web App & C / C++ Programming',
    image: courseSoftwareLabImg,
    imageAlt: 'Students writing C++ and web application code with mentor',
    summary:
      'Hands-on coding & modern web application training guided by experienced faculty',
    duration: '8 Weeks',
    tag: '100% Practical',
    eligibility: '10+2 / College Students',
    mode: 'Mentor-Guided Dual-Screen Lab',
    highlights: [
      'C & C++ Core Programming',
      'HTML, CSS & JavaScript',
      'Web App Development',
    ],
    fullTopics: [
      'C & C++ Logic Building & OOP Concepts',
      'Responsive Web Design (HTML5, CSS3, JS)',
      'Building Interactive Web Applications',
      'Code Reviews, Lab Assignments & Certification',
    ],
  },
];

export default function CoursesSection() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    if (!selectedCourse) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedCourse(null);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedCourse]);

  return (
    <section id="courses" className="courses-section" aria-labelledby="courses-heading">
      <div className="courses-container">
        {/* Centered Header */}
        <header className="courses-header">
          <div className="courses-pill">
            <svg
              className="courses-pill-icon"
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
            </svg>
            <span>Our Programs</span>
          </div>

          <h2 id="courses-heading" className="courses-title">
            Popular <span className="courses-title-accent">Training Programs</span>
          </h2>

          <p className="courses-subtitle">
            CAL C Institute offers industry-level training programs that help you build
            real skills, gain confidence, and prepare for future career opportunities.
          </p>
        </header>

        {/* 3-Column Program Cards */}
        <div className="courses-grid">
          {COURSES.map((course) => (
            <article key={course.id} className="course-card">
              <div className="course-card-media">
                <img
                  src={course.image}
                  alt={course.imageAlt}
                  className="course-card-image"
                />
                <div className="course-card-media-overlay" />
                <span className="course-level-badge">{course.badge}</span>
                <h3 className="course-card-title">{course.title}</h3>
              </div>

              <div className="course-card-body">
                <p className="course-card-desc">{course.summary}</p>

                <div className="course-meta-row">
                  <span className="course-duration">
                    <svg
                      className="course-meta-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="9"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M12 7.5V12L15 13.8"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{course.duration}</span>
                  </span>

                  <span className="course-tag">{course.tag}</span>
                </div>

                <div className="course-learn-block">
                  <h4 className="course-learn-heading">
                    <svg
                      className="course-meta-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 6.5C9.5 4.8 6 4.4 3 5.2V18.8C6 18 9.5 18.4 12 20C14.5 18.4 18 18 21 18.8V5.2C18 4.4 14.5 4.8 12 6.5Z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                      />
                      <path d="M12 6.5V20" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                    <span>What You&apos;ll Learn:</span>
                  </h4>

                  <ul className="course-learn-list">
                    {course.highlights.map((item) => (
                      <li key={item} className="course-learn-item">
                        <svg
                          className="course-check-icon"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <circle
                            cx="12"
                            cy="12"
                            r="9"
                            stroke="currentColor"
                            strokeWidth="1.7"
                          />
                          <path
                            d="M8.8 12.2L11 14.4L15.4 9.8"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  className="course-card-btn"
                  onClick={() => setSelectedCourse(course)}
                >
                  <span>View Full Details</span>
                  <svg
                    className="course-btn-arrow"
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
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Course Details Modal */}
      {selectedCourse && (
        <div
          className="course-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
          onClick={() => setSelectedCourse(null)}
        >
          <div className="course-modal" onClick={(e) => e.stopPropagation()}>
            <div className="course-modal-header">
              <div>
                <span className="course-modal-badge">{selectedCourse.badge}</span>
                <h3 id="course-modal-title" className="course-modal-title">
                  {selectedCourse.title}
                </h3>
              </div>
              <button
                type="button"
                className="course-modal-close"
                aria-label="Close details"
                onClick={() => setSelectedCourse(null)}
              >
                ×
              </button>
            </div>

            <div className="course-modal-body">
              <p className="course-modal-desc">{selectedCourse.summary}</p>

              <div className="course-modal-info">
                <div>
                  <strong>Duration</strong>
                  <span>{selectedCourse.duration}</span>
                </div>
                <div>
                  <strong>Eligibility</strong>
                  <span>{selectedCourse.eligibility}</span>
                </div>
                <div>
                  <strong>Training Mode</strong>
                  <span>{selectedCourse.mode}</span>
                </div>
                <div>
                  <strong>Center Hours</strong>
                  <span>Open till 6:00 PM</span>
                </div>
              </div>

              <h4 className="course-modal-list-title">Course Modules</h4>
              <ul className="course-learn-list">
                {selectedCourse.fullTopics.map((topic) => (
                  <li key={topic} className="course-learn-item">
                    <svg
                      className="course-check-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="9"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      />
                      <path
                        d="M8.8 12.2L11 14.4L15.4 9.8"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>

              <div className="course-modal-actions">
                <a href="tel:09418047474" className="course-modal-call">
                  Call 094180 47474 for Fees &amp; Batch
                </a>
                <button
                  type="button"
                  className="course-modal-dismiss"
                  onClick={() => setSelectedCourse(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
