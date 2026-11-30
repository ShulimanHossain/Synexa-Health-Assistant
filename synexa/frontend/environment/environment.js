import { state, t, notify } from '../common/store.js';
import { icon } from '../common/icons.js';
import { esc, renderExampleSelector } from '../common/utils.js';
import { ENV_SCENARIOS } from '../common/predefinedScenarios.js';

let selectedId = ENV_SCENARIOS[0].id;

export function render() {
  const cardExamples = ENV_SCENARIOS.map((sc) => ({
    id: sc.id,
    badge: t(`districts.${sc.district}`),
    title: state.language === 'bn' ? sc.titleBn : sc.titleEn,
    description: state.language === 'bn' ? sc.descBn : sc.descEn,
    isEmergency: false,
  }));

  const activeScenario = ENV_SCENARIOS.find((s) => s.id === selectedId) || ENV_SCENARIOS[0];
  const ageNum = state.isUnlocked && state.profileData?.age ? Number(state.profileData.age) : 65;
  const conditions =
    state.isUnlocked && state.profileData
      ? state.profileData.noKnownConditions
        ? []
        : state.profileData.conditions || []
      : ['Diabetes (Sample)'];

  const hasOlderAge = ageNum >= 60;
  const hasDiabetes = conditions.some((c) => c.toLowerCase().includes('diabetes'));
  const hasAsthma = conditions.some((c) => c.toLowerCase().includes('asthma'));

  let personalizedAlertText = '';
  if (activeScenario.risks.heat.level === 'High' && (hasOlderAge || hasDiabetes)) {
    personalizedAlertText =
      state.language === 'bn'
        ? `উচ্চ তাপপ্রবাহ সতর্কতা: বয়স (${ageNum}) এবং স্বাস্থ্য অবস্থা (${conditions.join(', ')}) এর কারণে পানিশূন্যতা ও তাপজনিত চাপের ঝুঁকি বেশি।`
        : `High Heat Safety Warning: Because profile indicates age ${ageNum} and ${conditions.join(', ')}, heat stress and dehydration risk are elevated.`;
  } else if (activeScenario.risks.air.level === 'High' && (hasAsthma || hasOlderAge)) {
    personalizedAlertText =
      state.language === 'bn'
        ? `বায়ু দূষণ সতর্কতা: বয়স (${ageNum}) এবং স্বাস্থ্য অবস্থার (${conditions.join(', ')}) কারণে বাইরে মাস্ক ব্যবহার করুন।`
        : `Air Quality Warning: Profile context (age ${ageNum}, ${conditions.join(', ')}) increases sensitivity to high PM2.5. Wear a mask outdoors.`;
  } else if (activeScenario.risks.flood.level === 'High') {
    personalizedAlertText =
      state.language === 'bn'
        ? 'বন্যার প্রস্তুতি সতর্কতা: জরুরি ওষুধ ও যোগাযোগ নম্বর শুষ্ক স্থানে সংরক্ষণ করুন।'
        : 'Flood Readiness Alert: Keep essential medicines and emergency contacts dry and accessible.';
  }

  const recs = state.language === 'bn' ? activeScenario.recsBn : activeScenario.recsEn;

  return `
    <div class="list-stack" style="gap:20px;">
      <div class="module-intro">
        <div>
          <h2>${esc(t('environment.title'))}</h2>
          <p>${esc(t('environment.intro'))}</p>
        </div>
        <span class="prototype-badge">${esc(t('common.sampleDataBadge'))}</span>
      </div>

      ${
        state.offlineMode
          ? `<div class="alert alert-warning">${icon('wifiOff', 18)}<span>${esc(
              state.language === 'bn'
                ? 'অফলাইন মোড সক্রিয়: কেবল পূর্বনির্ধারিত লোকাল নমুনা দৃশ্যকল্প দেখানো হচ্ছে।'
                : 'Offline Mode is active: showing locally cached predefined sample scenarios only.'
            )}</span></div>`
          : ''
      }

      ${renderExampleSelector({ examples: cardExamples, selectedId, showReset: false })}

      <div class="card">
        <div class="card-header" style="margin-bottom:14px;">
          <h3 class="card-title">${icon('cloudSun', 19, 'color:var(--teal-600)')}<span>${esc(t('common.district'))}: ${esc(t(`districts.${activeScenario.district}`))}</span></h3>
          <span class="badge badge-info">${esc(t('common.sampleDataBadge'))}</span>
        </div>
        <div class="grid-4">
          ${(['heat', 'flood', 'air', 'dengue']).map((key) => {
            const risk = activeScenario.risks[key];
            const cls = risk.level === 'High' ? 'badge-danger' : risk.level === 'Moderate' ? 'badge-warning' : 'badge-success';
            return `
              <div class="card" style="padding:14px;background:var(--bg-muted);display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="font-size:0.95rem;">${esc(t(`environment.categories.${key}`))}</strong>
                  <span class="badge ${cls}">${esc(t(`environment.levels.${risk.level}`))}</span>
                </div>
                <div style="font-size:1.05rem;font-weight:700;color:var(--navy-800);">${esc(risk.indicator)}</div>
                <p style="font-size:0.82rem;color:var(--text-secondary);">${esc(state.language === 'bn' ? risk.expBn : risk.expEn)}</p>
              </div>`;
          }).join('')}
        </div>
      </div>

      ${
        personalizedAlertText
          ? `<div class="alert alert-warning">
              ${icon('userCheck', 19)}
              <div>
                <strong>${esc(t('environment.personalizedAlert'))}</strong>
                <div style="font-size:0.8rem;opacity:0.85;margin-bottom:4px;">${esc(state.isUnlocked ? t('symptoms.usingSavedProfile') : t('symptoms.usingSampleProfile'))}</div>
                <p>${esc(personalizedAlertText)}</p>
              </div>
            </div>`
          : ''
      }

      <div class="card">
        <div class="card-header" style="margin-bottom:10px;"><h3 class="card-title">${esc(t('environment.recommendations'))}</h3></div>
        <ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px;">
          ${recs.map((r) => `<li>${esc(r)}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}

export function mount(container) {
  container.querySelectorAll('[data-example-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedId = btn.dataset.exampleId;
      const sc = ENV_SCENARIOS.find((s) => s.id === selectedId);
      if (sc) state.selectedDistrict = sc.district;
      notify();
    });
  });
}
