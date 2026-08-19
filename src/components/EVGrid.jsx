import React from 'react';
import EVCard from './EVCard';
import EmptyState from './EmptyState';
import './EVGrid.css';

export default function EVGrid({ cars }) {
  if (!cars.length) {
    return (
      <EmptyState
        title="No cars match your search"
        message="Try a different keyword or clear the search box."
      />
    );
  }

  return (
    <div className="ev-grid">
      {cars.map((car) => (
        <EVCard key={car.id} car={car} />
      ))}
    </div>
  );
}
