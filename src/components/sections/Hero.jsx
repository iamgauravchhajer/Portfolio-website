import React, { useState } from 'react';

const Hero = () => {
  const [showTestimony, setShowTestimony] = useState(false);

  return (
    <section id="home" className="hero">
      <div className="hero-content">

        <div className="availability-badge">
          <span className="dot"></span>
          <span>Specialist Team</span>
        </div>

        <h1 className="hero-heading">
          Premium Brands Needs
          <br />
          A Creative Editor.
        </h1>

        {/* CTA Buttons */}
        <div className="cta-group">
          {/* Instagram Button */}
          <a
            href="https://www.instagram.com/anmol_type"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary btn-instagram"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            Instagram
          </a>

          {/* YouTube Button */}
          <a
            href="https://www.youtube.com/@Anmol_type"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary btn-youtube"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            YouTube
          </a>
        </div>


        <div className="social-proof">
          <p className="social-text">
            <strong>100+</strong> Happy customers
          </p>
        </div>

      </div>

      <div className="scroll-indicator">
        <div className="work-label">
          <span className="dot-small"></span> Work
        </div>
        <h2>Explore our video editing <br /> work and projects</h2>
      </div>

      {showTestimony && (
        <div className="testimony-popup-overlay" onClick={() => setShowTestimony(false)}>
          <div className="testimony-popup-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-popup-btn" onClick={() => setShowTestimony(false)}>
              &times;
            </button>
            <div className="testimony-video-container">
              <iframe
                src="https://www.youtube.com/embed/gSM8LdMtlTc"
                title="Testimony Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      <style>{`


.hero {

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-top: 6.25rem; /* 100px */
  text-align: center;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(255, 172, 28, 0.08) 0%,
    transparent 50%
  );
}

.hero-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem; /* 32px */
  margin-bottom: 3rem; /* 80px */
  max-width: 90%;
}

/* ================= POPUP ================= */
.testimony-popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.testimony-popup-content {
  position: relative;
  width: 90%;
  max-width: 360px;
  background-color: #000;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
}

.close-popup-btn {
  position: absolute;
  top: -40px;
  right: 0;
  background: none;
  border: none;
  color: white;
  font-size: 32px;
  cursor: pointer;
  z-index: 10000;
  line-height: 1;
}

.testimony-video-container {
  width: 100%;
  aspect-ratio: 9/16;
  border-radius: 8px;
  overflow: hidden;
  background-color: #111;
}

.testimony-video-container iframe {
  width: 100%;
  height: 100%;
}

/* ================= BADGE ================= */

.availability-badge {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.4em 2em;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 999px;
  font-size: 0.7rem;
  color: #ddd;
  margin-top: 2rem;
}

.dot {
  width: 0.4rem;
  height: 0.4rem;
  background-color: #ff4d4d;
  border-radius: 50%;
  box-shadow: 0 0 0.5rem rgba(255, 77, 77, 0.5);
}

/* ================= HEADING ================= */

.hero-heading {
  font-size: clamp(2.5rem, 6vw, 4.2rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.02em;
}

/* ================= ICON ================= */

.icon-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  width: 3.5rem;
  height: 3.5rem;
  background: linear-gradient(135deg, #FFAC1C, #ffbe4d);
  border-radius: 1rem;
  box-shadow: 0 0.25rem 0.75rem rgba(255, 172, 28, 0.3);
  transform: translateY(-0.5rem);
}

.icon-wrapper svg {
  width: 60%;
  height: 60%;
}

/* ================= BUTTONS ================= */

.cta-group {
  display: flex;
  gap: 2rem;
  margin-top: 0.5rem;
  flex-wrap: wrap;
  justify-content: center;
}

.btn-primary,
.btn-secondary {
  padding: 1em 2.2em;
  border-radius: 999px;
  font-weight: 500;
  font-size: 1rem;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  line-height: normal;
}

.btn-primary {
  background-color: var(--accent-orange);
  color: #000;
  transition: transform 0.2s, box-shadow 0.2s;
  border: none;
}

.btn-primary:hover {
  transform: translateY(-0.15rem);
  box-shadow: 0 0.5rem 1rem rgba(255, 172, 28, 0.3);
}

.btn-secondary {
  background-color: transparent;
  color: var(--text-white);
  border: 1px solid transparent;
  border-color: rgba(255, 255, 255, 0.2);
}

.btn-secondary:hover {
  border-color: rgba(255, 190, 77, 0.71);
}

.btn-youtube:hover {
  border-color: rgba(255, 0, 0, 0.6);
  color: #ff4444;
  box-shadow: 0 0 0.8rem rgba(255, 0, 0, 0.15);
}

.btn-youtube:hover svg {
  fill: #ff4444;
}

/* ================= SOCIAL PROOF ================= */

.social-proof {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
}

.avatars {
  display: flex;
}

.avatars > * {
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  border: 2px solid var(--bg-dark);
  margin-left: -0.6rem;
  object-fit: cover;
}

.avatars > *:first-child {
  margin-left: 0;
}

.social-text {
  font-size: 0.95rem;
  color: var(--text-gray);
}

.social-text strong {
  color: var(--text-white);
}

/* ================= SCROLL INDICATOR ================= */

.scroll-indicator {
  padding-bottom: 3.75rem; /* 60px */
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.work-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--accent-orange);
  font-weight: 500;
}

.dot-small {
  width: 0.375rem;
  height: 0.375rem;
  background-color: var(--accent-orange);
  border-radius: 50%;
}

.scroll-indicator h2 {
  font-size: clamp(1.8rem, 4vw, 3rem);
  font-weight: 500;
  color: var(--text-white);
  line-height: 1;
}

/* ================= TABLET ================= */

@media (max-width: 64em) {
  .hero-content {
    // margin-bottom: 4rem;
  }

  .hero-heading {
    padding-top: 0.8rem;
    padding-bottom: 1rem;
  }

  .availability-badge {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8em 1.8em;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 999px;
  margin-top: 2rem;
  font-size: 0.5rem;
  color: #ddd;
}

.dot {
  width: 0.3rem;
  height: 0.3rem;
  background-color: #ff4d4d;
  border-radius: 50%;
  box-shadow: 0 0 0.5rem rgba(255, 77, 77, 0.5);
}

  .hero-heading, h2{
  font-weight: 600;
  line-height: 1.1;
  }

  .hero-content {
    gap: 1rem;
    margin-bottom: 3.5rem;
  }

  .btn-primary,
.btn-secondary {
  border-radius: 999px;
  font-weight: 500;
  font-size: 0.9rem;
}

}

/* ================= MOBILE ================= */

@media (max-width: 48em) {
  .hero {
    padding-top: 5rem;
    padding-inline: 5%;
    min-height: auto;
    margin-bottom: 3rem;
  }

  .hero-heading {
    padding-top: 0.8rem;
    padding-bottom: 1rem;
  }

  .social-proof {
    margin-bottom: 1.2rem;
  }

.availability-badge {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.2em 0.8em;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 999px;
  font-size: 0.5rem;
  color: #ddd;
}

.dot {
  width: 0.2rem;
  height: 0.2rem;
  background-color: #ff4d4d;
  border-radius: 50%;
  box-shadow: 0 0 0.5rem rgba(255, 77, 77, 0.5);
}

.hero-heading, h2{
  font-weight: 600;
  line-height: 1.1;
}

.hero-content {
  gap: 1rem;
  margin-bottom: 3.5rem;
}

.scroll-indicator h2 {
  width: 90%;
  font-weight: 500;
  color: var(--text-white);
  line-height: 1;
}

  .btn-primary,
.btn-secondary {
  padding: 0.6em 1.2em;
  border-radius: 999px;
  font-weight: 500;
  font-size: 0.9rem;
}

  .cta-group {
    gap: 1rem;
  }

}

      `}</style>
    </section>
  );
};

export default Hero;
