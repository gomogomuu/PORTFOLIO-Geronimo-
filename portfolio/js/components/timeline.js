// SECTION 4: INTERACTIVE TIMELINE
let activeTimeline = 1;

function renderTimeline() {
  const tabsEl = document.getElementById('timeline-tabs');
  tabsEl.innerHTML = timelineData.map((item, idx) => `
    <button onclick="setTimeline(${idx})"
            class="min-w-[140px] lg:min-w-0 text-left border px-4 py-3 transition-all ${idx === activeTimeline ? 'border-white bg-charcoal text-white' : 'border-borderMuted bg-obsidian/50 text-neutral-500 hover:border-borderActive hover:text-neutral-300'}">
      <div class="font-mono text-lg font-bold">${item.year}</div>
      <div class="font-mono text-[10px] tracking-wider uppercase">${item.subtitle}</div>
    </button>
  `).join('');

  const current = timelineData[activeTimeline];
  document.getElementById('timeline-visual').innerHTML = `
    <div class="flex items-center justify-between border-b border-borderMuted pb-3 font-mono text-xs">
      <span class="text-terminal">${current.badge}</span>
      <span class="text-neutral-500">LOG_${current.year}.SH</span>
    </div>
    <pre class="my-auto overflow-x-auto font-mono text-xs leading-relaxed text-neutral-200 bg-obsidian p-4 border border-borderMuted">${current.visualCode}</pre>
    <div class="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
      STATUS: <span class="text-white">${current.visualTitle}</span>
    </div>
  `;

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

function setTimeline(idx) {
  activeTimeline = idx;
  renderTimeline();
}
