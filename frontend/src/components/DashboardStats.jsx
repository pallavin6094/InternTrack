/* eslint-disable react/prop-types */
import { APPLICATION_STATUSES, STATUS_COLORS } from '../constants/applicationOptions';
import { formatDate } from '../utils/dateUtils';
import { CalendarIcon } from './Icons';

export default function DashboardStats({ stats, activeStatusFilter, onSelectStatus, loading }) {
  const total = stats?.total ?? 0;
  const activeCount = stats?.activeCount ?? 0;
  const responseRate = stats?.responseRate ?? 0;
  const offerRate = stats?.offerRate ?? 0;
  const byStatus = stats?.byStatus ?? {};
  const upcomingDeadlines = stats?.upcomingDeadlines ?? [];

  const kpiCards = [
    {
      label: 'Total Applications',
      value: total,
      hint: 'All tracked internships',
      accent: '#4f46e5',
    },
    {
      label: 'Active Pipeline',
      value: activeCount,
      hint: 'Applied, Screening & Interviewing',
      accent: '#0284c7',
    },
    {
      label: 'Interviewing',
      value: byStatus.Interviewing ?? 0,
      hint: `${responseRate}% moved past initial review`,
      accent: '#d97706',
    },
    {
      label: 'Offers Received',
      value: byStatus.Offer ?? 0,
      hint: `${offerRate}% overall offer rate`,
      accent: '#059669',
    },
  ];

  return (
    <section className="dashboard-section" aria-label="Application statistics">
      <div className="kpi-grid">
        {kpiCards.map((card) => (
          <article key={card.label} className="kpi-card">
            <div className="kpi-accent" style={{ backgroundColor: card.accent }} />
            <div className="kpi-content">
              <span className="kpi-label">{card.label}</span>
              <strong className="kpi-value">{loading && !stats ? '—' : card.value}</strong>
              <span className="kpi-hint">{card.hint}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="dashboard-panels">
        <div className="panel pipeline-panel">
          <div className="panel-header">
            <div>
              <h2>Pipeline Breakdown</h2>
              <p>Click any status pill to filter applications</p>
            </div>
            {activeStatusFilter !== 'All' && (
              <button
                type="button"
                className="text-btn"
                onClick={() => onSelectStatus('All')}
              >
                Show all
              </button>
            )}
          </div>

          <div className="progress-track" aria-hidden="true">
            {total === 0 ? (
              <div className="progress-empty" />
            ) : (
              APPLICATION_STATUSES.map((status) => {
                const count = byStatus[status] ?? 0;
                if (!count) return null;
                const widthPercent = (count / total) * 100;
                return (
                  <div
                    key={status}
                    className="progress-segment"
                    style={{
                      width: `${widthPercent}%`,
                      backgroundColor: STATUS_COLORS[status].bar,
                    }}
                    title={`${status}: ${count}`}
                  />
                );
              })
            )}
          </div>

          <div className="status-pills-grid">
            {APPLICATION_STATUSES.map((status) => {
              const count = byStatus[status] ?? 0;
              const isSelected = activeStatusFilter === status;
              const palette = STATUS_COLORS[status];

              return (
                <button
                  key={status}
                  type="button"
                  className={`status-pill-btn ${isSelected ? 'selected' : ''}`}
                  onClick={() => onSelectStatus(isSelected ? 'All' : status)}
                  style={{
                    '--pill-bg': palette.bg,
                    '--pill-text': palette.text,
                    '--pill-border': palette.border,
                    '--pill-dot': palette.bar,
                  }}
                >
                  <span className="pill-left">
                    <span className="pill-dot" />
                    <span>{status}</span>
                  </span>
                  <span className="pill-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="panel deadlines-panel">
          <div className="panel-header">
            <div>
              <h2>Upcoming Deadlines</h2>
              <p>Active applications with scheduled dates</p>
            </div>
          </div>

          {upcomingDeadlines.length === 0 ? (
            <div className="panel-empty">
              <CalendarIcon size={20} />
              <p>No upcoming deadlines on active applications.</p>
            </div>
          ) : (
            <ul className="deadline-list">
              {upcomingDeadlines.map((item) => (
                <li key={item._id} className="deadline-item">
                  <div className="deadline-main">
                    <strong className="deadline-company">{item.company}</strong>
                    <span className="deadline-role">{item.role}</span>
                  </div>
                  <span className="deadline-date">{formatDate(item.deadline)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
