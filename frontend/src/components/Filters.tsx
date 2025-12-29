import React, { useState } from 'react';
import { BehaviorType, Status, FilterInput } from '../types/anecdotal';
import './Filters.css';

interface FiltersProps {
  onFilterChange: (filter: FilterInput) => void;
  currentFilter: FilterInput;
}

export const Filters: React.FC<FiltersProps> = ({ onFilterChange, currentFilter }) => {
  const [localFilter, setLocalFilter] = useState<FilterInput>(currentFilter);

  const handleInputChange = (field: keyof FilterInput, value: string) => {
    const newFilter = { ...localFilter };

    if (value === '') {
      delete newFilter[field];
    } else {
      newFilter[field] = value as any;
    }

    setLocalFilter(newFilter);
    onFilterChange(newFilter);
  };

  const handleClearFilters = () => {
    setLocalFilter({});
    onFilterChange({});
  };

  const hasActiveFilters = Object.keys(localFilter).length > 0;

  return (
    <div className="filters-container">
      <div className="filters-header">
        <h3>Filters</h3>
        {hasActiveFilters && (
          <button className="clear-filters-btn" onClick={handleClearFilters}>
            Clear All
          </button>
        )}
      </div>

      <div className="filters-grid">
        <div className="filter-group">
          <label htmlFor="studentName">Student Name</label>
          <input
            id="studentName"
            type="text"
            placeholder="Search by name..."
            value={localFilter.studentName || ''}
            onChange={(e) => handleInputChange('studentName', e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="grade">Grade</label>
          <select
            id="grade"
            value={localFilter.grade || ''}
            onChange={(e) => handleInputChange('grade', e.target.value)}
          >
            <option value="">All Grades</option>
            <option value="6th">6th</option>
            <option value="7th">7th</option>
            <option value="8th">8th</option>
            <option value="9th">9th</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            type="text"
            placeholder="Search subject..."
            value={localFilter.subject || ''}
            onChange={(e) => handleInputChange('subject', e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="behaviorType">Behavior Type</label>
          <select
            id="behaviorType"
            value={localFilter.behaviorType || ''}
            onChange={(e) => handleInputChange('behaviorType', e.target.value)}
          >
            <option value="">All Types</option>
            <option value={BehaviorType.POSITIVE}>Positive</option>
            <option value={BehaviorType.NEGATIVE}>Negative</option>
            <option value={BehaviorType.NEUTRAL}>Neutral</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            value={localFilter.status || ''}
            onChange={(e) => handleInputChange('status', e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value={Status.DRAFT}>Draft</option>
            <option value={Status.SUBMITTED}>Submitted</option>
            <option value={Status.REVIEWED}>Reviewed</option>
          </select>
        </div>
      </div>
    </div>
  );
};
