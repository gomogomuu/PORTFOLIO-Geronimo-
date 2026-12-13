// MODAL & UTILITY CONTROLS
function openModal(id) {
  const el = document.getElementById(id);
  el.classList.remove('hidden');
  el.classList.add('flex');
}

function closeModal(id) {
  const el = document.getElementById(id);
  el.classList.add('hidden');
  el.classList.remove('flex');
}

function showCopiedFeedback() {
  const btn = document.getElementById('copy-email-btn');
  btn.textContent = 'COPIED ✓';
  btn.classList.add('border-terminal', 'text-terminal');
  setTimeout(() => {
    btn.textContent = 'COPY EMAIL';
    btn.classList.remove('border-terminal', 'text-terminal');
  }, 2000);
}

function copyEmail() {
  const email = 'geronimo.cesario1@gmail.com';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email)
      .then(showCopiedFeedback)
      .catch(() => fallbackCopyEmail(email));
  } else {
    fallbackCopyEmail(email);
  }
}

function fallbackCopyEmail(email) {
  const textarea = document.createElement('textarea');
  textarea.value = email;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    showCopiedFeedback();
  } finally {
    document.body.removeChild(textarea);
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal('project-modal');
    closeModal('cv-modal');
    closeModal('certificate-modal');
    return;
  }

  const projectModal = document.getElementById('project-modal');
  if (projectModal && !projectModal.classList.contains('hidden')) {
    if (e.key === 'ArrowLeft') changeProjectSlide(-1);
    if (e.key === 'ArrowRight') changeProjectSlide(1);
  }

  const certificateModal = document.getElementById('certificate-modal');
  if (certificateModal && !certificateModal.classList.contains('hidden')) {
    if (e.key === 'ArrowLeft') changeTimelineSlide(-1);
    if (e.key === 'ArrowRight') changeTimelineSlide(1);
  }
});
