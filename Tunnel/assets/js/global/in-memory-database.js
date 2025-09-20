import { calendarKey, keyToAllSongs } from "./access-keys.js";
import { getDatabase } from "./global.js";

/* Todas as músicas
-----------------------------------------------------------------------------------------------------------------------------*/

async function allSongs() {
  return await getDatabase(keyToAllSongs.token, keyToAllSongs.endpoint);
}

/* Toda a agenda
-----------------------------------------------------------------------------------------------------------------------------*/

async function allSchedule() {
  return await getDatabase(calendarKey.token, calendarKey.endpoint);
}

export { allSongs, allSchedule };
