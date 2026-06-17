import React, { useState, useEffect } from 'react';
import { useFetchDoctors } from './hooks/useFetchDoctors';
import { Navbar } from './components/Navbar';
import { Filters } from './components/Filters';
import { DoctorCard } from './components/DoctorCard';
import { DoctorModal } from './components/DoctorModal';
import { SkeletonCard } from './components/SkeletonCard';
import { Pagination } from './components/Pagination';
import './App.css';

function App() {
  const { doctors, setDoctors, loading, error, refetch } = useFetchDoctors();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortByExperience, setSortByExperience] = useState('');
  const [sortByFee, setSortByFee] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const itemsPerPage = 6;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedSpecialization, availableOnly, sortByExperience, sortByFee]);

  const specializations = doctors
    .map((doc) => doc.specialization)
    .filter((value, index, array) => array.indexOf(value) === index)
    .sort();

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
  };

  const getFilteredDoctors = () => {
    let result = [...doctors];

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (doc) =>
          doc.name.toLowerCase().includes(query) ||
          doc.specialization.toLowerCase().includes(query)
      );
    }

    if (selectedSpecialization) {
      result = result.filter((doc) => doc.specialization === selectedSpecialization);
    }

    if (availableOnly) {
      result = result.filter((doc) => doc.available);
    }

    if (sortByExperience) {
      result.sort((a, b) =>
        sortByExperience === 'desc' ? b.experience - a.experience : a.experience - b.experience
      );
    }

    if (sortByFee) {
      result.sort((a, b) =>
        sortByFee === 'desc' ? b.fee - a.fee : a.fee - b.fee
      );
    }

    return result;
  };

  const filteredDoctors = getFilteredDoctors();
  const totalPages = Math.ceil(filteredDoctors.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedDoctors = filteredDoctors.slice(startIndex, startIndex + itemsPerPage);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedSpecialization('');
    setAvailableOnly(false);
    setSortByExperience('');
    setSortByFee('');
  };

  const handleBookSuccess = (doctorId) => {
    setDoctors((prevDoctors) =>
      prevDoctors.map((doc) =>
        doc.id === doctorId ? { ...doc, available: false } : doc
      )
    );
    setSelectedDoctor((prevDoctor) =>
      prevDoctor && prevDoctor.id === doctorId
        ? { ...prevDoctor, available: false }
        : prevDoctor
    );
  };

  return (
    <div className="app">
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="container main-content">
        <section className="dashboard-header fade-in-up">
          <h2>Find & Schedule Your consultation</h2>
          <p>
            Connect with top verified healthcare professionals. Book instantly and manage your appointments.
          </p>
        </section>

        <Filters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedSpecialization={selectedSpecialization}
          setSelectedSpecialization={setSelectedSpecialization}
          availableOnly={availableOnly}
          setAvailableOnly={setAvailableOnly}
          sortByExperience={sortByExperience}
          setSortByExperience={setSortByExperience}
          sortByFee={sortByFee}
          setSortByFee={setSortByFee}
          specializations={specializations}
          onReset={handleResetFilters}
        />

        {loading ? (
          <div className="loading-state-view">
            <div className="loading-spinner-container">
              <span className="spinner"></span>
              <p>Fetching doctor directory...</p>
            </div>
            <div className="doctors-grid">
              {Array.from({ length: 6 }).map((_, index) => (
                <SkeletonCard key={index} />
              ))}
            </div>
          </div>
        ) : error ? (
          <div className="error-state-view glassmorphism fade-in-up">
            <div className="error-icon">⚠️</div>
            <h3>Unable to Load Doctor Records</h3>
            <p className="error-message">{error}</p>
            <button className="retry-btn" onClick={refetch}>
              Retry Fetching
            </button>
          </div>
        ) : (
          <>
            {filteredDoctors.length === 0 ? (
              <div className="no-results-view glassmorphism fade-in-up">
                <div className="no-results-icon">🔍</div>
                <h3>No Doctors Found</h3>
                <p>We couldn't find any healthcare professionals matching your search rules.</p>
                <button className="reset-view-btn" onClick={handleResetFilters}>
                  Clear Search Filters
                </button>
              </div>
            ) : (
              <section className="results-section">
                <div className="results-count-bar fade-in-up">
                  <p>
                    Showing <strong>{filteredDoctors.length}</strong> matching healthcare expert
                    {filteredDoctors.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <div className="doctors-grid">
                  {paginatedDoctors.map((doctor) => (
                    <DoctorCard
                      key={doctor.id}
                      doctor={doctor}
                      onViewDetails={setSelectedDoctor}
                    />
                  ))}
                </div>

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </section>
            )}
          </>
        )}
      </main>

      {selectedDoctor && (
        <DoctorModal
          doctor={selectedDoctor}
          onClose={() => setSelectedDoctor(null)}
          onBookSuccess={handleBookSuccess}
        />
      )}

      <footer className="dashboard-footer">
        <div className="container">
          <p>© 2026 PulseHealth Inc. Built for quick scheduling and verified medical consultation.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
