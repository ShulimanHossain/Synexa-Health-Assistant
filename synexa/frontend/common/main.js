import { state, t, subscribe, initStore, setActivePage, notify } from './store.js';
import { icon } from './icons.js';
import { esc } from './utils.js';

import * as dashboardPage from '../dashboard/dashboard.js';
import * as assistantPage from '../agent/assistant.js';
import * as symptomsPage from '../symptoms/symptoms.js';
import * as emergencyPage from '../emergency/emergency.js';
import * as medicinesPage from '../medicines/medicines.js';
import * as environmentPage from '../environment/environment.js';
import * as familyPage from '../family/family.js';
import * as privacyPage from '../privacy/privacy.js';
import * as profilePage from '../profile/profile.js';
import * as settingsPage from '../settings/settings.js';

const NAV_ITEMS = [
  { id: 'dashboard', iconName: 'dashboard' },
  { id: 'assistant', iconName: 'bot' },
  { id: 'symptoms', iconName: 'stethoscope' },
  { id: 'emergency', iconName: 'alertTriangle', isEmergency: true },
  { id: 'medicines', iconName: 'pill' },
  { id: 'environment', iconName: 'cloudSun' },
  { id: 'family', iconName: 'users' },
  { id: 'privacy', iconName: 'shieldCheck' },
  { id: 'profile', iconName: 'userCheck' },
  { id: 'settings', iconName: 'settings' },
];

const PAGES = {
  dashboard: dashboardPage,
  assistant: assistantPage,
  symptoms: symptomsPage,
  emergency: emergencyPage,
  medicines: medicinesPage,
  environment: environmentPage,
  family: familyPage,
  privacy: privacyPage,
  profile: profilePage,
  settings: settingsPage,
};

const appRoot = document.getElementById('app');

