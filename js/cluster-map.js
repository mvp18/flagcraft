/* ==========================================================================
   FlagCraft — Interactive 2D t-SNE Flag Similarity Cluster Map
   - Smooth CSS animated transitions between 3 real t-SNE lenses:
     Color + Shape, Color Palette Only, and Shape & Layout Only
   - Fisheye hover magnification + glowing SVG tethers to top 4 nearest neighbors
   - Word-cloud-style sizing (Uniform / My Mastery / My Mistakes)
   - Live search spotlight, Family highlight chips, and Zoom controls
   ========================================================================== */

window.FlagCraft = window.FlagCraft || {};

(function () {
  const mapState = {
    lens: 'combined',     // 'combined' | 'color' | 'shape'
    style: 'flags',       // 'flags' | 'dots'
    sizeBy: 'uniform',    // 'uniform' | 'mastery' | 'mistakes'
    activeFamily: null,   // null or familyId
    hoveredCode: null,
    pinnedCode: 'mx',     // Default featured example (Mexico <-> Italy!)
    zoom: 1.0
  };

  function getNodeScale(code, getMastery, getStats) {
    if (mapState.sizeBy === 'mastery') {
      const m = getMastery(code);
      return 0.78 + m * 0.24; // 0.78 -> 1.50
    }
    if (mapState.sizeBy === 'mistakes') {
      const st = getStats(code);
      const wrong = st ? (st.wrong || 0) : 0;
      return wrong > 0 ? Math.min(1.65, 1.05 + wrong * 0.18) : 0.78;
    }
    return 1.0;
  }

  function renderClusterMapHTML(opts) {
    const FC = window.FlagCraft;
    const FAMILIES = FC.FAMILIES;

    return `
      <section class="tsne-shell">
        <div class="tsne-toolbar">
          <div class="seg-group" title="Switch 2D t-SNE feature lens">
            <button class="seg-btn ${mapState.lens === 'combined' ? 'active' : ''}" data-tsne-lens="combined">🎨 Color + Shape</button>
            <button class="seg-btn ${mapState.lens === 'color' ? 'active' : ''}" data-tsne-lens="color">🌈 Color Only</button>
            <button class="seg-btn ${mapState.lens === 'shape' ? 'active' : ''}" data-tsne-lens="shape">📐 Shape Only</button>
          </div>

          <div class="seg-group" title="Point rendering style">
            <button class="seg-btn ${mapState.style === 'flags' ? 'active' : ''}" data-tsne-style="flags">🏳️ Mini Flags</button>
            <button class="seg-btn ${mapState.style === 'dots' ? 'active' : ''}" data-tsne-style="dots">🔵 Color Dots</button>
          </div>

          <div class="seg-group" title="Word-cloud style point sizing">
            <button class="seg-btn ${mapState.sizeBy === 'uniform' ? 'active' : ''}" data-tsne-size="uniform">Size: Uniform</button>
            <button class="seg-btn ${mapState.sizeBy === 'mastery' ? 'active' : ''}" data-tsne-size="mastery">My Mastery</button>
            <button class="seg-btn ${mapState.sizeBy === 'mistakes' ? 'active' : ''}" data-tsne-size="mistakes">My Mistakes</button>
          </div>

          <div class="seg-group" title="Zoom cluster canvas">
            <button class="seg-btn" id="tsne-zoom-out">−</button>
            <button class="seg-btn" id="tsne-zoom-reset">${Math.round(mapState.zoom * 100)}%</button>
            <button class="seg-btn" id="tsne-zoom-in">+</button>
          </div>
        </div>

        <!-- Family Spotlight Legend Chips -->
        <div class="tsne-legend">
          <button class="tsne-fam-chip ${!mapState.activeFamily ? 'active' : ''}" data-tsne-fam="">All 14 Families</button>
          ${FAMILIES.map(f => `
            <button class="tsne-fam-chip ${mapState.activeFamily === f.id ? 'active' : ''}" data-tsne-fam="${f.id}">
              <span class="tsne-dot-swatch" style="background:${f.accent}"></span>${f.emoji} ${f.name}
            </button>
          `).join('')}
        </div>

        <!-- Main Interactive Split: 2D t-SNE Plot + Live Hover Inspector -->
        <div class="tsne-main-grid">
          <div class="tsne-viewport" id="tsne-viewport">
            <div class="tsne-canvas" id="tsne-canvas" style="width:${Math.round(mapState.zoom * 100)}%;height:${Math.round(590 * mapState.zoom)}px;">
              <div class="tsne-grid-bg" aria-hidden="true"></div>
              <svg class="tsne-tethers-svg" id="tsne-tethers-svg" viewBox="0 0 1000 1000" preserveAspectRatio="none"></svg>
              <div class="tsne-nodes" id="tsne-nodes"></div>
            </div>
          </div>

          <aside class="tsne-inspector" id="tsne-inspector"></aside>
        </div>
      </section>
    `;
  }

  function mountClusterMap(container, helpers) {
    const FC = window.FlagCraft;
    const FLAGS = FC.FLAGS;
    const FLAG_MAP = FC.FLAG_MAP;
    const FAMILY_MAP = FC.FAMILY_MAP;
    const TSNE = FC.TSNE;
    if (!TSNE) return;

    const nodesEl = container.querySelector('#tsne-nodes');
    const svgEl = container.querySelector('#tsne-tethers-svg');
    const inspectorEl = container.querySelector('#tsne-inspector');
    const canvasEl = container.querySelector('#tsne-canvas');
    if (!nodesEl || !svgEl || !inspectorEl) return;

    const filterFlags = () => {
      const q = (helpers.getQuery() || '').trim().toLowerCase();
      const unOnly = helpers.isUnOnly();
      const matches = new Set();
      FLAGS.forEach(f => {
        if (unOnly && f.territory) return;
        const famOk = !mapState.activeFamily || f.family === mapState.activeFamily;
        const qOk = !q ||
          f.name.toLowerCase().includes(q) ||
          f.cue.toLowerCase().includes(q) ||
          (f.shapes || []).some(s => s.toLowerCase().includes(q)) ||
          FAMILY_MAP[f.family].name.toLowerCase().includes(q);
        if (famOk && qOk) matches.add(f.code);
      });
      return matches;
    };

    // Build all 199 DOM nodes once so switching lenses animates smoothly!
    function buildNodes() {
      const lensData = TSNE[mapState.lens] || TSNE.combined;
      const unOnly = helpers.isUnOnly();
      nodesEl.innerHTML = FLAGS.filter(f => !unOnly || !f.territory).map(flag => {
        const pt = lensData.coords[flag.code] || [0.5, 0.5];
        const fam = FAMILY_MAP[flag.family];
        const scale = getNodeScale(flag.code, helpers.getMastery, helpers.getStats);
        const inner = mapState.style === 'dots'
          ? `<span class="tsne-dot-node" style="background:${fam.accent};"></span>`
          : `<div class="tsne-mini-flag">${FC.renderFlagHTML(flag, { proceduralOnly: true, hideLabel: true })}</div>`;
        const edgeCls = pt[0] > 0.80 ? 'edge-right' : (pt[0] < 0.20 ? 'edge-left' : '');
        return `
          <button class="tsne-node ${edgeCls}"
                  data-code="${flag.code}"
                  data-family="${flag.family}"
                  title="${flag.name}"
                  style="left:${(pt[0] * 100).toFixed(2)}%;top:${(pt[1] * 100).toFixed(2)}%;--node-scale:${scale.toFixed(2)};">
            ${inner}
            <span class="tsne-node-label">${flag.name}</span>
          </button>
        `;
      }).join('');

      nodesEl.querySelectorAll('.tsne-node').forEach(node => {
        const code = node.dataset.code;
        node.addEventListener('pointerenter', () => {
          mapState.hoveredCode = code;
          updateHighlightAndInspector();
        });
        node.addEventListener('pointerleave', () => {
          if (mapState.hoveredCode === code) {
            mapState.hoveredCode = null;
            updateHighlightAndInspector();
          }
        });
        node.addEventListener('click', () => {
          mapState.pinnedCode = code;
          FC.Sound.tap();
          helpers.openFlagModal(code);
        });
      });
    }

    function updatePositionsAndSizes() {
      const lensData = TSNE[mapState.lens] || TSNE.combined;
      nodesEl.querySelectorAll('.tsne-node').forEach(node => {
        const code = node.dataset.code;
        const pt = lensData.coords[code] || [0.5, 0.5];
        const scale = getNodeScale(code, helpers.getMastery, helpers.getStats);
        node.style.left = `${(pt[0] * 100).toFixed(2)}%`;
        node.style.top = `${(pt[1] * 100).toFixed(2)}%`;
        node.classList.toggle('edge-right', pt[0] > 0.80);
        node.classList.toggle('edge-left', pt[0] < 0.20);
        node.style.setProperty('--node-scale', scale.toFixed(2));
      });
    }

    function updateHighlightAndInspector() {
      const lensData = TSNE[mapState.lens] || TSNE.combined;
      const matchingSet = filterFlags();
      const hasFilter = Boolean(mapState.activeFamily || (helpers.getQuery() || '').trim());

      // Determine which flag to spotlight: hovered > first search hit > pinned
      let focusCode = mapState.hoveredCode;
      if (!focusCode && (helpers.getQuery() || '').trim() && matchingSet.size > 0 && matchingSet.size <= 12) {
        focusCode = Array.from(matchingSet)[0];
      }
      if (!focusCode) focusCode = mapState.pinnedCode || 'mx';
      if (!FLAG_MAP[focusCode]) focusCode = 'mx';

      const neighbors = (lensData.neighbors[focusCode] || []).slice(0, 4);
      const neighborSet = new Set(neighbors);

      nodesEl.querySelectorAll('.tsne-node').forEach(node => {
        const code = node.dataset.code;
        const isFocus = code === focusCode;
        const isNeighbor = neighborSet.has(code);
        const isDimmed = (hasFilter && !matchingSet.has(code) && !isFocus && !isNeighbor);
        node.classList.toggle('is-focus', isFocus);
        node.classList.toggle('is-neighbor', isNeighbor && !isFocus);
        node.classList.toggle('is-dimmed', isDimmed);
      });

      // Draw glowing curved SVG tethers from focus node to its top 4 nearest visual neighbors!
      const p0 = lensData.coords[focusCode];
      if (p0) {
        let paths = '';
        neighbors.forEach((nc, idx) => {
          const pn = lensData.coords[nc];
          if (!pn) return;
          const x1 = p0[0] * 1000, y1 = p0[1] * 1000;
          const x2 = pn[0] * 1000, y2 = pn[1] * 1000;
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2 - 22;
          const opacity = (0.85 - idx * 0.14).toFixed(2);
          paths += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="var(--accent-coral)" stroke-width="3" stroke-dasharray="7 5" opacity="${opacity}"/>`;
        });
        svgEl.innerHTML = paths;
      }

      // Render Live Hover Inspector Card
      const flag = FLAG_MAP[focusCode];
      const fam = FAMILY_MAP[flag.family];
      const st = helpers.getStats(focusCode);
      const lensLabel = mapState.lens === 'color' ? 'Color Palette' : (mapState.lens === 'shape' ? 'Shape & Layout' : 'Color + Shape');

      inspectorEl.innerHTML = `
        <div class="tsne-insp-head">
          <span class="family-badge">${fam.emoji} ${fam.name}</span>
          <span class="muted" style="font-size:0.74rem;font-weight:800;">${mapState.hoveredCode ? 'Hovering' : 'Selected'}</span>
        </div>
        <div class="tsne-insp-flag">${FC.renderFlagHTML(flag)}</div>
        <h3 style="margin:10px 0 4px;font-size:1.22rem;">${flag.name}</h3>
        <p class="muted" style="margin:0 0 10px;font-size:0.84rem;line-height:1.45;">${flag.cue}</p>
        ${st && (st.right || st.wrong) ? `
          <div style="display:flex;gap:8px;margin-bottom:10px;font-size:0.78rem;font-weight:800;">
            <span class="shape-tag">✓ ${st.right || 0} right</span>
            <span class="shape-tag">✕ ${st.wrong || 0} missed</span>
          </div>
        ` : ''}

        <div style="margin-top:8px;">
          <strong style="font-size:0.8rem;color:var(--ink-secondary);">🔗 Closest Neighbors (${lensLabel}):</strong>
          <div class="tsne-neighbors-list">
            ${neighbors.map(nc => {
              const nf = FLAG_MAP[nc];
              if (!nf) return '';
              return `
                <button class="tsne-neighbor-chip" data-tsne-jump="${nc}">
                  <span class="tsne-n-flag">${FC.renderFlagHTML(nf, { proceduralOnly: true, hideLabel: true })}</span>
                  <span>${nf.name}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <button class="btn btn-sage btn-sm" style="width:100%;margin-top:14px;" id="tsne-open-modal">
          ✨ Open Story, Lore &amp; Twins
        </button>
      `;

      const openBtn = inspectorEl.querySelector('#tsne-open-modal');
      if (openBtn) openBtn.onclick = () => helpers.openFlagModal(focusCode);
      inspectorEl.querySelectorAll('[data-tsne-jump]').forEach(btn => {
        btn.onclick = () => {
          FC.Sound.tap();
          mapState.pinnedCode = btn.dataset.tsneJump;
          mapState.hoveredCode = null;
          updateHighlightAndInspector();
        };
      });
    }

    // Bind toolbar controls
    container.querySelectorAll('[data-tsne-lens]').forEach(btn => {
      btn.onclick = () => {
        FC.Sound.snap();
        mapState.lens = btn.dataset.tsneLens;
        container.querySelectorAll('[data-tsne-lens]').forEach(b => b.classList.toggle('active', b === btn));
        updatePositionsAndSizes();
        updateHighlightAndInspector();
      };
    });

    container.querySelectorAll('[data-tsne-style]').forEach(btn => {
      btn.onclick = () => {
        FC.Sound.tap();
        mapState.style = btn.dataset.tsneStyle;
        container.querySelectorAll('[data-tsne-style]').forEach(b => b.classList.toggle('active', b === btn));
        buildNodes();
        updateHighlightAndInspector();
      };
    });

    container.querySelectorAll('[data-tsne-size]').forEach(btn => {
      btn.onclick = () => {
        FC.Sound.tap();
        mapState.sizeBy = btn.dataset.tsneSize;
        container.querySelectorAll('[data-tsne-size]').forEach(b => b.classList.toggle('active', b === btn));
        updatePositionsAndSizes();
      };
    });

    container.querySelectorAll('[data-tsne-fam]').forEach(btn => {
      btn.onclick = () => {
        FC.Sound.tap();
        const fid = btn.dataset.tsneFam || null;
        mapState.activeFamily = mapState.activeFamily === fid ? null : fid;
        container.querySelectorAll('[data-tsne-fam]').forEach(b => {
          const bf = b.dataset.tsneFam || null;
          b.classList.toggle('active', bf === mapState.activeFamily);
        });
        if (mapState.activeFamily && FAMILY_MAP[mapState.activeFamily]) {
          mapState.pinnedCode = FAMILY_MAP[mapState.activeFamily].flags[0].code;
        }
        updateHighlightAndInspector();
      };
    });

    const applyZoom = (z) => {
      mapState.zoom = Math.max(1.0, Math.min(2.2, Number(z.toFixed(1))));
      canvasEl.style.width = `${Math.round(mapState.zoom * 100)}%`;
      canvasEl.style.height = `${Math.round(590 * mapState.zoom)}px`;
      const lbl = container.querySelector('#tsne-zoom-reset');
      if (lbl) lbl.textContent = `${Math.round(mapState.zoom * 100)}%`;
    };
    const zIn = container.querySelector('#tsne-zoom-in');
    const zOut = container.querySelector('#tsne-zoom-out');
    const zReset = container.querySelector('#tsne-zoom-reset');
    if (zIn) zIn.onclick = () => { FC.Sound.tap(); applyZoom(mapState.zoom + 0.3); };
    if (zOut) zOut.onclick = () => { FC.Sound.tap(); applyZoom(mapState.zoom - 0.3); };
    if (zReset) zReset.onclick = () => { FC.Sound.tap(); applyZoom(1.0); };

    buildNodes();
    updateHighlightAndInspector();

    // Return live refresh hook for when the user types in the All Flags search box!
    return { refreshFilter: updateHighlightAndInspector };
  }

  window.FlagCraft.ClusterMap = {
    renderHTML: renderClusterMapHTML,
    mount: mountClusterMap
  };
})();
