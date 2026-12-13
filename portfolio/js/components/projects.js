// SECTION 2: PROJECTS CAROUSEL & MODAL SLIDER
let currentProjectIndex = 0;
let currentSlideIndex = 0;

function getVisibleProjects() {
  return projectsData.filter(proj => !proj.hidden);
}

function renderProjects() {
  const carousel = document.getElementById('projects-carousel');
  carousel.innerHTML = '';

  getVisibleProjects().forEach((proj, idx) => {
    const images = proj.images || [];
    const thumb = images[0];
    const thumbSrc = thumb ? thumb.src : '';
    const card = document.createElement('div');
    card.className = 'w-full md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] shrink-0 snap-start border border-borderMuted bg-charcoal p-5 flex flex-col justify-between hover:border-borderActive transition-all cursor-pointer group';
    card.onclick = () => openProjectModal(idx);
    card.innerHTML = `
      <div>
        <div class="flex items-start justify-between gap-3 font-mono text-[11px]">
          <span class="shrink-0 whitespace-nowrap text-neutral-500">${proj.year}</span>
          <span class="text-right text-terminal font-semibold">${proj.tag}</span>
        </div>
        <h3 class="mt-3 font-display text-xl font-bold uppercase text-white group-hover:text-terminal transition-colors">
          ${proj.title}
        </h3>
        <div class="mt-4 border border-borderMuted bg-obsidian overflow-hidden">
          ${thumbSrc ? `
            <div class="relative h-36 w-full overflow-hidden border-b border-borderMuted bg-neutral-900">
              <img src="${thumbSrc}" alt="${thumb && thumb.alt ? thumb.alt : proj.title}" loading="lazy" decoding="async"
                   onerror="this.parentElement.style.display='none'"
                   class="h-full w-full object-cover opacity-85 group-hover:scale-105 group-hover:opacity-100 transition-all duration-300" />
              <span class="absolute bottom-2 right-2 bg-obsidian/90 border border-borderActive px-2 py-0.5 font-mono text-[10px] text-neutral-300">
                ${images.length} SCREENSHOT${images.length > 1 ? 'S' : ''}
              </span>
            </div>
          ` : ''}
          <div class="p-4">
            <p class="text-xs leading-relaxed text-neutral-300">${proj.summary}</p>
            <div class="mt-3 flex flex-wrap gap-1.5">
              ${proj.stack.slice(0, 3).map(s => `<span class="border border-borderMuted bg-charcoal px-2 py-0.5 font-mono text-[10px] text-neutral-400">${s}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>
      <div class="mt-5 border-t border-borderMuted pt-3 flex items-center justify-between font-mono text-[11px] text-neutral-400 group-hover:text-white">
        <span>↗ CLICK TO VIEW SCREENSHOTS &amp; DETAILS</span>
        <span>0${idx + 1}</span>
      </div>
    `;
    carousel.appendChild(card);
  });
}

function scrollProjects(direction) {
  const carousel = document.getElementById('projects-carousel');
  const firstCard = carousel.firstElementChild;
  const step = firstCard ? firstCard.offsetWidth + 20 : 350;
  carousel.scrollBy({ left: direction * step, behavior: 'smooth' });
}

function openProjectModal(index) {
  currentProjectIndex = index;
  currentSlideIndex = 0;
  renderProjectModal();
  openModal('project-modal');
}

function changeProjectSlide(step) {
  const imgs = getVisibleProjects()[currentProjectIndex].images || [];
  if (imgs.length <= 1) return;
  currentSlideIndex = (currentSlideIndex + step + imgs.length) % imgs.length;
  renderProjectModal();
  const lightbox = document.getElementById('certificate-modal');
  if (lightbox && !lightbox.classList.contains('hidden') && lightboxSource === 'project') {
    renderProjectLightbox();
  }
}

function goToProjectSlide(slideIdx) {
  currentSlideIndex = slideIdx;
  renderProjectModal();
  const lightbox = document.getElementById('certificate-modal');
  if (lightbox && !lightbox.classList.contains('hidden') && lightboxSource === 'project') {
    renderProjectLightbox();
  }
}

function openProjectLightbox() {
  const imgs = getVisibleProjects()[currentProjectIndex]?.images || [];
  if (!imgs.length) return;
  lightboxSource = 'project';
  renderProjectLightbox();
  openModal('certificate-modal');
}

function renderProjectLightbox() {
  const p = getVisibleProjects()[currentProjectIndex];
  const imgs = p?.images || [];
  const activeImg = imgs[currentSlideIndex];
  if (!activeImg) return;

  document.getElementById('certificate-modal-content').innerHTML = `
    <div class="border-b border-borderMuted pb-3 pr-24">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="font-mono text-[11px] uppercase tracking-widest text-terminal">${p.tag} // ${p.year}</span>
        ${imgs.length > 1 ? `<span class="font-mono text-[11px] text-neutral-500">${currentSlideIndex + 1} / ${imgs.length}</span>` : ''}
      </div>
      <h3 class="mt-1 font-display text-xl font-bold uppercase text-white">${p.title}</h3>
    </div>
    <div class="relative mt-4 border border-borderActive bg-obsidian p-2">
      <img src="${activeImg.src}" alt="${activeImg.alt || p.title + ' screenshot ' + (currentSlideIndex + 1)}"
           onerror="handleModalImageError(this, '${activeImg.src}')"
           class="mx-auto max-h-[72vh] w-full object-contain" />
      ${imgs.length > 1 ? `
        <button onclick="changeProjectSlide(-1)" aria-label="Previous image"
                class="absolute left-2 top-1/2 -translate-y-1/2 border border-borderActive bg-obsidian/90 px-3 py-2 font-mono text-lg text-white transition-colors hover:border-white hover:text-terminal">‹</button>
        <button onclick="changeProjectSlide(1)" aria-label="Next image"
                class="absolute right-2 top-1/2 -translate-y-1/2 border border-borderActive bg-obsidian/90 px-3 py-2 font-mono text-lg text-white transition-colors hover:border-white hover:text-terminal">›</button>
      ` : ''}
    </div>
    <div class="mt-3 flex flex-wrap items-center justify-between gap-2">
      <p class="font-mono text-[11px] text-neutral-400">${activeImg.caption || ''}</p>
      ${imgs.length > 1 ? `
        <div class="flex items-center gap-1.5">
          ${imgs.map((_, i) => `
            <button onclick="goToProjectSlide(${i})" aria-label="Slide ${i + 1}"
                    class="h-2 w-2 border ${i === currentSlideIndex ? 'border-terminal bg-terminal' : 'border-neutral-600 bg-transparent hover:border-neutral-400'}"></button>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

function handleModalImageError(imgEl, src) {
  const placeholder = document.createElement('div');
  placeholder.className = 'p-6 text-center font-mono text-xs text-neutral-500';
  placeholder.textContent = `[Image not available: ${src}]`;
  imgEl.replaceWith(placeholder);
}

function renderProjectModal() {
  const p = getVisibleProjects()[currentProjectIndex];
  const imgs = p.images || [];
  const activeImg = imgs[currentSlideIndex];

  const sliderHTML = imgs.length > 0 ? `
    <div class="mt-5 border border-borderActive bg-obsidian">
      <div class="relative aspect-video w-full overflow-hidden bg-neutral-950 flex items-center justify-center group">
        <img src="${activeImg.src}" alt="${activeImg.alt || p.title + ' screenshot ' + (currentSlideIndex + 1)}"
             onclick="openProjectLightbox()"
             onerror="handleModalImageError(this, '${activeImg.src}')"
             class="h-full w-full cursor-zoom-in object-contain" />
        <button onclick="openProjectLightbox()" aria-label="Enlarge screenshot"
                class="absolute top-2.5 right-2.5 border border-borderActive bg-obsidian/90 px-2 py-1 font-mono text-[10px] text-neutral-300 transition-colors hover:border-terminal hover:text-terminal">
          ZOOM ↗
        </button>
        ${imgs.length > 1 ? `
          <button onclick="changeProjectSlide(-1)" aria-label="Previous image"
                  class="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center border border-borderActive bg-obsidian/90 font-mono text-sm text-white hover:border-terminal hover:text-terminal transition-colors">
            ←
          </button>
          <button onclick="changeProjectSlide(1)" aria-label="Next image"
                  class="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center border border-borderActive bg-obsidian/90 font-mono text-sm text-white hover:border-terminal hover:text-terminal transition-colors">
            →
          </button>
        ` : ''}
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 border-t border-borderMuted bg-charcoal/80 px-4 py-2.5">
        <span class="font-mono text-[11px] text-neutral-300">${activeImg.caption || ''}</span>
        ${imgs.length > 1 ? `
          <div class="flex items-center gap-1.5">
            ${imgs.map((_, i) => `
              <button onclick="goToProjectSlide(${i})" aria-label="Slide ${i + 1}"
                      class="h-2 transition-all ${i === currentSlideIndex ? 'w-5 bg-terminal' : 'w-2 bg-neutral-600 hover:bg-neutral-400'}">
              </button>
            `).join('')}
          </div>
        ` : ''}
      </div>
    </div>
  ` : '';

  document.getElementById('project-modal-content').innerHTML = `
    <div class="pr-24">
      <span class="font-mono text-xs uppercase tracking-widest text-terminal">${p.tag} // ${p.year}</span>
      <h3 class="mt-1 font-display text-2xl font-bold uppercase text-white">${p.title}</h3>
      <p class="mt-1 font-mono text-[11px] uppercase tracking-wider text-neutral-400">ROLE: ${p.role || 'SOLO END-TO-END ENGINEER (IDEATION → MVP)'}</p>
    </div>
    ${sliderHTML}
    <div class="mt-5 space-y-4 text-sm">
      <div>
        <div class="font-mono text-xs uppercase text-neutral-500">THE PROBLEM</div>
        <p class="mt-1 text-neutral-300">${p.problem}</p>
      </div>
      <div>
        <div class="font-mono text-xs uppercase text-neutral-500">ENGINEERING SOLUTION</div>
        <p class="mt-1 text-neutral-300">${p.solution}</p>
      </div>
      <div>
        <div class="font-mono text-xs uppercase text-neutral-500">VERIFIED OUTCOME</div>
        <p class="mt-1 font-mono text-xs text-terminal">${p.metric}</p>
      </div>
      <div>
        <div class="font-mono text-xs uppercase text-neutral-500">TECH STACK</div>
        <div class="mt-2 flex flex-wrap gap-2">
          ${p.stack.map(s => `<span class="border border-borderActive bg-obsidian px-2.5 py-1 font-mono text-xs text-white">${s}</span>`).join('')}
        </div>
      </div>
    </div>
    <div class="mt-6 border-t border-borderMuted pt-4 flex flex-wrap justify-end gap-3">
      ${p.paperUrl ? `
        <a href="${p.paperUrl}" target="_blank" rel="noopener noreferrer"
           class="border border-terminal/40 bg-terminal/10 px-4 py-2 font-mono text-xs font-bold uppercase text-terminal hover:bg-terminal hover:text-obsidian transition-colors">
          READ PAPER (PDF) ↗
        </a>
      ` : ''}
      <a href="${p.githubUrl || 'https://github.com/gomogomuu'}" target="_blank" rel="noopener noreferrer"
         class="bg-white px-4 py-2 font-mono text-xs font-bold uppercase text-obsidian hover:bg-neutral-200">
        EXPLORE ON GITHUB ↗
      </a>
    </div>
  `;
}
