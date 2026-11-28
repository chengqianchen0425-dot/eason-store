(() => {
  const rows = [...document.querySelectorAll('.row')];
  const filters = [...document.querySelectorAll('.filter')];
  const note = document.getElementById('listNote');

  const apply = (cat) => {
    let shown = 0;
    rows.forEach((row) => {
      const match = cat === 'all' || row.dataset.cat === cat;
      row.hidden = !match;
      if (match) shown += 1;
    });
    filters.forEach((b) => {
      const on = b.dataset.filter === cat;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    if (note) {
      note.textContent = cat === 'all'
        ? '10 个站 · 5 个在线 · 1 个迁移中 · 1 个测试 · 3 个内部'
        : `当前显示 ${shown} 个站 · 共 10 个`;
    }
  };

  filters.forEach((btn) => {
    btn.addEventListener('click', () => apply(btn.dataset.filter));
  });

  document.querySelectorAll('[data-jump]').forEach((shelf) => {
    shelf.addEventListener('click', () => apply(shelf.dataset.jump));
  });

  const random = document.getElementById('random');
  if (random) {
    random.addEventListener('click', () => {
      const live = rows.filter((r) => r.dataset.live === 'true' && r.tagName === 'A');
      if (!live.length) return;
      const pick = live[Math.floor(Math.random() * live.length)];
      window.open(pick.href, '_blank', 'noopener');
    });
  }
})();
