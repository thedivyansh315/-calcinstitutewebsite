import redWireframeHandImg from '../assets/red-wireframe-hand.png';

const PARTICLES = [
  { left: '6%', top: '18%', size: 4, delay: '0s', duration: '4.2s' },
  { left: '12%', top: '42%', size: 3, delay: '0.7s', duration: '3.8s' },
  { left: '18%', top: '76%', size: 5, delay: '1.1s', duration: '4.6s' },
  { left: '24%', top: '24%', size: 3, delay: '0.4s', duration: '3.5s' },
  { left: '31%', top: '12%', size: 4, delay: '1.6s', duration: '4.9s' },
  { left: '38%', top: '62%', size: 3, delay: '0.9s', duration: '3.9s' },
  { left: '44%', top: '34%', size: 4, delay: '1.3s', duration: '4.4s' },
  { left: '52%', top: '16%', size: 3, delay: '0.2s', duration: '3.7s' },
  { left: '58%', top: '78%', size: 4, delay: '1.8s', duration: '4.5s' },
  { left: '66%', top: '28%', size: 3, delay: '0.6s', duration: '3.6s' },
  { left: '74%', top: '54%', size: 5, delay: '1.4s', duration: '4.8s' },
  { left: '82%', top: '20%', size: 3, delay: '0.8s', duration: '4.0s' },
  { left: '88%', top: '68%', size: 4, delay: '1.2s', duration: '4.3s' },
  { left: '94%', top: '38%', size: 3, delay: '0.3s', duration: '3.9s' },
];

export default function RedBookHandScene({ isActive }) {
  return (
    <div className={`red-scene-stage ${isActive ? 'is-active' : ''}`} aria-hidden="true">
      {/* Glowing Red Starfield Particles */}
      <div className="red-particles">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="red-particle"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* Left Interactive Graphic: Glowing Book Target + 3D Red Wireframe Hand */}
      <div className="hand-book-cluster">
        {/* Glowing Circular Book Target */}
        <div className="book-target-wrap">
          <span className="book-ripple book-ripple-1" />
          <span className="book-ripple book-ripple-2" />
          <div className="book-circle-outer">
            <div className="book-circle-inner">
              <svg
                className="book-target-icon"
                viewBox="0 0 64 52"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M32 11C25 6.5 14 5.5 6 7.5V41.5C14 39.5 25 40.5 32 45C39 40.5 50 39.5 58 41.5V7.5C50 5.5 39 6.5 32 11Z"
                  fill="rgba(239, 68, 68, 0.28)"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path d="M32 11V45" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />
                <path
                  d="M12 15C18 14 23 14.8 27 17"
                  stroke="rgba(255,255,255,0.88)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M12 22C18 21 23 21.8 27 24"
                  stroke="rgba(255,255,255,0.88)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M12 29C18 28 23 28.8 27 31"
                  stroke="rgba(255,255,255,0.88)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M52 15C46 14 41 14.8 37 17"
                  stroke="rgba(255,255,255,0.88)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M52 22C46 21 41 21.8 37 24"
                  stroke="rgba(255,255,255,0.88)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M52 29C46 28 41 28.8 37 31"
                  stroke="rgba(255,255,255,0.88)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
          <span className="book-click-spark" />
        </div>

        {/* 3D Red Wireframe Hand rising from bottom to click the book */}
        <div className="wireframe-hand-wrap">
          <img
            src={redWireframeHandImg}
            alt=""
            className="wireframe-hand-img"
          />
        </div>
      </div>
    </div>
  );
}
