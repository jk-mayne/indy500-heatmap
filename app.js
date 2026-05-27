document.addEventListener('DOMContentLoaded', () => {
  const gridEl      = document.getElementById('grid');
  const tooltip     = document.getElementById('tooltip');
  const ttPos       = document.getElementById('tt-pos');
  const ttWins      = document.getElementById('tt-wins');
  const ttRate      = document.getElementById('tt-rate');
  const ttNotable   = document.getElementById('tt-notable');
  const legendBar   = document.getElementById('legend-bar');
  const legendMax   = document.getElementById('legend-max');
  const yearMinEl   = document.getElementById('year-min');
  const yearMaxEl   = document.getElementById('year-max');
  const yearFromLbl = document.getElementById('year-from-label');
  const yearToLbl   = document.getElementById('year-to-label');
  const raceCountEl = document.getElementById('race-count');
  const sliderFill  = document.getElementById('slider-fill');

  const DATA_MIN = Math.min(...INDY500_DATA.map(d => d.year));
  const DATA_MAX = Math.max(...INDY500_DATA.map(d => d.year));

  // Current computed data — updated by applyFilter, read by tooltip handlers
  let state = { winCounts: [], winnersByPos: {}, totalRaces: 0, maxWins: 0 };

  // ── Color helpers ──────────────────────────────────────────────────

  function hexToRgb(hex) {
    return [parseInt(hex.slice(1,3),16), parseInt(hex.slice(3,5),16), parseInt(hex.slice(5,7),16)];
  }

  function lerpColor(hex1, hex2, t) {
    const [r1,g1,b1] = hexToRgb(hex1);
    const [r2,g2,b2] = hexToRgb(hex2);
    return `rgb(${Math.round(r1+(r2-r1)*t)},${Math.round(g1+(g2-g1)*t)},${Math.round(b1+(b2-b1)*t)})`;
  }

  // 3-stop scale: cool blue → pale yellow → hot red
  function winColor(count, max) {
    if (max === 0) return '#2c7bb6';
    const t = count / max;
    return t < 0.5 ? lerpColor('#2c7bb6','#ffffbf',t*2) : lerpColor('#ffffbf','#d7191c',(t-0.5)*2);
  }

  // ── Re-filter and re-color ─────────────────────────────────────────

  function applyFilter(minYear, maxYear) {
    const filtered = INDY500_DATA.filter(d => d.year >= minYear && d.year <= maxYear);

    const winCounts    = new Array(34).fill(0);
    const winnersByPos = {};

    filtered.forEach(({ year, startPos, winner }) => {
      if (startPos < 1 || startPos > 33) return;
      winCounts[startPos]++;
      if (!winnersByPos[startPos]) winnersByPos[startPos] = [];
      winnersByPos[startPos].push(`${year} — ${winner}`);
    });

    const totalRaces = filtered.length;
    const maxWins    = Math.max(0, ...winCounts.slice(1));
    state = { winCounts, winnersByPos, totalRaces, maxWins };

    cells.forEach((cell, i) => {
      cell.style.backgroundColor = winColor(winCounts[i + 1], maxWins);
    });

    legendMax.textContent  = `${maxWins} win${maxWins !== 1 ? 's' : ''}`;
    raceCountEl.textContent = `${totalRaces} race${totalRaces !== 1 ? 's' : ''}`;
  }

  // ── Build grid cells (once) ────────────────────────────────────────

  const cells = [];

  for (let pos = 1; pos <= 33; pos++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.pos = pos;

    cell.addEventListener('mouseenter', () => {
      const { winCounts, winnersByPos, totalRaces } = state;
      const wins = winCounts[pos];
      const pct  = totalRaces > 0 ? (wins / totalRaces * 100).toFixed(1) : '0.0';
      const row  = Math.ceil(pos / 3);
      const lane = ['Inside','Middle','Outside'][(pos - 1) % 3];

      ttPos.textContent  = `P${pos}  ·  Row ${row} · ${lane}`;
      ttWins.textContent = `Wins: ${wins}`;
      ttRate.textContent = `Win rate: ${pct}%  (${wins} / ${totalRaces})`;

      const list = winnersByPos[pos] || [];
      if (list.length > 0) {
        const shown = list.slice(-3).reverse();
        const extra = list.length > 3
          ? ` <em style="color:#aaa">+${list.length - 3} more</em>` : '';
        ttNotable.innerHTML = shown.join('<br>') + extra;
      } else {
        ttNotable.textContent = 'No wins in this range';
      }

      tooltip.style.display = 'block';
    });

    cell.addEventListener('mousemove', e => {
      const tw   = 220;
      const left = e.clientX + 16 + tw > window.innerWidth
        ? e.clientX - tw - 8 : e.clientX + 16;
      tooltip.style.left = `${left}px`;
      tooltip.style.top  = `${e.clientY - 10}px`;
    });

    cell.addEventListener('mouseleave', () => { tooltip.style.display = 'none'; });

    gridEl.appendChild(cell);
    cells.push(cell);
  }

  // ── Legend ────────────────────────────────────────────────────────

  legendBar.style.background = 'linear-gradient(to right, #2c7bb6, #ffffbf, #d7191c)';

  // ── Dual-thumb range slider ────────────────────────────────────────

  function refreshSlider() {
    const min = parseInt(yearMinEl.value);
    const max = parseInt(yearMaxEl.value);

    yearFromLbl.textContent = min;
    yearToLbl.textContent   = max;

    const span = DATA_MAX - DATA_MIN;
    const pMin = (min - DATA_MIN) / span * 100;
    const pMax = (max - DATA_MIN) / span * 100;
    sliderFill.style.left  = `${pMin}%`;
    sliderFill.style.width = `${pMax - pMin}%`;

    // When min thumb is pushed to the far right, raise its z-index so it
    // stays draggable (otherwise it sits under the max thumb)
    yearMinEl.style.zIndex = min >= DATA_MAX - 3 ? '3' : '1';

    applyFilter(min, max);
  }

  yearMinEl.addEventListener('input', () => {
    if (parseInt(yearMinEl.value) >= parseInt(yearMaxEl.value)) {
      yearMinEl.value = parseInt(yearMaxEl.value) - 1;
    }
    refreshSlider();
  });

  yearMaxEl.addEventListener('input', () => {
    if (parseInt(yearMaxEl.value) <= parseInt(yearMinEl.value)) {
      yearMaxEl.value = parseInt(yearMinEl.value) + 1;
    }
    refreshSlider();
  });

  // Initial render
  refreshSlider();
});
