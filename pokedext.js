// ============================================================
//  PokéDex SK8 - JavaScript Engine
//  Caleb Ivan-4B | 4to Semestre B | 2025
//  Conecta con PokeAPI v2 y renderiza stats con Chart.js
// ============================================================

let chartInstance = null;

// ---- Type color mapping for badges ----
const TYPE_CLASSES = {
  fire: 'type-fire', water: 'type-water', grass: 'type-grass',
  electric: 'type-electric', psychic: 'type-psychic', ghost: 'type-ghost',
  dragon: 'type-dragon', normal: 'type-normal',
};

// ---- Stat bar colors ----
const STAT_COLORS = [
  '#39ff14', // HP     → neon green
  '#ff007f', // Attack → neon pink
  '#00f3ff', // Def    → neon cyan
  '#b500ff', // Sp.A   → neon purple
  '#fffb00', // Sp.D   → neon yellow
  '#ff6b35', // Speed  → orange
];

// ============================================================
//  fetchPokemon — main search entry point
// ============================================================
const fetchPokemon = () => {
  const input = document.getElementById('pokeNameInput');
  const name  = input.value.trim().toLowerCase();

  if (!name) {
    input.focus();
    return;
  }

  showLoading();

  const url = `https://pokeapi.co/api/v2/pokemon/${name}`;

  fetch(url)
    .then(res => {
      if (!res.ok) throw new Error('NOT_FOUND');
      return res.json();
    })
    .then(data => {
      renderPokemon(data);
    })
    .catch(() => {
      showError();
    });
};

// ============================================================
//  fetchRandom — picks a random pokémon (1–898)
// ============================================================
const fetchRandom = () => {
  const id = Math.floor(Math.random() * 898) + 1;
  document.getElementById('pokeNameInput').value = id;
  fetchPokemon();
};

// ============================================================
//  renderPokemon — populate all UI elements with API data
// ============================================================
const renderPokemon = (data) => {
  // IDs
  const name   = data.forms[0].name;
  const id     = data.id;
  const height = (data.height / 10).toFixed(1) + ' m';
  const weight = (data.weight / 10).toFixed(1) + ' kg';
  const types  = data.types.map(t => t.type.name);
  const ability = data.abilities[0].ability.name;
  const order  = data.order;

  // Moves (take up to 4)
  const moves = data.moves.slice(0, 4).map(m => m.move.name);

  // Sprite (prefer official-artwork, fallback to front_default)
  const sprite = data.sprites.other?.['official-artwork']?.front_default
    || data.sprites.front_default
    || 'pokemaster.jpg';

  // Stats
  const stats = data.stats; // HP, Atk, Def, SpA, SpD, Spd

  // Update image (trainer box stays, replace with searched sprite)
  document.getElementById('pokeImg').src = sprite;

  // Name & ID
  document.getElementById('pokeName').textContent = '★ ' + name.toUpperCase() + ' ★';
  document.getElementById('pokeidBadge').textContent = '#' + String(id).padStart(3, '0');

  // Basic stats
  document.getElementById('pokeHe').textContent    = height;
  document.getElementById('pokeWe').textContent    = weight;
  document.getElementById('pokeitem').textContent  = ability;
  document.getElementById('pokeorder').textContent = order;

  // Types — render colored badges
  const typeContainer = document.getElementById('typeContainer');
  typeContainer.innerHTML = '';
  types.forEach(t => {
    const cls = TYPE_CLASSES[t] || 'type-default';
    typeContainer.innerHTML += `<span class="type-badge ${cls}">${t}</span>`;
  });

  // Moves
  for (let i = 0; i < 4; i++) {
    document.getElementById(`pokemove${i + 1}`).textContent = moves[i] ? '⚡ ' + moves[i] : '—';
  }

  // Chart
  renderChart(name, stats);

  // Show result card
  hideLoading();
  hideError();
  document.getElementById('pokeResultCard').classList.add('visible');
};

// ============================================================
//  renderChart — draws Chart.js bar with stat values
// ============================================================
const renderChart = (name, stats) => {
  const ctx = document.getElementById('miCanvas').getContext('2d');

  if (chartInstance) chartInstance.destroy();

  const labels = ['HP', 'Ataque', 'Defensa', 'Sp. Ataque', 'Sp. Defensa', 'Velocidad'];
  const values = stats.map(s => s.base_stat);

  chartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: name.toUpperCase() + ' — Estadísticas Base',
        data: values,
        backgroundColor: STAT_COLORS,
        borderColor: STAT_COLORS,
        borderWidth: 2,
        borderRadius: 2,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          labels: {
            color: '#fffb00',
            font: { family: "'Orbitron', sans-serif", size: 11 }
          }
        },
        tooltip: {
          backgroundColor: 'rgba(8,8,12,0.95)',
          borderColor: '#fffb00',
          borderWidth: 1,
          titleColor: '#fffb00',
          bodyColor: '#f3f4f6',
          titleFont: { family: "'Orbitron', sans-serif" },
          bodyFont:  { family: "'Share Tech Mono', monospace" },
        }
      },
      scales: {
        x: {
          ticks: {
            color: '#9ca3af',
            font: { family: "'Orbitron', sans-serif", size: 10 }
          },
          grid: {
            color: 'rgba(181, 0, 255, 0.1)',
          }
        },
        y: {
          beginAtZero: true,
          max: 260,
          ticks: {
            color: '#9ca3af',
            font: { family: "'Share Tech Mono', monospace", size: 10 }
          },
          grid: {
            color: 'rgba(181, 0, 255, 0.1)',
          }
        }
      }
    }
  });
};

// ============================================================
//  UI helpers
// ============================================================
const showLoading = () => {
  document.getElementById('pokeLoading').classList.add('visible');
  document.getElementById('pokeResultCard').classList.remove('visible');
  document.getElementById('pokeError').classList.remove('visible');
};

const hideLoading = () => {
  document.getElementById('pokeLoading').classList.remove('visible');
};

const showError = () => {
  hideLoading();
  document.getElementById('pokeError').classList.add('visible');
  document.getElementById('pokeResultCard').classList.remove('visible');
};

const hideError = () => {
  document.getElementById('pokeError').classList.remove('visible');
};

// ============================================================
//  Alias for inline HTML onclick=""
// ============================================================
const pokeImage = (url) => {
  document.getElementById('pokeImg').src = url;
};