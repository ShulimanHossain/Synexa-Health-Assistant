import { state, t, setActivePage } from '../common/store.js';
import { icon } from '../common/icons.js';
import { esc } from '../common/utils.js';
import { ENV_SCENARIOS } from '../common/predefinedScenarios.js';

export function render() {
  const districtScenario =
    ENV_SCENARIOS.find((s) => s.district === state.selectedDistrict) || ENV_SCENARIOS[0];
  const pendingReminders = state.reminders.filter((r) => !r.completed);
  const activeSharingCount = Object.values(state.familyPrefs).filter(Boolean).length;

  let profileBody = '';
  if (!state.hasProfile) {
    profileBody = `<div class="alert alert-info">${icon('userCheck', 18)}<div>${esc(t('dashboard.profileSetupMsg'))}</div></div>`;
  } else if (!state.isUnlocked) {
    profileBody = `<div class="alert alert-warning">${icon('lock', 18)}<div>${esc(t('dashboard.profileLockedMsg'))}</div></div>`;
  } else {
    const condText = state.profileData?.noKnownConditions
      ? t('profile.noConditions')
      : (state.profileData?.conditions || []).join(', ') || '—';
    profileBody = `
      <div class="list-stack" style="gap:8px;">
        <div class="list-row"><span style="color:var(--text-muted)">${esc(t('profile.age'))}</span><strong>${esc(state.profileData?.age || '—')}</strong></div>
        <div class="list-row"><span style="color:var(--text-muted)">${esc(t('common.district'))}</span><strong>${esc(t(`districts.${state.profileData?.district || state.selectedDistrict}`))}</strong></div>
        <div class="list-row"><span style="color:var(--text-muted)">${esc(t('profile.conditions'))}</span><strong>${esc(condText)}</strong></div>
      </div>`;
  }

  return `
    <div class="list-stack" style="gap:20px;">
      <div class="module-intro">
        <div>
          <h2>${esc(t('dashboard.welcome'))}</h2>
          <p>${esc(t('dashboard.welcomeSub'))}</p>
        </div>
        <span class="prototype-badge">${esc(t('brand.prototypeTag'))}</span>
      </div>

      <div class="card">
        <div class="card-header" style="margin-bottom:12px;">
          <h3 class="card-title">${esc(t('dashboard.quickActions'))}</h3>
        </div>
        <div class="grid-4">
          <button type="button" class="btn btn-teal" data-nav="symptoms">${icon('stethoscope', 17)}<span>${esc(t('dashboard.checkSymptoms'))}</span></button>
          <button type="button" class="btn btn-danger" data-nav="emergency">${icon('alertTriangle', 17)}<span>${esc(t('dashboard.emergencyHelp'))}</span></button>
          <button type="button" class="btn btn-primary" data-nav="assistant">${icon('bot', 17)}<span>${esc(t('dashboard.askAssistant'))}</span></button>
          <button type="button" class="btn btn-outline" data-nav="medicines">${icon('pill', 17)}<span>${esc(t('dashboard.manageMeds'))}</span></button>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">
              ${state.isUnlocked ? icon('unlock', 18, 'color:var(--success-600)') : icon('lock', 18, 'color:var(--warning-600)')}
              <span>${esc(t('dashboard.profileSummary'))}</span>
            </h3>
            <button type="button" class="btn btn-outline btn-sm" data-nav="profile">
              <span>${esc(t('common.openProfile'))}</span>${icon('arrowRight', 14)}
            </button>
          </div>
          ${profileBody}
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">${icon('cloudSun', 18, 'color:var(--teal-600)')}<span>${esc(t('dashboard.envOverview'))}</span></h3>
            <span class="badge badge-navy">${esc(t(`districts.${districtScenario.district}`))}</span>
          </div>
          <div class="grid-2" style="gap:10px;">
            ${(['heat', 'flood', 'air', 'dengue']).map((key) => {
              const item = districtScenario.risks[key];
              const cls = item.level === 'High' ? 'badge-danger' : item.level === 'Moderate' ? 'badge-warning' : 'badge-success';
              return `
                <div class="list-row" style="padding:10px 12px;">
                  <div>
                    <div style="font-size:0.82rem;color:var(--text-muted)">${esc(t(`environment.categories.${key}`))}</div>
                    <div style="font-weight:700;font-size:0.9rem">${esc(item.indicator)}</div>
                  </div>
                  <span class="badge ${cls}">${esc(t(`environment.levels.${item.level}`))}</span>
                </div>`;
            }).join('')}
          </div>
          <div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;">
            <span class="badge badge-info">${esc(t('common.sampleDataBadge'))}</span>
            <button type="button" class="btn btn-ghost btn-sm" data-nav="environment"><span>${esc(t('nav.environment'))}</span>${icon('arrowRight', 14)}</button>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">${icon('clock', 18, 'color:var(--teal-600)')}<span>${esc(t('dashboard.upcomingReminders'))}</span></h3>
            <button type="button" class="btn btn-ghost btn-sm" data-nav="medicines"><span>${esc(t('nav.medicines'))}</span>${icon('arrowRight', 14)}</button>
          </div>
          ${
            pendingReminders.length === 0
              ? `<p style="font-size:0.88rem;color:var(--text-muted)">${esc(t('dashboard.noReminders'))}</p>`
              : `<div class="list-stack">${pendingReminders.slice(0, 3).map((r) => `
                  <div class="list-row">
                    <div><strong>${esc(r.medicineName)}</strong><div style="font-size:0.8rem;color:var(--text-muted)">${esc(r.days.join(', '))}</div></div>
                    <span class="badge badge-teal">${esc(r.time)}</span>
                  </div>`).join('')}</div>`
          }
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">${icon('users', 18, 'color:var(--teal-600)')}<span>${esc(t('dashboard.familyStatus'))}</span></h3>
            <button type="button" class="btn btn-ghost btn-sm" data-nav="family"><span>${esc(t('nav.family'))}</span>${icon('arrowRight', 14)}</button>
          </div>
          <div class="list-row" style="margin-bottom:14px;">
            <span>${activeSharingCount} / 4 ${esc(t('dashboard.activeCategories'))}</span>
            <span class="badge ${activeSharingCount > 0 ? 'badge-success' : 'badge-navy'}">${esc(activeSharingCount > 0 ? t('common.enabled') : t('common.disabled'))}</span>
          </div>
          <h4 style="font-size:0.9rem;font-weight:700;margin-bottom:8px;display:flex;align-items:center;gap:6px;">
            ${icon('shieldCheck', 16, 'color:var(--navy-700)')}<span>${esc(t('dashboard.recentPrivacy'))}</span>
          </h4>
          ${
            state.privacyLogs.length === 0
              ? `<p style="font-size:0.84rem;color:var(--text-muted)">${state.language === 'bn' ? 'এখনো কোনো গোপনীয়তা লগ রেকর্ড হয়নি।' : 'No privacy activity recorded yet.'}</p>`
              : `<div class="list-stack">${state.privacyLogs.slice(0, 2).map((log) => `
                  <div class="list-row" style="padding:8px 12px;">
                    <div style="font-size:0.83rem;"><strong>${esc(log.action)}</strong><div style="color:var(--text-muted)">${esc(log.detail)}</div></div>
                    <span class="badge badge-navy">${esc(log.timestamp)}</span>
                  </div>`).join('')}</div>`
          }
        </div>
      </div>
    </div>
  `;
}

export function mount(container) {
  container.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => setActivePage(btn.dataset.nav));
  });
}
