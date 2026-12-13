// SECTION 4: INTERACTIVE TIMELINE
let activeTimeline = 1;
let timelineSlide = 0;

function getTimelineMediaImages(media) {
  if (!media) return [];
  if (Array.isArray(media.images)) return media.images;
  if (media.src) {
    return [{ src: media.src, alt: media.alt, caption: media.caption }];
  }
  return [];
}

function renderTimeline() {
  const tabsEl = document.getElementById('timeline-tabs');
  tabsEl.innerHTML = timelineData.map((item, idx) => `
    <button onclick="setTimeline(${idx})"
            class="min-w-[140px] lg:min-w-0 text-left border px-4 py-3 transition-all ${idx === activeTimeline ? 'border-white bg-charcoal text-white' : 'border-borderMuted bg-obsidian/50 text-neutral-500 hover:border-borderActive hover:text-neutral-300'}">
      <div class="font-mono text-lg font-bold">${item.year}</div>
      <div class="font-mono text-[10px] tracking-wider uppercase">${item.subtitle}</div>
    </button>
  `).join('');

  renderTimelineVisual();

  const current = timelineData[activeTimeline];
  document.getElementById('timeline-narrative').innerHTML = `
    <div>
      <span class="font-mono text-[11px] uppercase tracking-widest text-neutral-500">THE STORY</span>
      <h3 class="mt-3 font-display text-xl font-bold uppercase leading-snug text-white">
        ${current.heading}
      </h3>
      <p class="mt-4 text-sm leading-relaxed text-neutral-400">
        ${current.body}
      </p>
    </div>
    <div class="mt-6 border-t border-borderMuted pt-3 font-mono text-xs text-terminal">
      ✓ Verified Milestone (${current.year})
    </div>
  `;
}

function renderTimelineVisual() {
  const current = timelineData[activeTimeline];
  const images = getTimelineMediaImages(current.media);

  if (timelineSlide >= images.length) {
    timelineSlide = Math.max(0, images.length - 1);
  }
  const active = images[timelineSlide];

  document.getElementById('timeline-visual').innerHTML = `
    <div class="flex items-center justify-between border-b border-borderMuted pb-3 font-mono text-xs">
      <span class="text-terminal">${current.badge}</span>
      <span class="text-neutral-500">LOG_${current.year}.SH</span>
    </div>
    ${active ? `
      <div class="relative my-3 flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden border border-borderMuted ${current.media.frame === 'light' ? 'bg-white' : 'bg-obsidian'} p-1">
        <button onclick="openTimelineMedia()" aria-label="View ${current.media.title}"
                class="group relative flex h-full w-full items-center justify-center overflow-hidden">
          <img src="${active.src}" alt="${active.alt || current.media.title}" loading="lazy"
               class="h-full w-full object-contain" />
          <span class="absolute bottom-0 right-0 border-t border-l border-borderActive bg-obsidian/90 px-2 py-1 font-mono text-[10px] text-neutral-300 transition-colors group-hover:text-terminal">
            ${current.media.action || 'VIEW ↗'}
          </span>
        </button>
        ${images.length > 1 ? `
          <span class="pointer-events-none absolute left-2 top-2 border border-borderActive bg-obsidian/90 px-1.5 py-0.5 font-mono text-[10px] text-neutral-300">
            ${timelineSlide + 1} / ${images.length}
          </span>
          <button onclick="changeTimelineSlide(-1)" aria-label="Previous image"
                  class="absolute left-2 top-1/2 z-10 -translate-y-1/2 border border-borderActive bg-obsidian/90 px-2 py-1 font-mono text-sm text-neutral-300 transition-colors hover:border-white hover:text-terminal">‹</button>
          <button onclick="changeTimelineSlide(1)" aria-label="Next image"
                  class="absolute right-2 top-1/2 z-10 -translate-y-1/2 border border-borderActive bg-obsidian/90 px-2 py-1 font-mono text-sm text-neutral-300 transition-colors hover:border-white hover:text-terminal">›</button>
        ` : ''}
      </div>
    ` : `
      <pre class="my-auto overflow-x-auto font-mono text-xs leading-relaxed text-neutral-200 bg-obsidian p-4 border border-borderMuted">${current.visualCode}</pre>
    `}
    <div class="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
      STATUS: <span class="text-white">${current.visualTitle}</span>
    </div>
  `;
}

