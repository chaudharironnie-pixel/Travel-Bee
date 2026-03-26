// Custom Alert System
export const showAlert = (message, type = 'info') => {
  const alertContainer = document.createElement('div');
  alertContainer.className = `custom-alert custom-alert-${type}`;
  
  const icon = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  }[type];
  
  alertContainer.innerHTML = `
    <div class="custom-alert-icon">${icon}</div>
    <div class="custom-alert-message">${message}</div>
  `;
  
  document.body.appendChild(alertContainer);
  
  setTimeout(() => alertContainer.classList.add('show'), 10);
  
  setTimeout(() => {
    alertContainer.classList.remove('show');
    setTimeout(() => alertContainer.remove(), 300);
  }, 3000);
};

export const showConfirm = (message) => {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'custom-confirm-overlay';
    
    const modal = document.createElement('div');
    modal.className = 'custom-confirm-modal';
    modal.innerHTML = `
      <div class="custom-confirm-icon">⚠</div>
      <div class="custom-confirm-message">${message}</div>
      <div class="custom-confirm-buttons">
        <button class="custom-confirm-btn custom-confirm-cancel">Cancel</button>
        <button class="custom-confirm-btn custom-confirm-ok">Confirm</button>
      </div>
    `;
    
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    
    setTimeout(() => overlay.classList.add('show'), 10);
    
    const handleResponse = (result) => {
      overlay.classList.remove('show');
      setTimeout(() => overlay.remove(), 300);
      resolve(result);
    };
    
    modal.querySelector('.custom-confirm-cancel').onclick = () => handleResponse(false);
    modal.querySelector('.custom-confirm-ok').onclick = () => handleResponse(true);
    overlay.onclick = (e) => {
      if (e.target === overlay) handleResponse(false);
    };
  });
};
