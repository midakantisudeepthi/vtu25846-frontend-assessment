import React from 'react';
import './Filters.css';

export const Filters = ({
  searchQuery,
  setSearchQuery,
  selectedSpecialization,
  setSelectedSpecialization,
  availableOnly,
  setAvailableOnly,
  sortByExperience,
  setSortByExperience,
  sortByFee,
  setSortByFee,
  specializations,
  onReset,
}) => {
  return (
    <div className="filters-container glassmorphism fade-in-up">
      <div className="filters-row-main">
        <div className="search-wrapper">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search doctors by name or specialization..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="search-input"
          />
          {searchQuery && (
            <button className="search-clear-btn" onClick={() => setSearchQuery('')} aria-label="Clear search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        <div className="select-wrapper">
          <label htmlFor="specialization-select" className="sr-only">Specialization</label>
          <select
            id="specialization-select"
            className="filter-select"
            value={selectedSpecialization}
            onChange={(e) => setSelectedSpecialization(e.target.value)}
          >
            <option value="">All Specializations</option>
            {specializations.map((spec) => (
              <option key={spec} value={spec}>
                {spec}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="filters-row-sub">
        <div className="sort-group">
          <div className="select-wrapper select-sort">
            <select
              className="filter-select"
              value={sortByExperience}
              onChange={(e) => {
                setSortByExperience(e.target.value);
                if (e.target.value) setSortByFee('');
              }}
            >
              <option value="">Sort by Experience</option>
              <option value="desc">Experience: High to Low</option>
              <option value="asc">Experience: Low to High</option>
            </select>
          </div>

          <div className="select-wrapper select-sort">
            <select
              className="filter-select"
              value={sortByFee}
              onChange={(e) => {
                setSortByFee(e.target.value);
                if (e.target.value) setSortByExperience('');
              }}
            >
              <option value="">Sort by Consultation Fee</option>
              <option value="asc">Fee: Low to High</option>
              <option value="desc">Fee: High to Low</option>
            </select>
          </div>
        </div>

        <div className="extra-group">
          <label className="switch-label">
            <input
              type="checkbox"
              className="switch-input"
              checked={availableOnly}
              onChange={(e) => setAvailableOnly(e.target.checked)}
            />
            <span className="switch-slider"></span>
            <span className="switch-text">Available Only</span>
          </label>

          {(searchQuery || selectedSpecialization || availableOnly || sortByExperience || sortByFee) && (
            <button className="reset-btn" onClick={onReset}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="reset-icon">
                <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                <path d="M16 3h5v5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
                <path d="M8 21H3v-5" />
              </svg>
              Clear Filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
