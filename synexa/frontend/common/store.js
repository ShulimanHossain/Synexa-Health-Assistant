import { getTranslation } from './i18n/index.js';
import { KEYS, loadJSON, saveJSON, clearAllAppLocalStorage } from './localAppStorage.js';
import {
  hasEncryptedProfile,
  saveEncryptedProfile,
  unlockEncryptedProfile,
  clearEncryptedProfile,
} from '../profile/cryptoStorage.js';

const DEFAULT_ACCESSIBILITY = {
  textSize: 'normal',
  highContrast: false,
  reducedMotion: false,
};

const DEFAULT_FAMILY_PREFS = {
  emergencyAlerts: true,
  healthUpdates: false,
  medicineReminders: false,
  environmentalAlerts: true,
};

const DEFAULT_MEDICINES = [
  { id: 'm-init-1', name: 'Paracetamol 500mg', notes: 'Sample saved entry • As advised' },
];

export const state = {
  activePage: 'dashboard',
  sidebarCollapsed: false,
  mobileMenuOpen: false,
  showNotifs: false,
  language: loadJSON(KEYS.LANGUAGE, 'en'),
  offlineMode: loadJSON(KEYS.OFFLINE, false),
  accessibility: loadJSON(KEYS.ACCESSIBILITY, DEFAULT_ACCESSIBILITY),
  selectedDistrict: loadJSON(KEYS.DISTRICT, 'Dhaka'),
  medicines: loadJSON(KEYS.MEDICINES, DEFAULT_MEDICINES),
  reminders: loadJSON(KEYS.REMINDERS, []),
  familyPrefs: loadJSON(KEYS.FAMILY_PREFS, DEFAULT_FAMILY_PREFS),
  familyHistory: loadJSON(KEYS.FAMILY_HISTORY, []),
  privacyLogs: loadJSON(KEYS.PRIVACY_LOGS, []),
  securityLogs: loadJSON(KEYS.SECURITY_LOGS, []),
  hasProfile: false,
  isUnlocked: false,
  profileData: null,
  profileMeta: null,
  sessionPin: null,
};

const listeners = new Set();

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function notify() {
  applyAccessibilityAttributes();
  saveJSON(KEYS.LANGUAGE, state.language);
  saveJSON(KEYS.OFFLINE, state.offlineMode);
  saveJSON(KEYS.ACCESSIBILITY, state.accessibility);
  saveJSON(KEYS.DISTRICT, state.selectedDistrict);
  saveJSON(KEYS.MEDICINES, state.medicines);
  saveJSON(KEYS.REMINDERS, state.reminders);
  saveJSON(KEYS.FAMILY_PREFS, state.familyPrefs);
  saveJSON(KEYS.FAMILY_HISTORY, state.familyHistory);
  saveJSON(KEYS.PRIVACY_LOGS, state.privacyLogs);
  saveJSON(KEYS.SECURITY_LOGS, state.securityLogs);
  listeners.forEach((fn) => fn());
}

export function applyAccessibilityAttributes() {
  const root = document.documentElement;
  root.setAttribute('data-text-size', state.accessibility.textSize || 'normal');
  root.setAttribute('data-high-contrast', String(Boolean(state.accessibility.highContrast)));
  root.setAttribute('data-reduced-motion', String(Boolean(state.accessibility.reducedMotion)));
}

export function t(path) {
  return getTranslation(state.language, path);
}

export async function initStore() {
  applyAccessibilityAttributes();
  state.hasProfile = await hasEncryptedProfile();
  notify();
}

export function setActivePage(page) {
  state.activePage = page;
  state.mobileMenuOpen = false;
  state.showNotifs = false;
  notify();
}

export function addPrivacyLog(action, detail, status = 'allowed') {
  state.privacyLogs = [
    {
      id: `pl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      action,
      detail,
      status,
    },
    ...state.privacyLogs,
  ].slice(0, 50);
  notify();
}

export function addSecurityLog(event) {
  state.securityLogs = [
    {
      id: `sl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toLocaleString(),
      event,
    },
    ...state.securityLogs,
  ].slice(0, 30);
}

