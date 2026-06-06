/* ==========================================================================
   db-helper.js - Local Database Simulator for GitHub Pages (Caleb Ivan-4B)
   Manages seed data loading from JSON and local storage persistence.
   ========================================================================== */

const DbHelper = {
  // Get database data, loading from JSON file if not already initialized in localStorage
  async getDatabase(dbName, jsonPath) {
    const storageKey = `db_${dbName}`;
    let data = localStorage.getItem(storageKey);
    
    if (data) {
      return JSON.parse(data);
    }
    
    try {
      const response = await fetch(jsonPath);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const jsonData = await response.json();
      localStorage.setItem(storageKey, JSON.stringify(jsonData));
      return jsonData;
    } catch (error) {
      console.error(`Error loading database ${dbName} from ${jsonPath}:`, error);
      // Return empty database structures as fallbacks if fetching fails
      const fallbacks = {
        fnaf: { animatronics: [], juegos: [], componentes: [], habilidades: [] },
        tanks: { tanks: [] },
        superheroes: { personajes: [], comics: [], superpoderes: [] },
        cine: { peliculas: [], directores: [], actores: [] },
        ironman: { personajes: [] }
      };
      return fallbacks[dbName] || {};
    }
  },

  // Save database back to localStorage
  saveDatabase(dbName, data) {
    localStorage.setItem(`db_${dbName}`, JSON.stringify(data));
  },

  // Insert a record into a table
  async insertRecord(dbName, jsonPath, tableName, record) {
    const db = await this.getDatabase(dbName, jsonPath);
    if (!db[tableName]) {
      db[tableName] = [];
    }
    
    // Auto-increment ID simulation
    const idField = this.getIdFieldName(tableName);
    let nextId = 1;
    if (db[tableName].length > 0) {
      const ids = db[tableName].map(item => parseInt(item[idField] || item.id || 0)).filter(id => !isNaN(id));
      if (ids.length > 0) {
        nextId = Math.max(...ids) + 1;
      }
    }
    
    const newRecord = { ...record };
    if (idField) {
      newRecord[idField] = nextId;
    } else {
      newRecord.id = nextId;
    }
    
    db[tableName].push(newRecord);
    this.saveDatabase(dbName, db);
    return newRecord;
  },

  // Helper to determine primary key ID names to match original SQL schemas
  getIdFieldName(tableName) {
    const mappings = {
      animatronics: 'id',
      juegos: 'id',
      personajes: 'PersonajeID', // for superheroes, or 'id' for ironman
      comics: 'comicID',
      superpoderes: 'superpoderID',
      peliculas: 'PeliculaID',
      directores: 'DirectorID',
      actores: 'ActorID'
    };
    
    // special override for ironman personnages table (which uses lowercase 'id')
    if (tableName === 'personajes' && window.location.href.includes('mostrardatos')) {
      return 'id';
    }
    
    return mappings[tableName] || 'id';
  },

  // Reset database back to default JSON file seeds
  async resetDatabase(dbName, jsonPath) {
    localStorage.removeItem(`db_${dbName}`);
    return await this.getDatabase(dbName, jsonPath);
  }
};