function renderApp() {
  const pageMod = PAGES[state.activePage] || dashboardPage;
  const pendingReminders = state.reminders.filter((r) => !r.completed);

  const profileStatusHtml = !state.hasProfile
    ? `${icon('userCheck', 16)}<span class="hide-sm">${esc(t('common.notSetUp'))}</span>`
    : state.isUnlocked
    ? `${icon('unlock', 16, 'color:var(--success-600)')}<span class="hide-sm">${esc(t('common.unlocked'))}</span>`
    : `${icon('lock', 16, 'color:var(--warning-600)')}<span class="hide-sm">${esc(t('common.locked'))}</span>`;

  appRoot.innerHTML = `
    <div class="app-shell">
      <div class="sidebar-overlay ${state.mobileMenuOpen ? 'mobile-open' : ''}" id="mobile-overlay" aria-hidden="true"></div>
      <aside class="sidebar ${state.sidebarCollapsed ? 'collapsed' : ''} ${state.mobileMenuOpen ? 'mobile-open' : ''}" aria-label="Primary Navigation">
        <div class="sidebar-brand">
          <div class="brand-logo-wrap">
            <div class="brand-icon" aria-hidden="true">${icon('heartPulse', 22)}</div>
            <div class="brand-text">
              <span class="brand-name">${esc(t('brand.name'))}</span>
              <span class="brand-sub">${esc(t('brand.subtitle'))}</span>
            </div>
          </div>
          <button type="button" class="sidebar-toggle-btn" id="sidebar-collapse-btn" aria-label="Toggle sidebar">
            ${icon(state.sidebarCollapsed ? 'chevronRight' : 'chevronLeft', 16)}
          </button>
        </div>

        <nav class="sidebar-nav">
          ${NAV_ITEMS.map(({ id, iconName, isEmergency }) => {
            const isActive = state.activePage === id;
            return `
              <button
                type="button"
                class="nav-item ${isActive ? 'active' : ''} ${isEmergency ? 'emergency-nav' : ''}"
                data-route="${esc(id)}"
                aria-current="${isActive ? 'page' : 'false'}"
                title="${state.sidebarCollapsed ? esc(t(`nav.${id}`)) : ''}"
              >
                ${icon(iconName, 19)}
                <span class="nav-label">${esc(t(`nav.${id}`))}</span>
              </button>`;
          }).join('')}
        </nav>

        <div class="sidebar-footer">
          ${icon('shieldCheck', 16, 'color:#5eead4;')}
          <span class="sidebar-footer-text">${esc(t('common.allRightsNote'))}</span>
        </div>
      </aside>

      <div class="main-wrapper ${state.sidebarCollapsed ? 'sidebar-collapsed' : ''}">
        <header class="top-header">
          <div class="header-left">
            <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Open navigation menu">
              ${icon('menu', 20)}
            </button>
            <div class="header-title-group">
              <h1 class="header-page-title">${esc(t(`nav.${state.activePage}`))}</h1>
              <span class="header-subtitle">${esc(t('brand.name'))} — ${esc(t('brand.subtitle'))}</span>
            </div>
          </div>

          <div class="header-controls">
            ${
              state.offlineMode
                ? `<span class="offline-pill" role="status">${icon('wifiOff', 14)}<span>${esc(t('brand.offlineTag'))}</span></span>`
                : ''
            }
            <div class="lang-toggle" role="group" aria-label="Language selector">
              <button type="button" class="lang-btn ${state.language === 'en' ? 'active' : ''}" data-lang="en">EN</button>
              <button type="button" class="lang-btn ${state.language === 'bn' ? 'active' : ''}" data-lang="bn">বাংলা</button>
            </div>
            <button type="button" class="icon-control-btn" id="header-profile-btn" title="${esc(t('nav.profile'))}">
              ${profileStatusHtml}
            </button>
            <div style="position:relative;">
              <button type="button" class="icon-control-btn" id="header-notif-btn" aria-label="${esc(t('common.notifications'))}" aria-expanded="${state.showNotifs}">
                ${icon('bell', 17)}
                ${pendingReminders.length > 0 ? `<span class="notif-badge">${pendingReminders.length}</span>` : ''}
              </button>
              ${
                state.showNotifs
                  ? `<div class="notif-dropdown" role="region" aria-label="${esc(t('common.notifications'))}">
                      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                        <strong style="font-size:0.9rem;">${esc(t('common.notifications'))}</strong>
                        <button type="button" class="btn btn-ghost btn-sm" id="close-notifs-btn">${esc(t('common.close'))}</button>
                      </div>
                      ${
                        pendingReminders.length === 0
                          ? `<p style="font-size:0.84rem;color:var(--text-muted)">${esc(t('common.noNotifications'))}</p>`
                          : `<div class="list-stack">${pendingReminders
                              .slice(0, 4)
                              .map(
                                (r) => `<div style="padding:8px 10px;border-radius:8px;background:var(--bg-muted);font-size:0.82rem;">
                                  <div style="font-weight:600">${esc(r.medicineName)}</div>
                                  <div style="color:var(--text-muted)">${esc(r.time)} • ${esc(r.days.join(', '))}</div>
                                </div>`
                              )
                              .join('')}</div>`
                      }
                    </div>`
                  : ''
              }
            </div>
          </div>
        </header>

        <main class="page-content" id="page-content">
          ${pageMod.render()}
        </main>
      </div>
    </div>
  `;

  // Shell event bindings
  appRoot.querySelector('#sidebar-collapse-btn')?.addEventListener('click', () => {
    state.sidebarCollapsed = !state.sidebarCollapsed;
    renderApp();
  });

  appRoot.querySelector('#mobile-menu-btn')?.addEventListener('click', () => {
    state.mobileMenuOpen = true;
    renderApp();
  });

  appRoot.querySelector('#mobile-overlay')?.addEventListener('click', () => {
    state.mobileMenuOpen = false;
    renderApp();
  });

  appRoot.querySelectorAll('[data-route]').forEach((btn) => {
    btn.addEventListener('click', () => setActivePage(btn.dataset.route));
  });

  appRoot.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.language = btn.dataset.lang;
      notify();
    });
  });

  appRoot.querySelector('#header-profile-btn')?.addEventListener('click', () => {
    setActivePage('profile');
  });

  appRoot.querySelector('#header-notif-btn')?.addEventListener('click', () => {
    state.showNotifs = !state.showNotifs;
    renderApp();
  });

  appRoot.querySelector('#close-notifs-btn')?.addEventListener('click', () => {
    state.showNotifs = false;
    renderApp();
  });

  // Mount active page events
  const pageContainer = appRoot.querySelector('#page-content');
  if (pageContainer && pageMod.mount) {
    pageMod.mount(pageContainer, renderApp);
  }
}

subscribe(renderApp);
initStore();
renderApp();
