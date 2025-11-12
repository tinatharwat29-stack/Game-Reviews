class UI {
  constructor() {
    this.gamesContainer = document.getElementById("games-container");
    this.detailsContainer = document.getElementById("details-container");
    this.gamesSection = document.getElementById("games-section");
    this.detailsSection = document.getElementById("details-section");
    this.backBtn = document.getElementById("back-btn");
  }

  renderGames(games) {
    this.gamesContainer.innerHTML = "";
    if (!games || games.length === 0) {
      this.gamesContainer.innerHTML =
        '<div class="col-12"><p style="color:#919395">No games found.</p></div>';
      return;
    }

    games.forEach((game) => {
      const col = document.createElement("div");
      col.className = "col-12 col-md-6 col-lg-3";

      const title = game.title || "Unknown";
      const short = game.short_description || "";

      col.innerHTML = `
        <div class="card card-game p-3">
          <img src="${game.thumbnail}" alt="${title}">
          <div class="d-flex flex-column" style="flex:1">
            <div class="mt-2">
              <div class="game-title">${title}</div>
              <div class="game-desc">${short}</div>
            </div>
            <div class="mt-auto d-flex justify-content-between align-items-center">
              <span class="badge-free">Free</span>
              <button class="btn view-btn btn-sm" onclick="window.location.href='details.html?id=${game.id}'">View</button>
            </div>
          </div>
        </div>
      `;
      this.gamesContainer.appendChild(col);
    });
  }

  //  Detailed page design 
  showDetails(game) {
    const title = game.title || "Unknown";
    const category = game.genre || "N/A";
    const platform = game.platform || "N/A";
    const status = game.status || "Live";
    const desc =
      game.description ||
      game.short_description ||
      "No detailed description available.";

    this.detailsContainer.innerHTML = `
      <div class="details-wrap position-relative">
        <button id="close-details" class="close-details" aria-label="Close">&times;</button>
        <h2 class="details-head">Details Game</h2>
        
        <div class="details-grid">
          <div class="details-left">
            <img src="${game.thumbnail}" alt="${title}" class="details-thumb">
          </div>

          <div class="details-right">
            <h3 class="details-title">Title: ${title}</h3>

            <div class="details-meta">
              <div class="meta-row"><span class="meta-label">Category:</span> <span class="meta-badge">${category}</span></div>
              <div class="meta-row"><span class="meta-label">Platform:</span> <span class="meta-badge">${platform}</span></div>
              <div class="meta-row"><span class="meta-label">Status:</span> <span class="meta-badge">${status}</span></div>
            </div>

            <p class="details-desc">${desc}</p>

            <a href="${game.game_url}" target="_blank" class="btn show-game-btn">Show Game</a>
          </div>
        </div>
      </div>
    `;

    // زر الإغلاق يفتح الصفحة الرئيسية مباشرة
    const closeBtn = document.getElementById("close-details");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        window.location.href = "index.html";
      });
    }
  }

  toggleToDetails() {
    if (this.gamesSection) this.gamesSection.classList.add("d-none");
    if (this.detailsSection) this.detailsSection.classList.remove("d-none");
    if (this.detailsSection) this.detailsSection.scrollIntoView({ behavior: "smooth" });
  }

  toggleToGames() {
    if (this.detailsSection) this.detailsSection.classList.add("d-none");
    if (this.gamesSection) this.gamesSection.classList.remove("d-none");
    if (this.detailsContainer) this.detailsContainer.innerHTML = "";
    if (this.gamesSection) this.gamesSection.scrollIntoView({ behavior: "smooth" });
  }
}

window.UI = UI;
