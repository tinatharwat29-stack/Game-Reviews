document.addEventListener('DOMContentLoaded', async () => {
  const ui = new UI();
  const api = new GamesAPI();

  async function loadCategory(category, linkEl) {
    ui.gamesContainer.innerHTML = '<div class="col-12"><p style="color:#919395">Loading...</p></div>';
    const games = await api.fetchByCategory(category);
    ui.renderGames(games.slice(0, 24));
    ui.toggleToGames();
    document.querySelectorAll('.header-bar nav a, header nav a').forEach(a => a.classList.remove('active'));
    if (linkEl) linkEl.classList.add('active');
  }

  const firstLink = document.querySelector('header nav a.active') || document.querySelector('header nav a');
  if (firstLink) {
    const cat = firstLink.dataset.cat || 'mmorpg';
    await loadCategory(cat, firstLink);
  } else {
    const allGames = await api.fetchAll();
    ui.renderGames(allGames.slice(0, 24));
  }

  document.querySelectorAll('header nav a').forEach(link => {
    link.addEventListener('click', async (e) => {
      e.preventDefault();
      const cat = link.dataset.cat;
      if (!cat) return;
      await loadCategory(cat, link);
    });
  });


  
});
