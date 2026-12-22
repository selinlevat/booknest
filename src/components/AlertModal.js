import React from 'react';

function AlertModal({ alertData, onClose }) {
  if (!alertData) return null;

  const { type = 'info', title, message, onConfirm } = alertData;

  const badgeLabels = {
    success: 'Başarılı İşlem',
    warning: 'Dikkat / Uyarı',
    error: 'İşlem Engellendi',
    confirm: 'Onay Gerekiyor',
    info: 'Bilgilendirme',
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className={`modal-card modal-${type}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className={`modal-badge badge-${type}`}>{badgeLabels[type] || 'Bildirim'}</span>
          <button className="modal-close-x" onClick={onClose} aria-label="Kapat">
            ×
          </button>
        </div>

        <h3 className="modal-title">{title}</h3>
        <p className="modal-message">{message}</p>

        <div className="modal-actions">
          {type === 'confirm' ? (
            <>
              <button className="btn btn-secondary" onClick={onClose}>
                Vazgeç
              </button>
              <button
                className="btn btn-danger"
                onClick={() => {
                  onConfirm();
                  onClose();
                }}
              >
                Evet, Onayla
              </button>
            </>
          ) : (
            <button className="btn btn-primary" onClick={onClose}>
              Anladım
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default AlertModal;