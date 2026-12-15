// Only override the compact state. Expansion and disposal restore upstream styles.
window.__ModuleLoader__.load({
  id: 'dsh-dock-slim',
  factory() {
    // Unknown markup and drafts keep their native controls. Keep the toggle in
    // the tab order: focus-within restores its visible, full-sized layout.
    const bar = '.timeline-dock-bar[data-status]:has(.timeline-progress):has(.timeline-dock-toggle):not(:has(.timeline-dock-remove))'
    const compact = `.timeline-dock > ${bar}:not(:focus-within)`
    const rules = selector => `
      ${selector} { height: var(--dock-slim-hit, 24px); padding: 0; gap: 0; box-shadow: none; }
      ${selector}::before { background: transparent; backdrop-filter: none; }
      ${selector} :is(.timeline-dock-title, .timeline-dock-percent, .timeline-dock-toggle) {
        position: absolute; opacity: 0; pointer-events: none;
      }
      ${selector} .timeline-progress { height: 3px; border: 0; }
    `
    const css = `
      .timeline-dock:has(> .timeline-dock-bar[data-status=done] .timeline-progress):has(.timeline-dock-toggle):not(:has(.timeline-dock-remove)) { display: none; }
      @media (hover: hover) { ${rules(compact + ':not(:hover)')} }
      @media (hover: none) { ${rules(compact)} }
      @media (any-pointer: coarse) {
        .timeline-dock { --dock-slim-hit: 44px; }
        .timeline-dock > ${bar} { min-height: 44px; }
      }
    `
    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.effect(() => {
          const style = document.createElement('style')
          style.dataset.dshDockSlim = ''
          style.textContent = css
          document.head.append(style)
          return () => style.remove()
        }, 'dock-slim: stylesheet')
      },
    }
  },
})
