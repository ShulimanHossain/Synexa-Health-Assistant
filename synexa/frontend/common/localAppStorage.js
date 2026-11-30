const KEYS = {
  LANGUAGE: 'synexa_language',
  OFFLINE: 'synexa_offline_mode',
  ACCESSIBILITY: 'synexa_accessibility',
  MEDICINES: 'synexa_medicines',
  REMINDERS: 'synexa_reminders',
  FAMILY_PREFS: 'synexa_family_prefs',
  FAMILY_HISTORY: 'synexa_family_history',
  PRIVACY_LOGS: 'synexa_privacy_logs',
  SECURITY_LOGS: 'synexa_security_logs',
  DISTRICT: 'synexa_district',
};

export function loadJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors in prototype
  }
}

export function clearAllAppLocalStorage() {
  Object.values(KEYS).forEach((k) => {
    try {
      window.localStorage.removeItem(k);
    } catch {
      // ignore
    }
  });
}

export { KEYS };
