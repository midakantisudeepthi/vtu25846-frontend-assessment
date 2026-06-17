import React from 'react';
import './Navbar.css';

export const Navbar = ({ theme, toggleTheme }) => {
  return (
    <header className="navbar glassmorphism">
      <div className="container navbar-container">
        <div className="navbar-brand">
          <div className="brand-logo">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4.5 10.5C3.67157 10.5 3 11.1716 3 12C3 12.8284 3.67157 13.5 4.5 13.5V10.5ZM19.5 13.5C20.3284 13.5 21 12.8284 21 12C21 11.1716 20.3284 10.5 19.5 10.5V13.5ZM4.5 13.5H7.13532C7.54631 13.5 7.91572 13.2435 8.06456 12.8584L9.84501 8.22927L12.0646 15.8584C12.2157 16.3776 12.7231 16.7027 13.2464 16.6162C13.7697 16.5298 14.1569 16.057 14.1569 15.5262V12H19.5V10.5H13.5C12.9477 10.5 12.5 10.9477 12.5 11.5V12.9238L10.8589 7.29173C10.7088 6.77709 10.2078 6.45187 9.68812 6.53327C9.16843 6.61468 8.77507 7.07929 8.76517 7.60468L7.8188 12.5H4.5V13.5Z" fill="currentColor" />
            </svg>
          </div>
          <h1>PulseHealth</h1>
        </div>

        <button
          className="theme-toggle-btn"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="theme-icon">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="theme-icon">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
};
