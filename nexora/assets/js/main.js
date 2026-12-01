(() => {
  'use strict';
  const toastEl = document.getElementById('appToast');
  document.querySelectorAll('.needs-validation').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.checkValidity()) { e.stopPropagation(); form.classList.add('was-validated'); return; }
      document.getElementById('toastMsg').textContent = form.dataset.toast || 'Done';
      bootstrap.Toast.getOrCreateInstance(toastEl).show();
      const modal = form.closest('.modal');
      if (modal) bootstrap.Modal.getInstance(modal).hide();
      form.reset(); form.classList.remove('was-validated');
    });
  });
})();
