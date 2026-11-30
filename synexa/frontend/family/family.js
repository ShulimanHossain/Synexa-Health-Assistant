import { state, t, notify, addFamilyHistory, addPrivacyLog } from '../common/store.js';
import { icon } from '../common/icons.js';
import { esc, renderExampleSelector } from '../common/utils.js';
import { FAMILY_EXAMPLES } from '../common/predefinedScenarios.js';

let selectedId = null;
let oneTimeCode = 'SYN-4829';
let copied = false;
let isConnected = false;
let draftPrefs = null;
let showRevokeConfirm = false;
let statusMsg = '';

export function render() {
  if (!draftPrefs) draftPrefs = { ...state.familyPrefs };

  const cardExamples = FAMILY_EXAMPLES.map((ex) => ({
    id: ex.id,
    badge: t(`family.categories.${ex.category}`),
    title: state.language === 'bn' ? ex.titleBn : ex.titleEn,
    description: state.language === 'bn' ? ex.descBn : ex.descEn,
    isEmergency: false,
  }));

  const selectedScenario = FAMILY_EXAMPLES.find((f) => f.id === selectedId);

  return `
    <div class="list-stack" style="gap:20px;">
      <div class="module-intro">
        <div>
          <h2>${esc(t('family.title'))}</h2>
          <p>${esc(t('family.intro'))}</p>
        </div>
        <span class="prototype-badge">${esc(t('common.simulatedBadge'))}</span>
      </div>

      <div class="alert alert-info">${icon('info', 18)}<span>${esc(t('family.simulatedNote'))}</span></div>
      ${statusMsg ? `<div class="alert alert-success">${esc(statusMsg)}</div>` : ''}

      ${renderExampleSelector({ examples: cardExamples, selectedId })}

      ${
        selectedScenario
          ? `<div class="card">
              <div class="card-header" style="margin-bottom:8px;">
                <h3 class="card-title">${icon('users', 18, 'color:var(--teal-600)')}<span>${esc(state.language === 'bn' ? selectedScenario.titleBn : selectedScenario.titleEn)}</span></h3>
                <span class="badge badge-teal">${esc(t('common.simulatedBadge'))}</span>
              </div>
              <p>${esc(state.language === 'bn' ? selectedScenario.payloadBn : selectedScenario.payloadEn)}</p>
            </div>`
          : ''
      }

      <div class="grid-2">
        <div class="card list-stack" style="gap:14px;">
          <div class="card-header" style="margin-bottom:0;">
            <h3 class="card-title">${icon('key', 18, 'color:var(--teal-600)')}<span>${esc(t('family.linkingTitle'))}</span></h3>
            ${isConnected ? `<span class="badge badge-success">${esc(t('family.connectedStatus'))}</span>` : ''}
          </div>
          <div class="list-row">
            <strong style="font-size:1.15rem;letter-spacing:0.08em;">${esc(oneTimeCode)}</strong>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn btn-outline btn-sm" id="fam-copy-code">
                ${icon(copied ? 'check' : 'copy', 14)}<span>${esc(copied ? t('family.copied') : t('family.copyCode'))}</span>
              </button>
              <button type="button" class="btn btn-primary btn-sm" id="fam-gen-code">${esc(t('family.generateCode'))}</button>
            </div>
          </div>
          <form id="fam-connect-form" style="display:flex;gap:8px;">
            <input type="text" id="fam-input-code" class="form-input" placeholder="${esc(t('family.enterCode'))}" />
            <button type="submit" class="btn btn-teal">${esc(t('family.connectDevice'))}</button>
          </form>
        </div>

        <div class="card list-stack" style="gap:12px;">
          <div class="card-header" style="margin-bottom:0;"><h3 class="card-title">${esc(t('family.preferencesTitle'))}</h3></div>
          ${Object.keys(draftPrefs)
            .map(
              (key) => `
            <label class="list-row" style="cursor:pointer;">
              <span>${esc(t(`family.categories.${key}`))}</span>
              <input type="checkbox" data-pref-key="${esc(key)}" ${draftPrefs[key] ? 'checked' : ''} />
            </label>`
            )
            .join('')}
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:4px;">
            <button type="button" class="btn btn-teal" id="fam-save-prefs">${icon('check', 16)}<span>${esc(t('family.savePrefs'))}</span></button>
            <button type="button" class="btn btn-danger" id="fam-revoke-btn">${esc(t('family.revokeAll'))}</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header" style="margin-bottom:10px;"><h3 class="card-title">${esc(t('family.historyTitle'))}</h3></div>
        ${
          state.familyHistory.length === 0
            ? `<p style="font-size:0.86rem;color:var(--text-muted)">No family-sharing preference changes recorded yet.</p>`
            : `<div class="list-stack">${state.familyHistory
                .map((h) => `<div class="list-row" style="padding:8px 12px;"><span>${esc(h.message)}</span><span class="badge badge-navy">${esc(h.timestamp)}</span></div>`)
                .join('')}</div>`
        }
      </div>

      ${
        showRevokeConfirm
          ? `<div class="modal-backdrop" role="dialog" aria-modal="true">
              <div class="modal-card">
                <h3>${esc(t('family.revokeAll'))}</h3>
                <p>${esc(t('family.revokeConfirm'))}</p>
                <div style="display:flex;justify-content:flex-end;gap:10px;">
                  <button type="button" class="btn btn-outline" id="fam-revoke-cancel">${esc(t('common.cancel'))}</button>
                  <button type="button" class="btn btn-danger" id="fam-revoke-confirm">${esc(t('common.confirm'))}</button>
                </div>
              </div>
            </div>`
          : ''
      }
    </div>
  `;
}

