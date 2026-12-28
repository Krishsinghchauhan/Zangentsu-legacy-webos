
const mediaData = {
  anime: [
    {
      id: "anime-1",
      title: "Bleach: Thousand-Year Blood War",
      type: "Anime",
      year: "2023",
      rating: "TV-MA",
      description: "Ichigo Kurosaki and his allies face their greatest threat yet as the Wandenreich declares war on Soul Society.",
      poster: "https://picsum.photos/300/450?random=1",
      videoUrl: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"
    }
  ],
  movies: [
    {
      id: "movie-1",
      title: "Cyberpunk Legacy",
      type: "Movie",
      year: "2024",
      rating: "R",
      description: "In a neon-drenched metropolis, a rogue hacker uncovers a conspiracy that threatens the fabric of human consciousness.",
      poster: "https://picsum.photos/300/450?random=2",
      videoUrl: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"
    }
  ],
  home: [
    {
      id: "home-1",
      title: "Featured Title: Zangetsu Unleashed",
      type: "Special",
      year: "2026",
      rating: "PG-13",
      description: "An exclusive look into the legacy and origins of the most powerful blade in the spirit world.",
      poster: "https://picsum.photos/300/450?random=3",
      videoUrl: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"
    }
  ]
};

let activeMedia = null;

document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  loadView('home');
  setupModalActions();
});

function setupNavigation() {
  const buttons = document.querySelectorAll('.nav-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const view = btn.getAttribute('data-view');
      loadView(view);
    });
  });
}

function loadView(viewName) {
  const content = document.getElementById('content');
  content.innerHTML = `<h1>${viewName.toUpperCase()}</h1>`;

  if (mediaData[viewName]) {
    const grid = document.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(200px, 1fr))';
    grid.style.gap = '20px';
    grid.style.paddingTop = '20px';

    mediaData[viewName].forEach(item => {
      const card = document.createElement('div');
      card.style.cursor = 'pointer';
      card.innerHTML = `
        <img src="${item.poster}" style="width:100%; border-radius:8px;" alt="${item.title}" />
        <h3 style="margin-top:10px; font-size:16px;">${item.title}</h3>
      `;
      card.addEventListener('click', () => openModal(item));
      grid.appendChild(card);
    });

    content.appendChild(grid);
  } else if (viewName === 'search') {
    content.innerHTML += `
      <div style="margin-top:20px;">
        <input type="text" id="search-input" placeholder="Search titles..." 
          style="padding:12px; width:100%; max-width:400px; border-radius:6px; border:none; background:#1e2030; color:white;" />
      </div>
    `;
  }
}

function openModal(item) {
  activeMedia = item;
  document.getElementById('modal-poster').src = item.poster;
  document.getElementById('modal-title').textContent = item.title;
  document.getElementById('modal-meta').textContent = `${item.year} | ${item.type} | ${item.rating}`;
  document.getElementById('modal-desc').textContent = item.description;
  document.getElementById('detail-modal').classList.remove('hidden');
}

function setupModalActions() {
  document.getElementById('btn-close-modal').addEventListener('click', () => {
    document.getElementById('detail-modal').classList.add('hidden');
  });

  document.getElementById('btn-play').addEventListener('click', () => {
    if (activeMedia) {
      document.getElementById('detail-modal').classList.add('hidden');
      startVideo(activeMedia);
    }
  });

  document.getElementById('btn-close-player').addEventListener('click', () => {
    const video = document.getElementById('video-player');
    video.pause();
    document.getElementById('player-overlay').classList.add('hidden');
  });
}

function startVideo(item) {
  document.getElementById('player-title').textContent = item.title;
  document.getElementById('player-overlay').classList.remove('hidden');

  const video = document.getElementById('video-player');
  if (Hls.isSupported()) {
    const hls = new Hls();
    hls.loadSource(item.videoUrl);
    hls.attachMedia(video);
    hls.on(Hls.Events.MANIFEST_PARSED, () => video.play());
  } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
    video.src = item.videoUrl;
    video.addEventListener('loadedmetadata', () => video.play());
  }
}

