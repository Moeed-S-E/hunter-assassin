// import * as SQLite from 'expo-sqlite';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// Offline Stub: This file implements the schemas outlined in Phase 3
// For MVP, we mock the responses until the full native libraries are linked

export const LocalDB = {
  // AsyncStorage wrapper
  async saveOfflineProgress(stars: number, levelsUnlocked: number) {
    // await AsyncStorage.setItem('offline:progress', JSON.stringify({ stars, levelsUnlocked }));
    console.log(`[STORAGE] Saved ${stars} stars.`);
  },

  async getOfflineProgress() {
    // const data = await AsyncStorage.getItem('offline:progress');
    // return data ? JSON.parse(data) : { stars: 0, levelsUnlocked: 1 };
    return { stars: 12, levelsUnlocked: 4 }; // Stub
  },

  // SQLite wrapper
  initDB() {
    // const db = SQLite.openDatabase('hunter.db');
    // db.transaction(tx => {
    //   tx.executeSql(`CREATE TABLE IF NOT EXISTS level_results (
    //     id INTEGER PRIMARY KEY AUTOINCREMENT,
    //     level_id INTEGER NOT NULL,
    //     result TEXT NOT NULL,
    //     stars INTEGER NOT NULL,
    //     duration_s INTEGER,
    //     player_role TEXT
    //   );`);
    //   tx.executeSql(`CREATE TABLE IF NOT EXISTS action_log (
    //     id INTEGER PRIMARY KEY AUTOINCREMENT,
    //     game_id TEXT NOT NULL,
    //     actor TEXT NOT NULL,
    //     action_type TEXT NOT NULL,
    //     success INTEGER,
    //     turn INTEGER
    //   );`);
    // });
    console.log('[SQLite] Local database schemas initialized.');
  },

  logAction(gameId: string, actor: string, actionType: string, success: boolean, turn: number) {
     // DB insertion logic
     console.log(`[SQLite] Transacting log: ${actor} -> ${actionType}`);
  }
};
