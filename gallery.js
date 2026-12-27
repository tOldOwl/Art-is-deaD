// =========================================================================
// GALLERY PAINTING ENLARGER
// =========================================================================
function closeEnlargedView() {
  const wrapper = document.getElementById('wrapper');
  const enlargedImg = document.getElementById('enlarged-img');
  if (wrapper) wrapper.classList.remove('enlarged-mode');
  if (enlargedImg) enlargedImg.src = '';
}

document.addEventListener('pointerdown', function(e) {
  // Close when clicking the enlarged image
  if (e.target.closest('#enlarged-view')) {
    e.preventDefault();
    e.stopPropagation();
    closeEnlargedView();
    return;
  }

  // Enlarge when clicking .enlarge-btn
  const btn = e.target.closest('.enlarge-btn');
  if (!btn) return;

  e.preventDefault();
  e.stopPropagation();

  const card = btn.closest('.flip3d');
  const frontImg = card ? card.querySelector('.front img') : null;
  const wrapper = document.getElementById('wrapper');

  if (!wrapper || !frontImg) return;

  let enlargedView = document.getElementById('enlarged-view');
  if (!enlargedView) {
    enlargedView = document.createElement('div');
    enlargedView.id = 'enlarged-view';
    enlargedView.innerHTML = `<img id="enlarged-img" src="" alt="Enlarged Painting">`;
    wrapper.prepend(enlargedView);
  }

  document.getElementById('enlarged-img').src = frontImg.src;
  wrapper.classList.add('enlarged-mode');
}, true);

// Prevent the follow-up click from toggling the <label> flip card
document.addEventListener('click', function(e) {
  if (e.target.closest('.enlarge-btn')) {
    e.preventDefault();
    e.stopPropagation();
  }
}, true);

// Close on Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeEnlargedView();
});
