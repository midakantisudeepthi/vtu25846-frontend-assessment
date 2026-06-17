import React from 'react';
import './SkeletonCard.css';

export const SkeletonCard = () => {
  return (
    <div className="skeleton-card glassmorphism">
      <div className="skeleton-image shimmer-bg"></div>
      <div className="skeleton-content">
        <div className="skeleton-badge shimmer-bg"></div>
        <div className="skeleton-title shimmer-bg"></div>
        <div className="skeleton-subtitle shimmer-bg"></div>
        <div className="skeleton-details">
          <div className="skeleton-line shimmer-bg"></div>
          <div className="skeleton-line shimmer-bg"></div>
        </div>
        <div className="skeleton-button shimmer-bg"></div>
      </div>
    </div>
  );
};
