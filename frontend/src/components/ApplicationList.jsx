/* eslint-disable react/prop-types */
import {
  APPLICATION_STATUSES,
  PRIORITY_COLORS,
  STATUS_COLORS,
} from '../constants/applicationOptions';
import { formatDate, getDeadlineInfo } from '../utils/dateUtils';
import {
  BriefcaseIcon,
  CalendarIcon,
  EditIcon,
  ExternalLinkIcon,
  MapPinIcon,
  PlusIcon,
  TrashIcon,
} from './Icons';

export default function ApplicationList({
  applications,
  loading,
  hasFilters,
  updatingStatusId,
  onStatusChange,
  onEdit,
  onDeleteRequest,
  onOpenCreate,
  onResetFilters,
}) {
  if (loading) {
    return (
      <section className="list-state-card" aria-busy="true">
        <div className="spinner" />
        <p>Loading internship applications...</p>
      </section>
    );
  }

  if (applications.length === 0) {
    return (
      <section className="list-state-card empty-state">
        <div className="empty-icon-wrap">
          <BriefcaseIcon size={28} />
        </div>
        {hasFilters ? (
          <>
            <h3>No matching applications</h3>
            <p>
              Try adjusting your search keywords or clearing active status, mode, or
              priority filters.
            </p>
            <button type="button" className="btn-secondary" onClick={onResetFilters}>
              Reset all filters
            </button>
          </>
        ) : (
          <>
            <h3>No internship applications yet</h3>
            <p>
              Start tracking your applications, interview stages, deadlines, and offers
              all in one place.
            </p>
            <button type="button" className="btn-primary" onClick={onOpenCreate}>
              <PlusIcon size={16} />
              <span>Add First Application</span>
            </button>
          </>
        )}
      </section>
    );
  }

  return (
    <section className="applications-section" aria-label="Internship applications">
      {/* Desktop Table View */}
      <div className="table-wrapper">
        <table className="apps-table">
          <thead>
            <tr>
              <th>Company &amp; Role</th>
              <th>Location &amp; Mode</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Dates</th>
              <th>Compensation</th>
              <th className="th-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => {
              const statusPalette = STATUS_COLORS[app.status] || STATUS_COLORS.Applied;
              const priorityPalette =
                PRIORITY_COLORS[app.priority] || PRIORITY_COLORS.Medium;
              const deadlineInfo = getDeadlineInfo(app.deadline, app.status);
              const isUpdating = updatingStatusId === app._id;

              return (
                <tr key={app._id}>
                  <td>
                    <div className="cell-company-block">
                      <div className="company-avatar" aria-hidden="true">
                        {app.company.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="company-title-row">
                          <strong className="company-name">{app.company}</strong>
                          {app.jobUrl && (
                            <a
                              href={app.jobUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="job-link"
                              title="Open job posting"
                              aria-label={`Open job posting for ${app.company}`}
                            >
                              <ExternalLinkIcon size={13} />
                            </a>
                          )}
                        </div>
                        <div className="role-title">{app.role}</div>
                        {app.notes && (
                          <p className="table-note" title={app.notes}>
                            {app.notes}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="location-cell">
                      <span className="location-text">
                        <MapPinIcon size={13} />
                        <span>{app.location || 'Remote'}</span>
                      </span>
                      <span className="mode-badge">{app.workMode}</span>
                    </div>
                  </td>

                  <td>
                    <select
                      aria-label={`Update status for ${app.company} ${app.role}`}
                      className="inline-status-select"
                      value={app.status}
                      disabled={isUpdating}
                      onChange={(e) => onStatusChange(app._id, e.target.value)}
                      style={{
                        backgroundColor: statusPalette.bg,
                        color: statusPalette.text,
                        borderColor: statusPalette.border,
                      }}
                    >
                      {APPLICATION_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td>
                    <span
                      className="priority-badge"
                      style={{
                        backgroundColor: priorityPalette.bg,
                        color: priorityPalette.text,
                        borderColor: priorityPalette.border,
                      }}
                    >
                      {app.priority}
                    </span>
                  </td>

                  <td>
                    <div className="dates-cell">
                      <span className="date-applied">
                        <CalendarIcon size={13} />
                        <span>Applied {formatDate(app.appliedDate)}</span>
                      </span>
                      {deadlineInfo && (
                        <span className={`deadline-tag tone-${deadlineInfo.tone}`}>
                          {deadlineInfo.label}
                        </span>
                      )}
                    </div>
                  </td>

                  <td>
                    <span className="stipend-text">{app.stipend || '—'}</span>
                  </td>

                  <td className="td-actions">
                    <div className="action-buttons">
                      <button
                        type="button"
                        className="icon-action-btn"
                        onClick={() => onEdit(app)}
                        title="Edit application"
                        aria-label={`Edit ${app.company} ${app.role}`}
                      >
                        <EditIcon size={15} />
                      </button>
                      <button
                        type="button"
                        className="icon-action-btn danger"
                        onClick={() => onDeleteRequest(app)}
                        title="Delete application"
                        aria-label={`Delete ${app.company} ${app.role}`}
                      >
                        <TrashIcon size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards View */}
      <div className="mobile-cards">
        {applications.map((app) => {
          const statusPalette = STATUS_COLORS[app.status] || STATUS_COLORS.Applied;
          const priorityPalette =
            PRIORITY_COLORS[app.priority] || PRIORITY_COLORS.Medium;
          const deadlineInfo = getDeadlineInfo(app.deadline, app.status);
          const isUpdating = updatingStatusId === app._id;

          return (
            <article key={app._id} className="app-card">
              <div className="app-card-top">
                <div className="cell-company-block">
                  <div className="company-avatar" aria-hidden="true">
                    {app.company.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="company-title-row">
                      <strong className="company-name">{app.company}</strong>
                      {app.jobUrl && (
                        <a
                          href={app.jobUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="job-link"
                          aria-label={`Open job posting for ${app.company}`}
                        >
                          <ExternalLinkIcon size={13} />
                        </a>
                      )}
                    </div>
                    <div className="role-title">{app.role}</div>
                  </div>
                </div>

                <span
                  className="priority-badge"
                  style={{
                    backgroundColor: priorityPalette.bg,
                    color: priorityPalette.text,
                    borderColor: priorityPalette.border,
                  }}
                >
                  {app.priority}
                </span>
              </div>

              <div className="app-card-meta">
                <span className="location-text">
                  <MapPinIcon size={13} />
                  <span>
                    {app.location || 'Remote'} · {app.workMode}
                  </span>
                </span>
                <span className="date-applied">
                  <CalendarIcon size={13} />
                  <span>Applied {formatDate(app.appliedDate)}</span>
                </span>
                {app.stipend && <span className="stipend-pill">{app.stipend}</span>}
                {deadlineInfo && (
                  <span className={`deadline-tag tone-${deadlineInfo.tone}`}>
                    {deadlineInfo.label}
                  </span>
                )}
              </div>

              {app.notes && <p className="card-note">{app.notes}</p>}

              <div className="app-card-footer">
                <select
                  aria-label={`Update status for ${app.company} ${app.role}`}
                  className="inline-status-select"
                  value={app.status}
                  disabled={isUpdating}
                  onChange={(e) => onStatusChange(app._id, e.target.value)}
                  style={{
                    backgroundColor: statusPalette.bg,
                    color: statusPalette.text,
                    borderColor: statusPalette.border,
                  }}
                >
                  {APPLICATION_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                <div className="action-buttons">
                  <button
                    type="button"
                    className="btn-secondary btn-sm"
                    onClick={() => onEdit(app)}
                  >
                    <EditIcon size={14} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    className="btn-danger-outline btn-sm"
                    onClick={() => onDeleteRequest(app)}
                  >
                    <TrashIcon size={14} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
