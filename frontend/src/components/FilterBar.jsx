/* eslint-disable react/prop-types */
import {
  APPLICATION_STATUSES,
  PRIORITIES,
  SORT_OPTIONS,
  WORK_MODES,
} from '../constants/applicationOptions';
import { CloseIcon, SearchIcon } from './Icons';

export default function FilterBar({
  filters,
  onFilterChange,
  onResetFilters,
  resultCount,
}) {
  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.status !== 'All' ||
    filters.workMode !== 'All' ||
    filters.priority !== 'All' ||
    filters.sort !== 'newest';

  return (
    <section className="filter-bar" aria-label="Search and filter applications">
      <div className="search-input-wrap">
        <span className="search-icon">
          <SearchIcon size={16} />
        </span>
        <input
          type="text"
          className="search-input"
          placeholder="Search company, role, location, or notes..."
          value={filters.search}
          onChange={(e) => onFilterChange('search', e.target.value)}
          aria-label="Search applications"
        />
        {filters.search && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={() => onFilterChange('search', '')}
            aria-label="Clear search"
          >
            <CloseIcon size={14} />
          </button>
        )}
      </div>

      <div className="filter-controls">
        <div className="select-group">
          <label htmlFor="filter-status">Status</label>
          <select
            id="filter-status"
            value={filters.status}
            onChange={(e) => onFilterChange('status', e.target.value)}
          >
            <option value="All">All Statuses</option>
            {APPLICATION_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="select-group">
          <label htmlFor="filter-workmode">Work Mode</label>
          <select
            id="filter-workmode"
            value={filters.workMode}
            onChange={(e) => onFilterChange('workMode', e.target.value)}
          >
            <option value="All">All Modes</option>
            {WORK_MODES.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
        </div>

        <div className="select-group">
          <label htmlFor="filter-priority">Priority</label>
          <select
            id="filter-priority"
            value={filters.priority}
            onChange={(e) => onFilterChange('priority', e.target.value)}
          >
            <option value="All">All Priorities</option>
            {PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </div>

        <div className="select-group">
          <label htmlFor="filter-sort">Sort</label>
          <select
            id="filter-sort"
            value={filters.sort}
            onChange={(e) => onFilterChange('sort', e.target.value)}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-meta">
          <span className="result-count">
            {resultCount} {resultCount === 1 ? 'result' : 'results'}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={onResetFilters}
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
