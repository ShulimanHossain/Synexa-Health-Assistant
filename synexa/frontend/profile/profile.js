import {
  state,
  t,
  createProfileWithPin,
  unlockProfile,
  updateProfile,
  lockProfile,
  resetProfileDemo,
} from '../common/store.js';
import { icon } from '../common/icons.js';
import { esc } from '../common/utils.js';
import { DISTRICTS } from '../common/predefinedScenarios.js';

let draftAge = '34';
let draftDistrict = 'Dhaka';
let draftContact = '+880-1700-000000';
let draftNoCond = false;
let draftConditions = ['Hypertension'];
let draftMeds = ['Paracetamol 500mg'];
let editingCondIdx = null;
let editingMedIdx = null;
let editMode = false;
let errorMsg = '';
let successMsg = '';
let busy = false;

function syncFromUnlocked() {
  if (state.isUnlocked && state.profileData) {
    draftAge = state.profileData.age || '';
    draftDistrict = state.profileData.district || 'Dhaka';
    draftContact = state.profileData.emergencyContact || '';
    draftNoCond = Boolean(state.profileData.noKnownConditions);
    draftConditions = [...(state.profileData.conditions || [])];
    draftMeds = [...(state.profileData.medicines || [])];
  }
}

export function render() {
  let mainSection = '';

  if (!state.hasProfile) {
    mainSection = `
      <form id="prof-setup-form" class="card list-stack" style="gap:18px;">
        <div class="card-header" style="margin-bottom:0;">
          <h3 class="card-title">${icon('key', 18, 'color:var(--teal-600)')}<span>${esc(t('profile.setupTitle'))}</span></h3>
        </div>
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="setup-pin">${esc(t('profile.createPin'))}</label>
            <input id="setup-pin" type="password" inputmode="numeric" maxlength="4" class="form-input" placeholder="••••" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="confirm-pin">${esc(t('profile.confirmPin'))}</label>
            <input id="confirm-pin" type="password" inputmode="numeric" maxlength="4" class="form-input" placeholder="••••" required />
          </div>
        </div>
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="setup-age">${esc(t('profile.age'))}</label>
            <input id="setup-age" type="number" min="1" max="120" class="form-input" value="${esc(draftAge)}" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="setup-district">${esc(t('common.district'))}</label>
            <select id="setup-district" class="form-select">
              ${DISTRICTS.map((d) => `<option value="${esc(d)}" ${d === draftDistrict ? 'selected' : ''}>${esc(t(`districts.${d}`))}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label" for="setup-contact">${esc(t('profile.emergencyContact'))}</label>
          <input id="setup-contact" type="tel" class="form-input" value="${esc(draftContact)}" />
        </div>
        <div class="form-group">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <span class="form-label">${esc(t('profile.conditions'))}</span>
            <label style="display:flex;align-items:center;gap:6px;font-size:0.84rem;cursor:pointer;">
              <input type="checkbox" id="prof-no-cond" ${draftNoCond ? 'checked' : ''} />
              <span>${esc(t('profile.noConditions'))}</span>
            </label>
          </div>
          ${
            !draftNoCond
              ? `<div style="display:flex;gap:8px;">
                  <input type="text" id="new-cond-input" class="form-input" placeholder="e.g., Diabetes, Asthma" />
                  <button type="button" class="btn btn-outline" id="add-cond-btn">${icon('plus', 16)}<span>${esc(t('common.add'))}</span></button>
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px;">
                  ${draftConditions
                    .map(
                      (c, i) => `<span class="badge badge-navy" style="padding:6px 10px;">
                        ${esc(c)}
                        <button type="button" data-rm-cond="${i}" style="border:none;background:transparent;cursor:pointer;padding:0;margin-left:4px;" aria-label="Remove">${icon('x', 13)}</button>
                      </span>`
                    )
                    .join('')}
                </div>`
              : ''
          }
        </div>
        <div class="form-group">
          <span class="form-label">${esc(t('profile.medicines'))}</span>
          <div style="display:flex;gap:8px;">
            <input type="text" id="new-pmed-input" class="form-input" placeholder="e.g., Metformin 500mg" />
            <button type="button" class="btn btn-outline" id="add-pmed-btn">${icon('plus', 16)}<span>${esc(t('common.add'))}</span></button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px;">
            ${draftMeds
              .map(
                (m, i) => `<span class="badge badge-teal" style="padding:6px 10px;">
                  ${esc(m)}
                  <button type="button" data-rm-pmed="${i}" style="border:none;background:transparent;cursor:pointer;padding:0;margin-left:4px;" aria-label="Remove">${icon('x', 13)}</button>
                </span>`
              )
              .join('')}
          </div>
        </div>
        <div>
          <button type="submit" class="btn btn-teal" ${busy ? 'disabled' : ''}>${icon('lock', 16)}<span>${esc(t('common.save'))}</span></button>
        </div>
      </form>`;
  } else if (!state.isUnlocked) {
    mainSection = `
      <div class="card" style="max-width:460px;">
        <div class="card-header">
          <h3 class="card-title">${icon('lock', 18, 'color:var(--warning-600)')}<span>${esc(t('profile.unlockTitle'))}</span></h3>
        </div>
        <form id="prof-unlock-form" class="list-stack">
          <div class="form-group">
            <label class="form-label" for="unlock-pin">${esc(t('profile.enterPin'))}</label>
            <input id="unlock-pin" type="password" inputmode="numeric" maxlength="4" class="form-input" placeholder="••••" required />
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="submit" class="btn btn-teal" ${busy ? 'disabled' : ''}>${icon('unlock', 16)}<span>${esc(t('common.unlock'))}</span></button>
            <button type="button" class="btn btn-outline" id="prof-reset-demo" ${busy ? 'disabled' : ''}>${icon('rotateCcw', 15)}<span>${esc(t('profile.resetPinDemo'))}</span></button>
          </div>
        </form>
      </div>`;
  } else if (state.profileData) {
    const p = state.profileData;
    mainSection = `
      <div class="card list-stack" style="gap:16px;">
        <div class="card-header" style="margin-bottom:0;">
          <h3 class="card-title">${icon('unlock', 18, 'color:var(--success-600)')}<span>${esc(t('nav.profile'))}</span></h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${!editMode ? `<button type="button" class="btn btn-outline btn-sm" id="prof-enter-edit">${icon('edit', 15)}<span>${esc(t('common.edit'))}</span></button>` : ''}
            <button type="button" class="btn btn-primary btn-sm" id="prof-lock-btn">${icon('lock', 15)}<span>${esc(t('common.lock'))}</span></button>
          </div>
        </div>
        ${
          !editMode
            ? `<div class="grid-2">
                <div class="list-row"><span style="color:var(--text-muted)">${esc(t('profile.age'))}</span><strong>${esc(p.age)}</strong></div>
                <div class="list-row"><span style="color:var(--text-muted)">${esc(t('common.district'))}</span><strong>${esc(t(`districts.${p.district}`))}</strong></div>
                <div class="list-row"><span style="color:var(--text-muted)">${esc(t('profile.emergencyContact'))}</span><strong>${esc(p.emergencyContact || '—')}</strong></div>
                <div class="list-row"><span style="color:var(--text-muted)">${esc(t('profile.conditions'))}</span><strong>${esc(p.noKnownConditions ? t('profile.noConditions') : (p.conditions || []).join(', ') || '—')}</strong></div>
                <div class="list-row" style="grid-column:1/-1;"><span style="color:var(--text-muted)">${esc(t('profile.medicines'))}</span><strong>${esc((p.medicines || []).join(', ') || '—')}</strong></div>
              </div>`
            : `<form id="prof-edit-form" class="list-stack">
                <div class="form-grid">
                  <div class="form-group">
                    <label class="form-label" for="edit-age">${esc(t('profile.age'))}</label>
                    <input id="edit-age" type="number" min="1" max="120" class="form-input" value="${esc(draftAge)}" required />
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="edit-district">${esc(t('common.district'))}</label>
                    <select id="edit-district" class="form-select">
                      ${DISTRICTS.map((d) => `<option value="${esc(d)}" ${d === draftDistrict ? 'selected' : ''}>${esc(t(`districts.${d}`))}</option>`).join('')}
                    </select>
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label" for="edit-contact">${esc(t('profile.emergencyContact'))}</label>
                  <input id="edit-contact" type="tel" class="form-input" value="${esc(draftContact)}" />
                </div>
                <div class="form-group">
                  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                    <span class="form-label">${esc(t('profile.conditions'))}</span>
                    <label style="display:flex;align-items:center;gap:6px;font-size:0.84rem;cursor:pointer;">
                      <input type="checkbox" id="prof-no-cond" ${draftNoCond ? 'checked' : ''} />
                      <span>${esc(t('profile.noConditions'))}</span>
                    </label>
                  </div>
                  ${
                    !draftNoCond
                      ? `<div style="display:flex;gap:8px;">
                          <input type="text" id="new-cond-input" class="form-input" placeholder="${esc(t('profile.addCondition'))}" />
                          <button type="button" class="btn btn-outline" id="add-cond-btn">${icon('plus', 16)}</button>
                        </div>
                        ${draftConditions
                          .map((c, idx) =>
                            editingCondIdx === idx
                              ? `<div class="list-row" style="padding:8px 12px;"><div style="display:flex;gap:8px;flex:1;"><input type="text" id="edit-cond-val" class="form-input" value="${esc(c)}" /><button type="button" class="btn btn-teal btn-sm" data-save-cond="${idx}">${icon('check', 14)}</button></div></div>`
                              : `<div class="list-row" style="padding:8px 12px;"><span>${esc(c)}</span><div style="display:flex;gap:6px;"><button type="button" class="btn btn-ghost btn-sm" data-edit-cond="${idx}">${icon('edit', 14)}</button><button type="button" class="btn btn-ghost btn-sm" data-rm-cond="${idx}">${icon('trash', 14)}</button></div></div>`
                          )
                          .join('')}`
                      : ''
                  }
                </div>
                <div class="form-group">
                  <span class="form-label">${esc(t('profile.medicines'))}</span>
                  <div style="display:flex;gap:8px;">
                    <input type="text" id="new-pmed-input" class="form-input" placeholder="${esc(t('profile.addMedicine'))}" />
                    <button type="button" class="btn btn-outline" id="add-pmed-btn">${icon('plus', 16)}</button>
                  </div>
                  ${draftMeds
                    .map((m, idx) =>
                      editingMedIdx === idx
                        ? `<div class="list-row" style="padding:8px 12px;"><div style="display:flex;gap:8px;flex:1;"><input type="text" id="edit-pmed-val" class="form-input" value="${esc(m)}" /><button type="button" class="btn btn-teal btn-sm" data-save-pmed="${idx}">${icon('check', 14)}</button></div></div>`
                        : `<div class="list-row" style="padding:8px 12px;"><span>${esc(m)}</span><div style="display:flex;gap:6px;"><button type="button" class="btn btn-ghost btn-sm" data-edit-pmed="${idx}">${icon('edit', 14)}</button><button type="button" class="btn btn-ghost btn-sm" data-rm-pmed="${idx}">${icon('trash', 14)}</button></div></div>`
                    )
                    .join('')}
                </div>
                <div style="display:flex;gap:10px;">
                  <button type="submit" class="btn btn-teal" ${busy ? 'disabled' : ''}>${icon('check', 16)}<span>${esc(t('common.save'))}</span></button>
                  <button type="button" class="btn btn-outline" id="prof-cancel-edit">${esc(t('common.cancel'))}</button>
                </div>
              </form>`
        }
      </div>`;
  }

  return `
    <div class="list-stack" style="gap:20px;">
      <div class="module-intro">
        <div>
          <h2>${esc(t('profile.title'))}</h2>
          <p>${esc(t('profile.intro'))}</p>
        </div>
        <span class="prototype-badge">PBKDF2 + AES-GCM</span>
      </div>

      <div class="alert alert-info">${icon('info', 18)}<div>${esc(t('profile.cryptoDisclaimer'))}</div></div>
      ${errorMsg ? `<div class="alert alert-danger" role="alert"><span>${esc(errorMsg)}</span></div>` : ''}
      ${successMsg ? `<div class="alert alert-success" role="status"><span>${esc(successMsg)}</span></div>` : ''}

      ${mainSection}

      <div class="grid-2">
        <div class="card">
          <div class="card-header"><h3 class="card-title">${icon('hardDrive', 18, 'color:var(--teal-600)')}<span>${esc(t('profile.storageStatus'))}</span></h3></div>
          <div class="list-stack" style="gap:8px;font-size:0.88rem;">
            <div class="list-row"><span style="color:var(--text-muted)">Storage Location</span><strong>${esc(t('profile.storageLocation'))}</strong></div>
            <div class="list-row"><span style="color:var(--text-muted)">Storage Type</span><strong>${esc(t('profile.storageType'))}</strong></div>
            <div class="list-row"><span style="color:var(--text-muted)">Cloud Synchronization</span><span class="badge badge-navy">${esc(t('profile.cloudSync'))}</span></div>
            <div class="list-row"><span style="color:var(--text-muted)">Data Status</span><span class="badge ${state.hasProfile ? 'badge-success' : 'badge-warning'}">${state.hasProfile ? 'Encrypted Record Present' : 'No Profile Saved'}</span></div>
            <div class="list-row"><span style="color:var(--text-muted)">Secure Session Status</span><span class="badge ${state.isUnlocked ? 'badge-success' : 'badge-warning'}">${esc(state.isUnlocked ? t('common.unlocked') : t('common.locked'))}</span></div>
            ${state.profileMeta?.updatedAt ? `<div class="list-row"><span style="color:var(--text-muted)">Last Encrypted</span><span>${esc(new Date(state.profileMeta.updatedAt).toLocaleString())}</span></div>` : ''}
          </div>
        </div>
        <div class="card">
          <div class="card-header"><h3 class="card-title">${esc(t('profile.securityLog'))}</h3></div>
          ${
            state.securityLogs.length === 0
              ? `<p style="font-size:0.86rem;color:var(--text-muted)">No local security events recorded yet.</p>`
              : `<div class="list-stack" style="max-height:240px;overflow-y:auto;">${state.securityLogs
                  .map((l) => `<div class="list-row" style="padding:8px 12px;font-size:0.83rem;"><span>${esc(l.event)}</span><span style="color:var(--text-muted);white-space:nowrap;">${esc(l.timestamp)}</span></div>`)
                  .join('')}</div>`
          }
        </div>
      </div>
    </div>
  `;
}

export function mount(container, rerender) {
  const isPin = (v) => /^\d{4}$/.test(v);

  const captureDraftBasics = (prefix) => {
    const ageEl = container.querySelector(`#${prefix}-age`);
    const distEl = container.querySelector(`#${prefix}-district`);
    const contactEl = container.querySelector(`#${prefix}-contact`);
    if (ageEl) draftAge = ageEl.value;
    if (distEl) draftDistrict = distEl.value;
    if (contactEl) draftContact = contactEl.value;
  };

  container.querySelector('#prof-no-cond')?.addEventListener('change', (e) => {
    captureDraftBasics(state.hasProfile ? 'edit' : 'setup');
    draftNoCond = e.target.checked;
    rerender();
  });

  container.querySelector('#add-cond-btn')?.addEventListener('click', () => {
    captureDraftBasics(state.hasProfile ? 'edit' : 'setup');
    const val = container.querySelector('#new-cond-input')?.value.trim();
    if (!val) return;
    draftNoCond = false;
    draftConditions.push(val);
    rerender();
  });

  container.querySelectorAll('[data-rm-cond]').forEach((btn) => {
    btn.addEventListener('click', () => {
      captureDraftBasics(state.hasProfile ? 'edit' : 'setup');
      draftConditions.splice(Number(btn.dataset.rmCond), 1);
      rerender();
    });
  });

  container.querySelectorAll('[data-edit-cond]').forEach((btn) => {
    btn.addEventListener('click', () => {
      captureDraftBasics('edit');
      editingCondIdx = Number(btn.dataset.editCond);
      rerender();
    });
  });

  container.querySelectorAll('[data-save-cond]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.saveCond);
      const val = container.querySelector('#edit-cond-val')?.value.trim();
      if (val) draftConditions[idx] = val;
      editingCondIdx = null;
      rerender();
    });
  });

  container.querySelector('#add-pmed-btn')?.addEventListener('click', () => {
    captureDraftBasics(state.hasProfile ? 'edit' : 'setup');
    const val = container.querySelector('#new-pmed-input')?.value.trim();
    if (!val) return;
    draftMeds.push(val);
    rerender();
  });

  container.querySelectorAll('[data-rm-pmed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      captureDraftBasics(state.hasProfile ? 'edit' : 'setup');
      draftMeds.splice(Number(btn.dataset.rmPmed), 1);
      rerender();
    });
  });

  container.querySelectorAll('[data-edit-pmed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      captureDraftBasics('edit');
      editingMedIdx = Number(btn.dataset.editPmed);
      rerender();
    });
  });

  container.querySelectorAll('[data-save-pmed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.savePmed);
      const val = container.querySelector('#edit-pmed-val')?.value.trim();
      if (val) draftMeds[idx] = val;
      editingMedIdx = null;
      rerender();
    });
  });

  container.querySelector('#prof-setup-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorMsg = '';
    successMsg = '';
    captureDraftBasics('setup');
    const pin = container.querySelector('#setup-pin').value.replace(/\D/g, '');
    const confirm = container.querySelector('#confirm-pin').value.replace(/\D/g, '');
    if (!isPin(pin) || !isPin(confirm)) {
      errorMsg = t('profile.pinInvalid');
      rerender();
      return;
    }
    if (pin !== confirm) {
      errorMsg = t('profile.pinMismatch');
      rerender();
      return;
    }
    if (!draftAge || Number(draftAge) <= 0 || Number(draftAge) > 120) {
      errorMsg = 'Please enter a valid age (1–120).';
      rerender();
      return;
    }
    busy = true;
    rerender();
    try {
      await createProfileWithPin(pin, {
        age: String(draftAge),
        district: draftDistrict,
        emergencyContact: draftContact.trim(),
        noKnownConditions: draftNoCond,
        conditions: draftNoCond ? [] : [...draftConditions],
        medicines: [...draftMeds],
      });
      successMsg = 'Encrypted local profile created and unlocked.';
    } catch (err) {
      errorMsg = err.message || 'Failed to save encrypted profile.';
    } finally {
      busy = false;
      rerender();
    }
  });

  container.querySelector('#prof-unlock-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorMsg = '';
    successMsg = '';
    const pin = container.querySelector('#unlock-pin').value.replace(/\D/g, '');
    if (!isPin(pin)) {
      errorMsg = t('profile.pinInvalid');
      rerender();
      return;
    }
    busy = true;
    rerender();
    try {
      await unlockProfile(pin);
      syncFromUnlocked();
      editMode = false;
    } catch {
      errorMsg = t('profile.wrongPin');
    } finally {
      busy = false;
      rerender();
    }
  });

  container.querySelector('#prof-reset-demo')?.addEventListener('click', async () => {
    errorMsg = '';
    successMsg = '';
    await resetProfileDemo();
  });

  container.querySelector('#prof-enter-edit')?.addEventListener('click', () => {
    syncFromUnlocked();
    editMode = true;
    rerender();
  });

  container.querySelector('#prof-cancel-edit')?.addEventListener('click', () => {
    syncFromUnlocked();
    editMode = false;
    errorMsg = '';
    rerender();
  });

  container.querySelector('#prof-lock-btn')?.addEventListener('click', () => {
    editMode = false;
    lockProfile();
  });

  container.querySelector('#prof-edit-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorMsg = '';
    successMsg = '';
    captureDraftBasics('edit');
    if (!draftAge || Number(draftAge) <= 0 || Number(draftAge) > 120) {
      errorMsg = 'Please enter a valid age (1–120).';
      rerender();
      return;
    }
    busy = true;
    rerender();
    try {
      await updateProfile({
        age: String(draftAge),
        district: draftDistrict,
        emergencyContact: draftContact.trim(),
        noKnownConditions: draftNoCond,
        conditions: draftNoCond ? [] : [...draftConditions],
        medicines: [...draftMeds],
      });
      editMode = false;
      successMsg = 'Profile updated and re-encrypted locally.';
    } catch (err) {
      errorMsg = err.message || 'Failed to update profile.';
    } finally {
      busy = false;
      rerender();
    }
  });
}
