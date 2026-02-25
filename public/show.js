document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.delete-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      const ok = confirm('Are you sure you want to delete this post?');
      if (!ok) e.preventDefault();
    });
  });

  const editToggle = document.getElementById('edit-toggle');
  const editForm = document.getElementById('edit-form');
  const cancelBtn = document.getElementById('cancel-edit');

  if (editToggle && editForm) {
    editToggle.addEventListener('click', () => {
      const isHidden = getComputedStyle(editForm).display === 'none';
      editForm.style.display = isHidden ? 'block' : 'none';

      if (isHidden) editForm.scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (cancelBtn && editForm) {
    cancelBtn.addEventListener('click', () => {
      editForm.style.display = 'none';
    });
  }
});