function changeTimelineSlide(delta) {
  const images = getTimelineMediaImages(timelineData[activeTimeline]?.media);
  if (images.length < 2) return;

  timelineSlide = (timelineSlide + delta + images.length) % images.length;
  renderTimelineVisual();

  const modal = document.getElementById('certificate-modal');
  if (modal && !modal.classList.contains('hidden')) {
    renderTimelineModal();
  }
}

function jumpTimelineSlide(idx) {
  const images = getTimelineMediaImages(timelineData[activeTimeline]?.media);
  if (idx < 0 || idx >= images.length) return;

  timelineSlide = idx;
  renderTimelineVisual();

  const modal = document.getElementById('certificate-modal');
  if (modal && !modal.classList.contains('hidden')) {
    renderTimelineModal();
  }
}

function openTimelineMedia() {
  const media = timelineData[activeTimeline]?.media;
  const images = getTimelineMediaImages(media);
  if (!images.length) return;

  lightboxSource = 'timeline';
  if (timelineSlide >= images.length) timelineSlide = 0;
  renderTimelineModal();
  openModal('certificate-modal');
}

function renderTimelineModal() {
  const item = timelineData[activeTimeline];
  const media = item.media;
  const images = getTimelineMediaImages(media);
  const active = images[timelineSlide];
  if (!active) return;

  document.getElementById('certificate-modal-content').innerHTML = `
    <div class="border-b border-borderMuted pb-3 pr-24">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="font-mono text-[11px] uppercase tracking-widest text-terminal">VERIFIED MILESTONE // ${item.year}</span>
        ${images.length > 1 ? `<span class="font-mono text-[11px] text-neutral-500">${timelineSlide + 1} / ${images.length}</span>` : ''}
      </div>
      <h3 class="mt-1 font-display text-xl font-bold uppercase text-white">${media.title}</h3>
    </div>
    <div class="relative mt-4 border border-borderActive ${media.frame === 'light' ? 'bg-white' : 'bg-obsidian'} p-2">
      <img src="${active.src}" alt="${active.alt || media.title}" class="mx-auto max-h-[68vh] w-full object-contain" />
      ${images.length > 1 ? `
        <button onclick="changeTimelineSlide(-1)" aria-label="Previous image"
                class="absolute left-2 top-1/2 -translate-y-1/2 border border-borderActive bg-obsidian/90 px-3 py-2 font-mono text-lg text-white transition-colors hover:border-white hover:text-terminal">‹</button>
        <button onclick="changeTimelineSlide(1)" aria-label="Next image"
                class="absolute right-2 top-1/2 -translate-y-1/2 border border-borderActive bg-obsidian/90 px-3 py-2 font-mono text-lg text-white transition-colors hover:border-white hover:text-terminal">›</button>
      ` : ''}
    </div>
    <div class="mt-3 flex flex-wrap items-center justify-between gap-2">
      <p class="font-mono text-[11px] text-neutral-400">${active.caption || media.caption || ''}</p>
      ${images.length > 1 ? `
        <div class="flex items-center gap-1.5">
          ${images.map((img, i) => `
            <button onclick="jumpTimelineSlide(${i})" aria-label="Slide ${i + 1}"
                    class="h-2 w-2 border ${i === timelineSlide ? 'border-terminal bg-terminal' : 'border-neutral-600 bg-transparent hover:border-neutral-400'}"></button>
          `).join('')}
        </div>
      ` : ''}
    </div>
    ${images.length > 1 && media.caption ? `<p class="mt-1 font-mono text-[10px] text-neutral-500">${media.caption}</p>` : ''}
  `;
}

function setTimeline(idx) {
  activeTimeline = idx;
  timelineSlide = 0;
  renderTimeline();
}
