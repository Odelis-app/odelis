
/**
 * Odelis Storage Service
 *
 * A shared interface for browser-based JSON persistence.
 * Modules should use this service instead of accessing
 * localStorage directly.
 */

export const storage = Object.freeze({

  /**
   * Retrieve and parse a stored JSON value.
   * Returns the fallback if the key is missing or invalid.
   */
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);

      if (raw === null) {
        return fallback;
      }

      return JSON.parse(raw);
    } catch (error) {
      console.warn(`Odelis: Could not read "${key}".`, error);
      return fallback;
    }
  },

  /**
   * Serialize and save a JSON-compatible value.
   * Returns true when successful, false otherwise.
   */
  set(key, value) {
    try {
      const serialized = JSON.stringify(value);

      if (serialized === undefined) {
        return false;
      }

      localStorage.setItem(key, serialized);
      return true;
    } catch (error) {
      console.error(`Odelis: Could not save "${key}".`, error);
      return false;
    }
  },

  /**
   * Remove a stored value.
   */
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Odelis: Could not remove "${key}".`, error);
      return false;
    }
  },

  /**
   * Check whether a key exists.
   */
  has(key) {
    try {
      return localStorage.getItem(key) !== null;
    } catch (error) {
      console.warn(`Odelis: Could not check "${key}".`, error);
      return false;
    }
  }

});
