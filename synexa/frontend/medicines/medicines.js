import {
  state,
  t,
  notify,
  addMedicineRecord,
  updateMedicineRecord,
  removeMedicineRecord,
} from '../common/store.js';
import { icon } from '../common/icons.js';
import { esc, renderExampleSelector } from '../common/utils.js';
import { MEDICINE_EXAMPLES, SAMPLE_PHARMACIES } from '../common/predefinedScenarios.js';

const DAYS_LIST = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
let selectedMedExId = MEDICINE_EXAMPLES[0].id;
let previewUrl = null;
let uploadError = '';
let editingMedId = null;
let remDays = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
let notifStatus = '';
let selectedPharmacyId = SAMPLE_PHARMACIES[0].id;

export function render() {
  const cardExamples = MEDICINE_EXAMPLES.map((m) => ({
    id: m.id,
    badge: 'Sample Info',
    title: m.name,
    description: m.ingredient,
    isEmergency: false,
  }));

  const selectedMedInfo = MEDICINE_EXAMPLES.find((m) => m.id === selectedMedExId);
  const selectedPharmacy = SAMPLE_PHARMACIES.find((p) => p.id === selectedPharmacyId);

  return `
    <div class="list-stack" style="gap:20px;">
      <div class="module-intro">
        <div>
          <h2>${esc(t('medicines.title'))}</h2>
          <p>${esc(t('medicines.intro'))}</p>
        </div>
        <span class="prototype-badge">${esc(t('common.sampleDataBadge'))}</span>
      </div>

      ${renderExampleSelector({
        title: t('medicines.examplesTitle'),
        examples: cardExamples,
        selectedId: selectedMedExId,
        showReset: false,
      })}

      ${
        selectedMedInfo
          ? `
        <div class="card list-stack" style="gap:12px;">
          <div class="card-header" style="margin-bottom:0;">
            <h3 class="card-title">${icon('pill', 18, 'color:var(--teal-600)')}<span>${esc(t('medicines.medInfoPanel'))}: ${esc(selectedMedInfo.name)}</span></h3>
            <span class="badge badge-teal">${esc(selectedMedInfo.ingredient)}</span>
          </div>
          <div class="grid-3">
            <div class="list-row" style="flex-direction:column;align-items:flex-start;">
              <span style="font-size:0.8rem;color:var(--text-muted)">${esc(t('medicines.generalUse'))}</span>
              <p style="font-size:0.88rem">${esc(state.language === 'bn' ? selectedMedInfo.useBn : selectedMedInfo.useEn)}</p>
            </div>
            <div class="list-row" style="flex-direction:column;align-items:flex-start;">
              <span style="font-size:0.8rem;color:var(--text-muted)">${esc(t('medicines.precautions'))}</span>
              <p style="font-size:0.88rem">${esc(state.language === 'bn' ? selectedMedInfo.precautionsBn : selectedMedInfo.precautionsEn)}</p>
            </div>
            <div class="list-row" style="flex-direction:column;align-items:flex-start;">
              <span style="font-size:0.8rem;color:var(--text-muted)">${esc(t('medicines.sideEffects'))}</span>
              <p style="font-size:0.88rem">${esc(state.language === 'bn' ? selectedMedInfo.sideEffectsBn : selectedMedInfo.sideEffectsEn)}</p>
            </div>
          </div>
          <div class="alert alert-info">${icon('info', 17)}<span>${esc(t('medicines.noDosageNote'))}</span></div>
        </div>`
          : ''
      }

      <div class="card">
        <div class="card-header" style="margin-bottom:10px;">
          <div>
            <h3 class="card-title">${icon('image', 18, 'color:var(--teal-600)')}<span>${esc(t('medicines.imageShowcaseTitle'))}</span></h3>
            <p class="card-desc">${esc(t('medicines.imageShowcaseDesc'))}</p>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
          <label class="btn btn-outline" style="cursor:pointer;">
            ${icon('image', 16)}<span>${esc(t('medicines.uploadImage'))}</span>
            <input type="file" accept="image/*" id="med-image-input" style="display:none;" />
          </label>
          ${uploadError ? `<span style="color:var(--danger-600);font-size:0.85rem;">${esc(uploadError)}</span>` : ''}
          ${previewUrl ? `<img src="${esc(previewUrl)}" alt="Uploaded medicine preview" style="max-height:110px;border-radius:10px;border:1px solid var(--border-medium);object-fit:contain;" />` : ''}
        </div>
      </div>

      <div class="grid-2">
        <div class="card list-stack" style="gap:14px;">
          <div class="card-header" style="margin-bottom:0;"><h3 class="card-title">${esc(t('medicines.savedMedicines'))}</h3></div>
          <form id="add-med-form" class="list-stack">
            <div class="form-grid">
              <input type="text" id="new-med-name" class="form-input" placeholder="${esc(t('medicines.medName'))}" required />
              <input type="text" id="new-med-notes" class="form-input" placeholder="${esc(t('medicines.medNotes'))}" />
            </div>
            <button type="submit" class="btn btn-teal btn-sm" style="align-self:flex-start;">
              ${icon('plus', 15)}<span>${esc(t('medicines.addMedicine'))}</span>
            </button>
          </form>
          ${
            state.medicines.length === 0
              ? `<p style="font-size:0.86rem;color:var(--text-muted)">No saved medicines yet.</p>`
              : `<div class="list-stack">
                  ${state.medicines
                    .map((m) =>
                      editingMedId === m.id
                        ? `<div class="list-row">
                            <div style="display:flex;gap:8px;flex:1;flex-wrap:wrap;">
                              <input type="text" id="edit-med-name" class="form-input" value="${esc(m.name)}" style="flex:1;" />
                              <input type="text" id="edit-med-notes" class="form-input" value="${esc(m.notes || '')}" style="flex:1;" />
                              <button type="button" class="btn btn-teal btn-sm" data-save-med="${esc(m.id)}">${icon('check', 14)}</button>
                            </div>
                          </div>`
                        : `<div class="list-row">
                            <div>
                              <strong>${esc(m.name)}</strong>
                              ${m.notes ? `<div style="font-size:0.8rem;color:var(--text-muted)">${esc(m.notes)}</div>` : ''}
                            </div>
                            <div style="display:flex;gap:4px;">
                              <button type="button" class="btn btn-ghost btn-sm" data-edit-med="${esc(m.id)}" aria-label="Edit">${icon('edit', 14)}</button>
                              <button type="button" class="btn btn-ghost btn-sm" data-del-med="${esc(m.id)}" aria-label="Delete">${icon('trash', 14)}</button>
                            </div>
                          </div>`
                    )
                    .join('')}
                </div>`
          }
        </div>

        <div class="card list-stack" style="gap:14px;">
          <div class="card-header" style="margin-bottom:0;flex-wrap:wrap;">
            <h3 class="card-title">${icon('clock', 18, 'color:var(--teal-600)')}<span>${esc(t('medicines.remindersTitle'))}</span></h3>
            <button type="button" class="btn btn-outline btn-sm" id="med-notif-btn">
              ${icon('bell', 14)}<span>${esc(t('medicines.notifPermission'))}</span>
            </button>
          </div>
          ${notifStatus ? `<div class="alert alert-info">${esc(notifStatus)}</div>` : ''}

          <form id="add-rem-form" class="list-stack">
            <div class="form-grid">
              <select id="rem-med-select" class="form-select" ${state.medicines.length === 0 ? 'disabled' : ''}>
                ${state.medicines.map((m) => `<option value="${esc(m.id)}">${esc(m.name)}</option>`).join('')}
              </select>
              <input type="time" id="rem-time" class="form-input" value="08:00" />
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${DAYS_LIST.map((d) => `<button type="button" class="btn btn-sm ${remDays.includes(d) ? 'btn-primary' : 'btn-outline'}" data-rem-day="${d}">${d}</button>`).join('')}
            </div>
            <button type="submit" class="btn btn-teal btn-sm" style="align-self:flex-start;" ${state.medicines.length === 0 ? 'disabled' : ''}>
              ${icon('plus', 15)}<span>${esc(t('medicines.addReminder'))}</span>
            </button>
          </form>

          <div class="list-stack">
            ${state.reminders
              .map(
                (r) => `
              <div class="list-row">
                <div>
                  <strong style="text-decoration:${r.completed ? 'line-through' : 'none'}">${esc(r.medicineName)}</strong>
                  <div style="font-size:0.8rem;color:var(--text-muted)">${esc(r.time)} • ${esc(r.days.join(', '))}</div>
                </div>
                <div style="display:flex;gap:6px;align-items:center;">
                  <button type="button" class="btn btn-sm ${r.completed ? 'btn-outline' : 'btn-teal'}" data-toggle-rem="${esc(r.id)}">
                    ${icon('check', 14)}<span>${esc(r.completed ? t('medicines.completed') : t('medicines.markDone'))}</span>
                  </button>
                  <button type="button" class="btn btn-ghost btn-sm" data-del-rem="${esc(r.id)}" aria-label="Delete">${icon('trash', 14)}</button>
                </div>
              </div>`
              )
              .join('')}
          </div>
          <p style="font-size:0.78rem;color:var(--text-muted)">${esc(t('medicines.closedTabNote'))}</p>
        </div>
      </div>

      <div class="card list-stack" style="gap:14px;">
        <div class="card-header" style="margin-bottom:0;">
          <h3 class="card-title">${icon('mapPin', 18, 'color:var(--teal-600)')}<span>${esc(t('medicines.pharmacyTitle'))}</span></h3>
          <span class="badge badge-info">${esc(t('common.sampleDataBadge'))}</span>
        </div>
        <div class="grid-3">
          ${SAMPLE_PHARMACIES.map(
            (p) => `
            <button type="button" class="example-card ${p.id === selectedPharmacyId ? 'selected' : ''}" data-pharmacy-id="${esc(p.id)}">
              <div class="example-card-title">${esc(p.name)}</div>
              <div class="example-card-desc">${esc(p.address)}</div>
              <span class="badge badge-navy" style="align-self:flex-start;">${esc(p.hours)}</span>
            </button>`
          ).join('')}
        </div>
        ${
          selectedPharmacy
            ? `<div class="grid-2">
                <div class="list-row" style="flex-direction:column;align-items:flex-start;gap:8px;">
                  <strong>${esc(selectedPharmacy.name)}</strong>
                  <div>${esc(selectedPharmacy.address)}</div>
                  <div style="color:var(--text-muted)">${esc(selectedPharmacy.phone)}</div>
                  <a href="https://maps.google.com/?q=${encodeURIComponent(selectedPharmacy.name + ' ' + selectedPharmacy.address)}" target="_blank" rel="noreferrer" class="btn btn-outline btn-sm">${esc(t('emergency.directions'))}</a>
                </div>
                <div class="static-map-box" style="min-height:140px;">
                  <div style="font-size:0.78rem;font-weight:700;color:var(--navy-800);">Static Sample Pharmacy Map</div>
                  ${SAMPLE_PHARMACIES.map(
                    (p) => `
                    <div style="position:absolute;left:${p.mapX}%;top:${p.mapY}%;transform:translate(-50%,-50%);background:${p.id === selectedPharmacyId ? 'var(--teal-600)' : '#fff'};color:${p.id === selectedPharmacyId ? '#fff' : 'var(--navy-800)'};border:2px solid var(--teal-600);border-radius:999px;padding:3px 9px;font-size:0.72rem;font-weight:700;">
                      ${esc(p.name.split(' ')[0])}
                    </div>`
                  ).join('')}
                </div>
              </div>`
            : ''
        }
      </div>
    </div>
  `;
}