export function mount(container, rerender) {
  container.querySelector('[data-example-reset]')?.addEventListener('click', () => {
    selectedId = null;
    rerender();
  });

  container.querySelectorAll('[data-example-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedId = btn.dataset.exampleId;
      rerender();
    });
  });

  container.querySelector('#fam-gen-code')?.addEventListener('click', () => {
    oneTimeCode = `SYN-${Math.floor(1000 + Math.random() * 9000)}`;
    copied = false;
    rerender();
  });

  container.querySelector('#fam-copy-code')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(oneTimeCode);
    } catch {
      // ignore
    }
    copied = true;
    rerender();
    window.setTimeout(() => {
      copied = false;
      rerender();
    }, 1800);
  });

  container.querySelector('#fam-connect-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = container.querySelector('#fam-input-code').value.trim();
    if (!val) return;
    isConnected = true;
    addFamilyHistory(`Simulated device linked using code ${val.toUpperCase()}.`);
    addPrivacyLog('Family Linking (Simulated)', `Simulated link established with code ${val}.`, 'allowed');
  });

  container.querySelectorAll('input[data-pref-key]').forEach((chk) => {
    chk.addEventListener('change', (e) => {
      draftPrefs[e.target.dataset.prefKey] = e.target.checked;
    });
  });

  container.querySelector('#fam-save-prefs')?.addEventListener('click', () => {
    state.familyPrefs = { ...draftPrefs };
    addFamilyHistory('Updated local family-sharing preferences.');
    statusMsg = 'Sharing preferences saved locally.';
    addPrivacyLog('Family Preferences', 'Sharing category toggles saved locally.', 'allowed');
  });

  container.querySelector('#fam-revoke-btn')?.addEventListener('click', () => {
    showRevokeConfirm = true;
    rerender();
  });

  container.querySelector('#fam-revoke-cancel')?.addEventListener('click', () => {
    showRevokeConfirm = false;
    rerender();
  });

  container.querySelector('#fam-revoke-confirm')?.addEventListener('click', () => {
    const allOff = {
      emergencyAlerts: false,
      healthUpdates: false,
      medicineReminders: false,
      environmentalAlerts: false,
    };
    draftPrefs = { ...allOff };
    state.familyPrefs = { ...allOff };
    isConnected = false;
    showRevokeConfirm = false;
    statusMsg = 'All family-sharing categories have been revoked.';
    addFamilyHistory('Revoked all family-sharing permissions.');
    addPrivacyLog('Family Sharing Revoked', 'All sharing categories disabled.', 'blocked');
    notify();
  });
}
