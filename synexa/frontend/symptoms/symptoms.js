import { state, t, setActivePage } from '../common/store.js';
import { icon } from '../common/icons.js';
import { esc, renderExampleSelector } from '../common/utils.js';
import { SYMPTOM_EXAMPLES } from '../common/predefinedScenarios.js';

let selectedId = null;
let answers = {};

function computeTriageLevel(scenario) {
  if (!scenario) return null;
  if (scenario.id === 'sym-mild-cough' && answers.breathing === 'yes') return 'emergency';
  if (scenario.id === 'sym-mild-cough' && answers.duration === 'week') return 'doctor_soon';
  return scenario.baseLevel;
}

export function render() {
  const cardExamples = SYMPTOM_EXAMPLES.map((ex) => ({
    id: ex.id,
    badge: t(`symptoms.levels.${ex.baseLevel}`),
    title: state.language === 'bn' ? ex.titleBn : ex.titleEn,
    description: state.language === 'bn' ? ex.descBn : ex.descEn,
    isEmergency: ex.isEmergency,
  }));

  const selectedScenario = SYMPTOM_EXAMPLES.find((s) => s.id === selectedId);
  const triageLevel = computeTriageLevel(selectedScenario);

  const effectiveAge = state.isUnlocked && state.profileData?.age ? Number(state.profileData.age) : 45;
  const effectiveConditions =
    state.isUnlocked && state.profileData
      ? state.profileData.noKnownConditions
        ? []
        : state.profileData.conditions || []
      : ['Diabetes (Sample)'];

  let resultHtml = '';
  if (selectedScenario) {
    const levelCls =
      triageLevel === 'emergency' ? 'badge-danger' : triageLevel === 'doctor_soon' ? 'badge-warning' : 'badge-success';
    const guidance = state.language === 'bn' ? selectedScenario.guidanceBn : selectedScenario.guidanceEn;

    resultHtml = `
      <div class="list-stack" style="gap:16px;">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">${icon('stethoscope', 18, 'color:var(--teal-600)')}<span>${esc(t('symptoms.followUpTitle'))}</span></h3>
          </div>
          <div class="grid-2">
            ${selectedScenario.questions
              .map(
                (q) => `
              <div class="form-group">
                <label class="form-label">${esc(state.language === 'bn' ? q.labelBn : q.labelEn)}</label>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${q.options
                    .map((opt) => {
                      const checked = answers[q.id] === opt.value;
                      return `
                        <label class="list-row" style="cursor:pointer;border-color:${checked ? 'var(--teal-600)' : 'var(--border-light)'};background:${checked ? 'var(--teal-50)' : 'var(--bg-surface)'}">
                          <span>${esc(state.language === 'bn' ? opt.labelBn : opt.labelEn)}</span>
                          <input type="radio" name="q-${esc(q.id)}" value="${esc(opt.value)}" data-q="${esc(q.id)}" ${checked ? 'checked' : ''} />
                        </label>`;
                    })
                    .join('')}
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="card list-stack" style="gap:14px;">
          <div class="card-header" style="margin-bottom:0;">
            <h3 class="card-title">${esc(t('symptoms.triageResult'))}</h3>
            <span class="badge ${levelCls}" style="font-size:0.86rem;padding:6px 12px;">
              ${triageLevel === 'emergency' ? icon('alertTriangle', 14) : icon('checkCircle', 14)}
              <span>${esc(t(`symptoms.levels.${triageLevel}`))}</span>
            </span>
          </div>

          <div style="font-size:0.82rem;color:var(--text-muted)">${esc(t('symptoms.prototypeLabel'))}</div>

          <div>
            <strong style="display:block;margin-bottom:8px;">${esc(t('symptoms.guidanceTitle'))}</strong>
            <ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px;">
              ${guidance.map((g) => `<li>${esc(g)}</li>`).join('')}
            </ul>
          </div>

          <div class="alert alert-info">
            ${icon('userCheck', 18)}
            <div>
              <strong>${esc(t('symptoms.personalizationTitle'))}:</strong>
              <span>${esc(state.isUnlocked ? t('symptoms.usingSavedProfile') : t('symptoms.usingSampleProfile'))}</span>
              <div style="margin-top:4px;font-size:0.84rem;">
                ${
                  state.language === 'bn'
                    ? `বয়স: ${effectiveAge} • স্বাস্থ্য অবস্থা: ${esc(effectiveConditions.join(', ') || 'নেই')} — অন্তর্নিহিত ঝুঁকি থাকলে উপসর্গ দ্রুত মূল্যায়ন করা উচিত।`
                    : `Age: ${effectiveAge} • Conditions: ${esc(effectiveConditions.join(', ') || 'None')} — Underlying conditions or older age warrant closer monitoring.`
                }
              </div>
            </div>
          </div>

          ${
            triageLevel === 'emergency'
              ? `<div><button type="button" class="btn btn-danger" id="sym-go-emergency">${icon('alertTriangle', 16)}<span>${esc(t('symptoms.goToEmergency'))}</span></button></div>`
              : ''
          }

          <div class="alert alert-warning" style="margin-top:4px;">
            ${icon('info', 18)}<span>${esc(t('common.disclaimer'))}</span>
          </div>
        </div>
      </div>`;
  }

  return `
    <div class="list-stack" style="gap:20px;">
      <div class="module-intro">
        <div>
          <h2>${esc(t('symptoms.title'))}</h2>
          <p>${esc(t('symptoms.intro'))}</p>
        </div>
        <span class="prototype-badge">${esc(t('common.simulatedBadge'))}</span>
      </div>
      ${renderExampleSelector({ examples: cardExamples, selectedId })}
      ${resultHtml}
    </div>
  `;
}

export function mount(container, rerender) {
  container.querySelector('[data-example-reset]')?.addEventListener('click', () => {
    selectedId = null;
    answers = {};
    rerender();
  });

  container.querySelectorAll('[data-example-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.exampleId;
      const sc = SYMPTOM_EXAMPLES.find((s) => s.id === id);
      if (!sc) return;
      selectedId = id;
      answers = {};
      sc.questions.forEach((q) => {
        answers[q.id] = q.options[0].value;
      });
      rerender();
    });
  });

  container.querySelectorAll('input[data-q]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      answers[e.target.dataset.q] = e.target.value;
      rerender();
    });
  });

  container.querySelector('#sym-go-emergency')?.addEventListener('click', () => {
    setActivePage('emergency');
  });
}
