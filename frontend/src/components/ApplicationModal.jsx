/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import {
  APPLICATION_STATUSES,
  PRIORITIES,
  WORK_MODES,
} from '../constants/applicationOptions';
import { getTodayInputDate, toInputDate } from '../utils/dateUtils';
import { CloseIcon } from './Icons';

function getInitialFormState(application) {
  if (!application) {
    return {
      company: '',
      role: '',
      location: 'Remote',
      workMode: 'Remote',
      status: 'Applied',
      priority: 'Medium',
      appliedDate: getTodayInputDate(),
      deadline: '',
      stipend: '',
      jobUrl: '',
      contactEmail: '',
      notes: '',
    };
  }

  return {
    company: application.company || '',
    role: application.role || '',
    location: application.location || '',
    workMode: application.workMode || 'Remote',
    status: application.status || 'Applied',
    priority: application.priority || 'Medium',
    appliedDate: toInputDate(application.appliedDate) || getTodayInputDate(),
    deadline: toInputDate(application.deadline),
    stipend: application.stipend || '',
    jobUrl: application.jobUrl || '',
    contactEmail: application.contactEmail || '',
    notes: application.notes || '',
  };
}

export default function ApplicationModal({
  isOpen,
  editingApplication,
  onClose,
  onSubmit,
  submitting,
  serverError,
}) {
  const [form, setForm] = useState(() => getInitialFormState(editingApplication));
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setForm(getInitialFormState(editingApplication));
      setFieldErrors({});
    }
  }, [isOpen, editingApplication]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !submitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, submitting, onClose]);

  if (!isOpen) return null;

  const isEditing = Boolean(editingApplication);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function validateForm() {
    const errors = {};
    if (!form.company.trim()) {
      errors.company = 'Company name is required';
    }
    if (!form.role.trim()) {
      errors.role = 'Role title is required';
    }
    if (!form.appliedDate) {
      errors.appliedDate = 'Applied date is required';
    }
    if (form.jobUrl.trim()) {
      try {
        const url = new URL(form.jobUrl.trim());
        if (url.protocol !== 'http:' && url.protocol !== 'https:') {
          errors.jobUrl = 'URL must start with http:// or https://';
        }
      } catch {
        errors.jobUrl = 'Please enter a valid URL (e.g., https://company.com/jobs)';
      }
    }
    if (form.contactEmail.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.contactEmail.trim())) {
        errors.contactEmail = 'Please enter a valid email address';
      }
    }
    return errors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    onSubmit({
      company: form.company.trim(),
      role: form.role.trim(),
      location: form.location.trim() || 'Remote',
      workMode: form.workMode,
      status: form.status,
      priority: form.priority,
      appliedDate: form.appliedDate,
      deadline: form.deadline || null,
      stipend: form.stipend.trim(),
      jobUrl: form.jobUrl.trim(),
      contactEmail: form.contactEmail.trim(),
      notes: form.notes.trim(),
    });
  }

  return (
    <div
      className="modal-backdrop"
      onClick={() => !submitting && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-card modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 id="modal-title">
              {isEditing ? 'Edit Internship Application' : 'Add Internship Application'}
            </h2>
            <p className="modal-subtitle">
              {isEditing
                ? 'Update details, interview notes, or application progress.'
                : 'Log a new internship opportunity to track your progress.'}
            </p>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close modal"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form" noValidate>
          {serverError && (
            <div className="form-alert" role="alert">
              {serverError}
            </div>
          )}

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="app-company">
                Company Name <span className="required">*</span>
              </label>
              <input
                id="app-company"
                type="text"
                placeholder="e.g., Stripe, Google, Razorpay"
                value={form.company}
                onChange={(e) => handleChange('company', e.target.value)}
                className={fieldErrors.company ? 'input-error' : ''}
                maxLength={120}
                autoFocus
              />
              {fieldErrors.company && (
                <span className="field-error">{fieldErrors.company}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="app-role">
                Role / Position <span className="required">*</span>
              </label>
              <input
                id="app-role"
                type="text"
                placeholder="e.g., Software Engineering Intern"
                value={form.role}
                onChange={(e) => handleChange('role', e.target.value)}
                className={fieldErrors.role ? 'input-error' : ''}
                maxLength={120}
              />
              {fieldErrors.role && (
                <span className="field-error">{fieldErrors.role}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="app-status">Status</label>
              <select
                id="app-status"
                value={form.status}
                onChange={(e) => handleChange('status', e.target.value)}
              >
                {APPLICATION_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="app-priority">Priority</label>
              <select
                id="app-priority"
                value={form.priority}
                onChange={(e) => handleChange('priority', e.target.value)}
              >
                {PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="app-location">Location</label>
              <input
                id="app-location"
                type="text"
                placeholder="e.g., Bengaluru, San Francisco, Remote"
                value={form.location}
                onChange={(e) => handleChange('location', e.target.value)}
                maxLength={120}
              />
            </div>

            <div className="form-field">
              <label htmlFor="app-workmode">Work Mode</label>
              <select
                id="app-workmode"
                value={form.workMode}
                onChange={(e) => handleChange('workMode', e.target.value)}
              >
                {WORK_MODES.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="app-appliedDate">
                Applied Date <span className="required">*</span>
              </label>
              <input
                id="app-appliedDate"
                type="date"
                value={form.appliedDate}
                onChange={(e) => handleChange('appliedDate', e.target.value)}
                className={fieldErrors.appliedDate ? 'input-error' : ''}
              />
              {fieldErrors.appliedDate && (
                <span className="field-error">{fieldErrors.appliedDate}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="app-deadline">Next Deadline (Optional)</label>
              <input
                id="app-deadline"
                type="date"
                value={form.deadline}
                onChange={(e) => handleChange('deadline', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="app-stipend">Stipend / Compensation</label>
              <input
                id="app-stipend"
                type="text"
                placeholder="e.g., ₹40,000/mo or $45/hr"
                value={form.stipend}
                onChange={(e) => handleChange('stipend', e.target.value)}
                maxLength={80}
              />
            </div>

            <div className="form-field">
              <label htmlFor="app-contactEmail">Recruiter / Contact Email</label>
              <input
                id="app-contactEmail"
                type="email"
                placeholder="recruiter@company.com"
                value={form.contactEmail}
                onChange={(e) => handleChange('contactEmail', e.target.value)}
                className={fieldErrors.contactEmail ? 'input-error' : ''}
                maxLength={150}
              />
              {fieldErrors.contactEmail && (
                <span className="field-error">{fieldErrors.contactEmail}</span>
              )}
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="app-jobUrl">Job Posting URL</label>
              <input
                id="app-jobUrl"
                type="url"
                placeholder="https://careers.company.com/internships/123"
                value={form.jobUrl}
                onChange={(e) => handleChange('jobUrl', e.target.value)}
                className={fieldErrors.jobUrl ? 'input-error' : ''}
                maxLength={500}
              />
              {fieldErrors.jobUrl && (
                <span className="field-error">{fieldErrors.jobUrl}</span>
              )}
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="app-notes">Notes</label>
              <textarea
                id="app-notes"
                rows={3}
                placeholder="Referral details, assessment links, interview topics, follow-up reminders..."
                value={form.notes}
                onChange={(e) => handleChange('notes', e.target.value)}
                maxLength={2000}
              />
            </div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting
                ? isEditing
                  ? 'Saving...'
                  : 'Adding...'
                : isEditing
                  ? 'Save Changes'
                  : 'Add Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
