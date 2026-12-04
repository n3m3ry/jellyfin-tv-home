// Runs inside the Jellyfin web page that the server sends.
// Only job: use Jellyfin's TV layout (moves with the remote's arrows), unless already chosen.
(function () {
  try {
    if (!localStorage.getItem('layout')) {
      localStorage.setItem('layout', 'tv');
      location.reload();
    }
  } catch (e) { /* no storage: Jellyfin picks a layout itself */ }
})();
