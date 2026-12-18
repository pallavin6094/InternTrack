/* eslint-disable react/prop-types */
import { useEffect } from 'react';
import { CloseIcon } from './Icons';

export default function ConfirmDialog({
  application,
  deleting,
  onCancel,
  onConfirm,
}) {
  useEffect(() => {
    if (!application) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !deleting) {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [application, deleting, onCancel]);

  if (!application) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={() => !deleting && onCancel()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-delete-title"
    >
      <div className="modal-card modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="confirm-delete-title">Delete Application</h2>
          <button
            type="button"
            className="icon-btn"
            onClick={onCancel}
            disabled={deleting}
            aria-label="Close dialog"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="confirm-body">
          <p>
            Are you sure you want to remove your{' '}
            <strong>{application.role}</strong> application at{' '}
            <strong>{application.company}</strong>? This action cannot be undone.
          </p>
        </div>

        <div className="modal-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancel}
            disabled={deleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn-danger"
            onClick={onConfirm}
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete Application'}
          </button>
        </div>
      </div>
    </div>
  );
}
