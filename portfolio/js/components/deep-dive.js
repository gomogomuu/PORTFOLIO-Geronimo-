// SECTION 5: INTERACTIVE SYSTEM DEEP-DIVE
let activeDeepDive = 0;

function renderDeepDive() {
  const tabsEl = document.getElementById('deepdive-tabs');
  tabsEl.innerHTML = deepDiveData.map((item, idx) => `
    <button onclick="setDeepDive(${idx})"
            class="text-left border p-4 transition-all ${idx === activeDeepDive ? 'border-white bg-charcoal' : 'border-borderMuted bg-obsidian/50 hover:border-borderActive'}">
      <div class="flex items-center justify-between">
        <span class="font-display text-sm font-bold ${idx === activeDeepDive ? 'text-white' : 'text-neutral-300'}">${item.title}</span>
        <span class="font-mono text-xs ${idx === activeDeepDive ? 'text-terminal' : 'text-neutral-600'}">0${idx + 1}</span>
      </div>
      <p class="mt-1.5 text-xs leading-relaxed text-neutral-400">${item.desc}</p>
    </button>
  `).join('');

  const current = deepDiveData[activeDeepDive];
  document.getElementById('browser-url').textContent = current.url;
  document.getElementById('browser-canvas').innerHTML = current.uiHTML;
  document.getElementById('browser-callouts').innerHTML = current.callouts.map(c => `
    <div class="border border-borderMuted bg-charcoal/60 p-4">
      <div class="flex items-center gap-2">
        <span class="flex h-5 w-5 items-center justify-center rounded-full bg-terminal font-mono text-[11px] font-bold text-obsidian">${c.num}</span>
        <span class="font-display text-xs font-bold text-white">${c.title}</span>
      </div>
      <p class="mt-2 text-xs leading-relaxed text-neutral-400">${c.text}</p>
    </div>
  `).join('');
}

function setDeepDive(idx) {
  activeDeepDive = idx;
  renderDeepDive();
}
