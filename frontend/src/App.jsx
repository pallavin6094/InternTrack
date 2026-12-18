import { useCallback, useEffect, useRef, useState } from 'react';
import ApplicationList from './components/ApplicationList';
import ApplicationModal from './components/ApplicationModal';
import ConfirmDialog from './components/ConfirmDialog';
import DashboardStats from './components/DashboardStats';
import FilterBar from './components/FilterBar';
import { BriefcaseIcon, PlusIcon, RefreshIcon } from './components/Icons';
import {
  createApplication,
  deleteApplication,
  fetchApplications,
  fetchStats,
  updateApplication,
  updateApplicationStatus,
} from './services/api';
import './App.css';

const DEFAULT_FILTERS = {
  search: '',
  status: 'All',
  workMode: 'All',
  priority: 'All',
  sort: 'newest',
};

export default function App() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const [loadingApps, setLoadingApps] = useState(true);
  const [loadingStats, setLoadingStats] = useState(true);
  const [apiError, setApiError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [modalError, setModalError] = useState('');

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [updatingStatusId, setUpdatingStatusId] = useState(null);

  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message, type = 'success') => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ message, type });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3500);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search);
    }, 250);
    return () => clearTimeout(timer);
  }, [filters.search]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const loadStats = useCallback(async () => {
    setLoadingStats(true);
    try {
      const response = await fetchStats();
      setStats(response.data);
    } catch (err) {
      setApiError((prev) => prev || err.message);
    } finally {
      setLoadingStats(false);
    }
  }, []);

  const loadApplications = useCallback(async () => {
    setLoadingApps(true);
    setApiError('');
    try {
      const response = await fetchApplications({
        ...filters,
        search: debouncedSearch,
      });
      setApplications(response.data || []);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoadingApps(false);
    }
  }, [debouncedSearch, filters]);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  function handleRefreshAll() {
    loadApplications();
    loadStats();
  }

  function handleFilterChange(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  function handleResetFilters() {
    setFilters(DEFAULT_FILTERS);
    setDebouncedSearch('');
  }

  function handleOpenCreate() {
    setEditingApplication(null);
    setModalError('');
    setModalOpen(true);
  }

  function handleOpenEdit(application) {
    setEditingApplication(application);
    setModalError('');
    setModalOpen(true);
  }

  function handleCloseModal() {
    if (submitting) return;
    setModalOpen(false);
    setEditingApplication(null);
    setModalError('');
  }

  async function handleSaveApplication(payload) {
    setSubmitting(true);
    setModalError('');
    try {
      if (editingApplication) {
        await updateApplication(editingApplication._id, payload);
        showToast(`Updated ${payload.company} (${payload.role})`);
      } else {
        await createApplication(payload);
        showToast(`Added ${payload.company} (${payload.role})`);
      }
      setModalOpen(false);
      setEditingApplication(null);
      await Promise.all([loadApplications(), loadStats()]);
    } catch (err) {
      setModalError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleStatusChange(id, nextStatus) {
    setUpdatingStatusId(id);
    try {
      await updateApplicationStatus(id, nextStatus);
      showToast(`Status updated to ${nextStatus}`);
      await Promise.all([loadApplications(), loadStats()]);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setUpdatingStatusId(null);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteApplication(deleteTarget._id);
      showToast(`Removed ${deleteTarget.company} application`);
      setDeleteTarget(null);
      await Promise.all([loadApplications(), loadStats()]);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setDeleting(false);
    }
  }

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.status !== 'All' ||
    filters.workMode !== 'All' ||
    filters.priority !== 'All';

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              <BriefcaseIcon size={20} />
            </div>
            <div>
              <h1 className="brand-title">InternTrack</h1>
              <p className="brand-subtitle">Internship Application Tracker</p>
            </div>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={handleRefreshAll}
              disabled={loadingApps || loadingStats}
              title="Refresh data"
            >
              <RefreshIcon size={15} />
              <span className="hide-xs">Refresh</span>
            </button>
            <button type="button" className="btn-primary" onClick={handleOpenCreate}>
              <PlusIcon size={16} />
              <span>Add Application</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container main-content">
        {apiError && (
          <div className="error-banner" role="alert">
            <div>
              <strong>Connection Issue:</strong> {apiError}
            </div>
            <button type="button" className="btn-secondary btn-sm" onClick={handleRefreshAll}>
              Retry
            </button>
          </div>
        )}

        <DashboardStats
          stats={stats}
          activeStatusFilter={filters.status}
          onSelectStatus={(status) => handleFilterChange('status', status)}
          loading={loadingStats}
        />

        <FilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
          onResetFilters={handleResetFilters}
          resultCount={applications.length}
        />

        <ApplicationList
          applications={applications}
          loading={loadingApps}
          hasFilters={hasActiveFilters}
          updatingStatusId={updatingStatusId}
          onStatusChange={handleStatusChange}
          onEdit={handleOpenEdit}
          onDeleteRequest={setDeleteTarget}
          onOpenCreate={handleOpenCreate}
          onResetFilters={handleResetFilters}
        />
      </main>

      <ApplicationModal
        isOpen={modalOpen}
        editingApplication={editingApplication}
        onClose={handleCloseModal}
        onSubmit={handleSaveApplication}
        submitting={submitting}
        serverError={modalError}
      />

      <ConfirmDialog
        application={deleteTarget}
        deleting={deleting}
        onCancel={() => !deleting && setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />

      {toast && (
        <div
          className={`toast ${toast.type === 'error' ? 'toast-error' : 'toast-success'}`}
          role="status"
          aria-live="polite"
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}