export function mount(container, rerender) {
  container.querySelectorAll('[data-example-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedMedExId = btn.dataset.exampleId;
      rerender();
    });
  });

  container.querySelector('#med-image-input')?.addEventListener('change', (e) => {
    uploadError = '';
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      uploadError = 'Please select a valid image file (PNG, JPG, WEBP).';
      rerender();
      return;
    }
    previewUrl = URL.createObjectURL(file);
    rerender();
  });

  container.querySelector('#add-med-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = container.querySelector('#new-med-name').value;
    const notes = container.querySelector('#new-med-notes').value;
    if (!name.trim()) return;
    addMedicineRecord({ name, notes });
  });

  container.querySelectorAll('[data-edit-med]').forEach((btn) => {
    btn.addEventListener('click', () => {
      editingMedId = btn.dataset.editMed;
      rerender();
    });
  });

  container.querySelectorAll('[data-save-med]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.saveMed;
      const name = container.querySelector('#edit-med-name').value.trim();
      const notes = container.querySelector('#edit-med-notes').value;
      editingMedId = null;
      if (name) updateMedicineRecord(id, { name, notes });
      else rerender();
    });
  });

  container.querySelectorAll('[data-del-med]').forEach((btn) => {
    btn.addEventListener('click', () => removeMedicineRecord(btn.dataset.delMed));
  });

  container.querySelectorAll('[data-rem-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = btn.dataset.remDay;
      remDays = remDays.includes(d) ? remDays.filter((x) => x !== d) : [...remDays, d];
      rerender();
    });
  });

  container.querySelector('#add-rem-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const medId = container.querySelector('#rem-med-select').value;
    const time = container.querySelector('#rem-time').value;
    const med = state.medicines.find((m) => m.id === medId) || state.medicines[0];
    if (!med) return;
    state.reminders = [
      ...state.reminders,
      {
        id: `rem-${Date.now()}`,
        medicineId: med.id,
        medicineName: med.name,
        time,
        days: remDays.length > 0 ? [...remDays] : ['Daily'],
        completed: false,
      },
    ];
    notify();
  });

  container.querySelectorAll('[data-toggle-rem]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleRem;
      state.reminders = state.reminders.map((r) =>
        r.id === id ? { ...r, completed: !r.completed } : r
      );
      notify();
    });
  });

  container.querySelectorAll('[data-del-rem]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.delRem;
      state.reminders = state.reminders.filter((r) => r.id !== id);
      notify();
    });
  });

  container.querySelector('#med-notif-btn')?.addEventListener('click', async () => {
    if (!('Notification' in window)) {
      notifStatus = 'Browser notifications are not supported in this browser.';
      rerender();
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      notifStatus = 'Browser notifications enabled for active SYNEXA tabs.';
      new Notification('SYNEXA Reminder Test', { body: 'Local medicine notifications are enabled.' });
    } else {
      notifStatus = 'Notification permission denied. Reminders still display inside SYNEXA.';
    }
    rerender();
  });

  container.querySelectorAll('[data-pharmacy-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedPharmacyId = btn.dataset.pharmacyId;
      rerender();
    });
  });
}
