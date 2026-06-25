const playBtn = document.querySelector('.ctrl-play');
const albumArt = document.querySelector('.album-art');
const progressFill = document.querySelector('.progress-fill');
const progressBar = document.querySelector('.progress-bar');

let isPlaying = false;
let progress = 38;
let ticker;

function togglePlay() {
  isPlaying = !isPlaying;
  playBtn.textContent = isPlaying ? '⏸' : '▶';
  albumArt.classList.toggle('playing', isPlaying);

  if (isPlaying) {
    ticker = setInterval(() => {
      progress = Math.min(progress + 0.05, 100);
      progressFill.style.width = progress + '%';
      if (progress >= 100) { clearInterval(ticker); isPlaying = false; playBtn.textContent = '▶'; albumArt.classList.remove('playing'); progress = 0; }
    }, 100);
  } else {
    clearInterval(ticker);
  }
}

if (playBtn) playBtn.addEventListener('click', togglePlay);

if (progressBar) {
  progressBar.addEventListener('click', (e) => {
    const rect = progressBar.getBoundingClientRect();
    progress = ((e.clientX - rect.left) / rect.width) * 100;
    progressFill.style.width = progress + '%';
  });
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

const hamburger = document.querySelector('.nav-hamburger');
const navLinks = document.querySelector('.nav-links');
const navActions = document.querySelector('.nav-actions');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    const open = navLinks.style.display === 'flex';
    navLinks.style.cssText = open ? '' : 'display:flex;flex-direction:column;position:absolute;top:64px;left:0;right:0;background:#161616;padding:16px 24px;gap:16px;border-bottom:1px solid rgba(255,255,255,0.08)';
    navActions.style.cssText = open ? '' : 'display:flex;flex-direction:column;position:absolute;top:' + (64 + (open ? 0 : navLinks.offsetHeight)) + 'px;left:0;right:0;background:#161616;padding:0 24px 16px;gap:10px;border-bottom:1px solid rgba(255,255,255,0.08)';
  });
}