export function addFamilyHistory(message) {
  state.familyHistory = [
    {
      id: `fh-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      message,
    },
    ...state.familyHistory,
  ].slice(0, 30);
}

export async function createProfileWithPin(pin, initialProfile) {
  const record = await saveEncryptedProfile(pin, initialProfile);
  state.hasProfile = true;
  state.isUnlocked = true;
  state.sessionPin = pin;
  state.profileData = initialProfile;
  state.profileMeta = { updatedAt: record.updatedAt, algorithm: record.algorithm };
  if (initialProfile.district) state.selectedDistrict = initialProfile.district;
  addSecurityLog('Encrypted local health profile created (PBKDF2 + AES-GCM).');
  addPrivacyLog('Profile Created', 'Health profile encrypted and stored locally in IndexedDB.', 'allowed');
}

export async function unlockProfile(pin) {
  const { profile, meta } = await unlockEncryptedProfile(pin);
  state.isUnlocked = true;
  state.sessionPin = pin;
  state.profileData = profile;
  state.profileMeta = meta;
  if (profile.district) state.selectedDistrict = profile.district;
  addSecurityLog('Profile unlocked via 4-digit PIN.');
  addPrivacyLog('PIN Authentication', 'Local profile unlocked on device.', 'allowed');
  return profile;
}

export async function updateProfile(updatedProfile) {
  if (!state.sessionPin) throw new Error('Profile is locked');
  const record = await saveEncryptedProfile(state.sessionPin, updatedProfile);
  state.profileData = updatedProfile;
  state.profileMeta = { updatedAt: record.updatedAt, algorithm: record.algorithm };
  if (updatedProfile.district) state.selectedDistrict = updatedProfile.district;
  addSecurityLog('Health profile updated and re-encrypted.');
  addPrivacyLog('Profile Updated', 'Changes encrypted locally in IndexedDB.', 'allowed');
}

export function lockProfile() {
  state.isUnlocked = false;
  state.sessionPin = null;
  state.profileData = null;
  addSecurityLog('Health profile locked.');
  addPrivacyLog('Profile Locked', 'Protected health data cleared from active session.', 'allowed');
}

export async function resetProfileDemo() {
  await clearEncryptedProfile();
  state.hasProfile = false;
  state.isUnlocked = false;
  state.sessionPin = null;
  state.profileData = null;
  state.profileMeta = null;
  addSecurityLog('Local PIN & encrypted profile reset (Demo).');
  addPrivacyLog('Profile Reset', 'Demo local PIN and profile cleared.', 'blocked');
}

export function addMedicineRecord(med) {
  state.medicines = [
    ...state.medicines,
    { id: `med-${Date.now()}`, name: med.name.trim(), notes: med.notes?.trim() || '' },
  ];
  notify();
}

export function updateMedicineRecord(id, updated) {
  state.medicines = state.medicines.map((m) => (m.id === id ? { ...m, ...updated } : m));
  state.reminders = state.reminders.map((r) =>
    r.medicineId === id ? { ...r, medicineName: updated.name } : r
  );
  notify();
}

export function removeMedicineRecord(id) {
  state.medicines = state.medicines.filter((m) => m.id !== id);
  state.reminders = state.reminders.filter((r) => r.medicineId !== id);
  notify();
}

export function exportMyData() {
  const payload = {
    exportedAt: new Date().toISOString(),
    prototypeNote: 'SYNEXA Local Prototype Export (PINs and cryptographic keys are excluded)',
    language: state.language,
    selectedDistrict: state.selectedDistrict,
    offlineMode: state.offlineMode,
    accessibility: state.accessibility,
    healthProfile:
      state.isUnlocked && state.profileData
        ? state.profileData
        : { status: state.hasProfile ? 'Locked' : 'Not set up' },
    medicines: state.medicines,
    reminders: state.reminders,
    familyPreferences: state.familyPrefs,
    familyHistory: state.familyHistory,
    privacyLogs: state.privacyLogs,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `synexa-local-data-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  addPrivacyLog('Data Export', 'Local application data exported as JSON (PIN excluded).', 'allowed');
}

export async function deleteAllData() {
  await clearEncryptedProfile();
  clearAllAppLocalStorage();
  state.hasProfile = false;
  state.isUnlocked = false;
  state.sessionPin = null;
  state.profileData = null;
  state.profileMeta = null;
  state.medicines = [];
  state.reminders = [];
  state.familyPrefs = { ...DEFAULT_FAMILY_PREFS };
  state.familyHistory = [];
  state.privacyLogs = [];
  state.securityLogs = [];
  state.offlineMode = false;
  state.accessibility = { ...DEFAULT_ACCESSIBILITY };
  state.selectedDistrict = 'Dhaka';
  state.activePage = 'profile';
  notify();
}
