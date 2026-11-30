import { state, t, setActivePage, notify } from '../common/store.js';
import { icon } from '../common/icons.js';
import { esc, renderExampleSelector } from '../common/utils.js';
import { EMERGENCY_EXAMPLES, SAMPLE_HOSPITALS, DISTRICTS } from '../common/predefinedScenarios.js';

let selectedId = null;
let showHospitals = false;
let locationMsg = '';

export function render() {
  const cardExamples = EMERGENCY_EXAMPLES.map((ex) => ({
    id: ex.id,
    badge: ex.subject,
    title: state.language === 'bn' ? ex.titleBn : ex.titleEn,
    description: state.language === 'bn' ? ex.descBn : ex.descEn,
    isEmergency: true,
  }));

  const selectedScenario = EMERGENCY_EXAMPLES.find((e) => e.id === selectedId);
  const hospitals = SAMPLE_HOSPITALS[state.selectedDistrict] || SAMPLE_HOSPITALS.Default;

  let warningHtml = '';
  if (selectedScenario) {
    const steps = state.language === 'bn' ? selectedScenario.stepsBn : selectedScenario.stepsEn;
    warningHtml = `
      <div class="card list-stack" style="gap:16px;border:2px solid var(--danger-600);background:var(--danger-50);">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;color:var(--danger-700);">
            ${icon('alertTriangle', 24)}
            <h3 style="font-size:1.15rem;font-weight:800;">${esc(t('emergency.warningBanner'))}</h3>
          </div>
          <span class="badge badge-danger">${esc(selectedScenario.subject)}</span>
        </div>
        <p style="font-weight:600;color:#7f1d1d;">${esc(state.language === 'bn' ? selectedScenario.warningBn : selectedScenario.warningEn)}</p>
        <ul style="margin:0;padding-left:20px;color:#7f1d1d;display:flex;flex-direction:column;gap:4px;">
          ${steps.map((s) => `<li>${esc(s)}</li>`).join('')}
        </ul>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <a href="tel:999" class="btn btn-danger">${icon('phoneCall', 17)}<span>${esc(t('emergency.call999'))}</span></a>
          <button type="button" class="btn btn-primary" id="em-toggle-hospitals">${icon('mapPin', 17)}<span>${esc(t('emergency.findHospitals'))}</span></button>
          <button type="button" class="btn btn-outline" id="em-return-dash">${icon('chevronLeft', 16)}<span>${esc(t('emergency.returnDashboard'))}</span></button>
        </div>
        <div style="font-size:0.8rem;color:#991b1b;">${esc(t('emergency.callNote'))}</div>
      </div>`;
  }

  let hospitalsHtml = '';
  if (showHospitals || !selectedScenario) {
    hospitalsHtml = `
      <div class="card list-stack" style="gap:14px;">
        <div class="card-header" style="margin-bottom:0;flex-wrap:wrap;">
          <h3 class="card-title">${icon('mapPin', 18, 'color:var(--danger-600)')}<span>${esc(t('emergency.hospitalsTitle'))}</span></h3>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <select id="em-district-select" aria-label="${esc(t('common.district'))}" class="form-select" style="width:auto;">
              ${DISTRICTS.map((d) => `<option value="${esc(d)}" ${d === state.selectedDistrict ? 'selected' : ''}>${esc(t(`districts.${d}`))}</option>`).join('')}
            </select>
            <button type="button" class="btn btn-outline btn-sm" id="em-use-location">${icon('mapPin', 14)}<span>${esc(t('emergency.useMyLocation'))}</span></button>
          </div>
        </div>
        ${locationMsg ? `<div class="alert alert-info">${esc(locationMsg)}</div>` : ''}
        <div class="alert alert-warning">${esc(t('emergency.sampleHospitalNote'))}</div>
        <div class="grid-2">
          <div class="list-stack">
            ${hospitals.map((h) => `
              <div class="list-row" style="align-items:flex-start;">
                <div>
                  <strong>${esc(h.name)}</strong>
                  <div style="font-size:0.83rem;color:var(--text-muted)">${esc(h.address)}</div>
                  <div style="font-size:0.82rem;margin-top:4px;">
                    <span class="badge badge-navy">${esc(h.distance)}</span>
                    <span style="color:var(--text-secondary)">${esc(h.phone)}</span>
                  </div>
                </div>
                <a href="https://maps.google.com/?q=${encodeURIComponent(h.name + ' ' + h.address)}" target="_blank" rel="noreferrer" class="btn btn-outline btn-sm">${esc(t('emergency.directions'))}</a>
              </div>`).join('')}
          </div>
          <div class="static-map-box" aria-label="Sample static hospital map">
            <div style="font-size:0.78rem;font-weight:700;color:var(--navy-800);margin-bottom:8px;">
              ${esc(t(`districts.${state.selectedDistrict}`))} — Static Sample Map
            </div>
            ${hospitals.map((h, i) => `
              <div style="position:absolute;left:${h.mapX}%;top:${h.mapY}%;transform:translate(-50%,-50%);background:#fff;border:2px solid var(--danger-600);border-radius:999px;padding:3px 8px;font-size:0.72rem;font-weight:700;box-shadow:var(--shadow-sm);white-space:nowrap;">
                H${i + 1}: ${esc(h.distance)}
              </div>`).join('')}
          </div>
        </div>
      </div>`;
  }

  return `
    <div class="list-stack" style="gap:20px;">
      <div class="module-intro" style="background:linear-gradient(135deg,#7f1d1d,#991b1b);">
        <div>
          <h2>${esc(t('emergency.title'))}</h2>
          <p>${esc(t('emergency.intro'))}</p>
        </div>
        <span class="prototype-badge" style="border-color:#fca5a5;color:#fee2e2;">${esc(t('common.simulatedBadge'))}</span>
      </div>
      ${renderExampleSelector({ examples: cardExamples, selectedId })}
      ${warningHtml}
      ${hospitalsHtml}
    </div>
  `;
}

export function mount(container, rerender) {
  container.querySelector('[data-example-reset]')?.addEventListener('click', () => {
    selectedId = null;
    showHospitals = false;
    rerender();
  });

  container.querySelectorAll('[data-example-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedId = btn.dataset.exampleId;
      showHospitals = false;
      rerender();
    });
  });

  container.querySelector('#em-toggle-hospitals')?.addEventListener('click', () => {
    showHospitals = !showHospitals;
    rerender();
  });

  container.querySelector('#em-return-dash')?.addEventListener('click', () => {
    setActivePage('dashboard');
  });

  container.querySelector('#em-district-select')?.addEventListener('change', (e) => {
    state.selectedDistrict = e.target.value;
    notify();
  });

  container.querySelector('#em-use-location')?.addEventListener('click', () => {
    locationMsg = '';
    if (!navigator.geolocation) {
      locationMsg = t('emergency.locationDenied');
      rerender();
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        locationMsg = `Demo coordinates received (${pos.coords.latitude.toFixed(3)}, ${pos.coords.longitude.toFixed(3)}). Displaying sample hospitals for ${t(`districts.${state.selectedDistrict}`)}.`;
        rerender();
      },
      () => {
        locationMsg = t('emergency.locationDenied');
        rerender();
      },
      { timeout: 4000 }
    );
  });
}
