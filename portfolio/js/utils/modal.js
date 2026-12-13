// MODAL & UTILITY CONTROLS
let lightboxSource = 'timeline';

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
  const certificateModal = document.getElementById('certificate-modal');
  const projectModal = document.getElementById('project-modal');
  const cvModal = document.getElementById('cv-modal');
  const isCertOpen = certificateModal && !certificateModal.classList.contains('hidden');
  const isProjectOpen = projectModal && !projectModal.classList.contains('hidden');

  if (e.key === 'Escape') {
    if (isCertOpen) {
      closeModal('certificate-modal');
      return;
    }
    if (isProjectOpen) closeModal('project-modal');
    if (cvModal && !cvModal.classList.contains('hidden')) closeModal('cv-modal');
    return;
  }

  if (isCertOpen) {
    if (e.key === 'ArrowLeft') {
      lightboxSource === 'project' ? changeProjectSlide(-1) : changeTimelineSlide(-1);
    }
    if (e.key === 'ArrowRight') {
      lightboxSource === 'project' ? changeProjectSlide(1) : changeTimelineSlide(1);
    }
    return;
  }

  if (isProjectOpen) {
    if (e.key === 'ArrowLeft') changeProjectSlide(-1);
    if (e.key === 'ArrowRight') changeProjectSlide(1);
  }
});
