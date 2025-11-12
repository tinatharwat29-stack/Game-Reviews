class GamesAPI {
  constructor() {
    this.host = 'free-to-play-games-database.p.rapidapi.com';
    this.key = 'ccc6b585ebmsh7e7ff0228f79f53p1e46ecjsnd944549e9227'; 
    this.base = `https://${this.host}`;
  }

  _headers() {
    return {
      'X-RapidAPI-Key': this.key,
      'X-RapidAPI-Host': this.host
    };
  }

  async fetchAll() {
    try {
      const res = await fetch(`${this.base}/api/games`, { headers: this._headers() });
      if (!res.ok) throw new Error('Fetch error');
      return await res.json();
    } catch (err) {
      console.error(err);
      return [];
    }
  }

  async fetchById(id) {
    try {
      const res = await fetch(`${this.base}/api/game?id=${encodeURIComponent(id)}`, { headers: this._headers() });
      if (!res.ok) throw new Error('Fetch error');
      return await res.json();
    } catch (err) {
      console.error(err);
      return null;
    }
  }

  async fetchByCategory(category) {
    try {
      const res = await fetch(`${this.base}/api/games?category=${encodeURIComponent(category.toLowerCase())}`, { headers: this._headers() });
      if (!res.ok) throw new Error('Fetch error');
      return await res.json();
    } catch (err) {
      console.error(err);
      return [];
    }
  }
}

window.GamesAPI = GamesAPI;
