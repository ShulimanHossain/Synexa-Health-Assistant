import { state, t, setActivePage, addPrivacyLog } from '../common/store.js';
import { icon } from '../common/icons.js';
import { esc, renderExampleSelector } from '../common/utils.js';
import { AGENT_EXAMPLE_SETS, runAgentSimulation } from './agentSimulation.js';

let exampleSetKey = 'primary';
let selectedId = null;
let isProcessing = false;
let analysisResult = null;

export function render() {
  const rawExamples = AGENT_EXAMPLE_SETS[exampleSetKey];
  const cardExamples = rawExamples.map((ex) => ({
    id: ex.id,
    badge: ex.category,
    title: state.language === 'bn' ? ex.titleBn : ex.titleEn,
    description: `"${state.language === 'bn' ? ex.messageBn : ex.messageEn}"`,
    isEmergency: ex.isEmergency,
  }));

  const setToggleBtn = `
    <button type="button" class="btn btn-outline btn-sm" id="agent-toggle-set">
      ${icon('sparkles', 14)}
      <span>${esc(exampleSetKey === 'primary' ? t('assistant.secondarySet') : t('assistant.primarySet'))}</span>
    </button>
  `;

  let bodyHtml = '';
  if (isProcessing) {
    bodyHtml = `
      <div class="card" style="display:flex;align-items:center;gap:12px;">
        <div class="spinner"></div>
        <strong>${esc(t('common.processing'))}</strong>
      </div>`;
  } else if (!analysisResult) {
    bodyHtml = `
      <div class="card" style="text-align:center;padding:28px;color:var(--text-muted);">
        ${icon('bot', 30, 'color:var(--teal-600);margin-bottom:8px;')}
        <p>${esc(t('assistant.idlePrompt'))}</p>
      </div>`;
  } else {
    bodyHtml = `
      <div class="card list-stack" style="gap:16px;">
        <div class="card-header" style="margin-bottom:0;">
          <h3 class="card-title">${icon('bot', 18, 'color:var(--teal-600)')}<span>${esc(t('assistant.analysisTitle'))}</span></h3>
          <span class="badge badge-success">${esc(analysisResult.status)}</span>
        </div>
        <div class="grid-2">
          <div class="list-row"><span style="color:var(--text-muted)">${esc(t('assistant.exampleMessage'))}</span><strong>"${esc(analysisResult.message)}"</strong></div>
          <div class="list-row"><span style="color:var(--text-muted)">${esc(t('assistant.detectedLanguage'))}</span><strong>${esc(analysisResult.detectedLanguage)}</strong></div>
          <div class="list-row"><span style="color:var(--text-muted)">${esc(t('assistant.detectedIntent'))}</span><span class="badge ${analysisResult.intent === 'Emergency' ? 'badge-danger' : 'badge-teal'}">${esc(analysisResult.intent)}</span></div>
          <div class="list-row"><span style="color:var(--text-muted)">${esc(t('assistant.subjectId'))}</span><span class="badge badge-navy">${esc(analysisResult.subject)}</span></div>
          <div class="list-row"><span style="color:var(--text-muted)">${esc(t('assistant.selectedTool'))}</span><strong>${esc(analysisResult.toolName)}</strong></div>
          <div class="list-row"><span style="color:var(--text-muted)">${esc(t('assistant.explanation'))}</span><span style="text-align:right;font-size:0.86rem">${esc(analysisResult.explanation)}</span></div>
        </div>
        <div class="alert alert-info">
          ${icon('bot', 18)}
          <div><strong>${esc(t('assistant.predefinedResponse'))}:</strong><p style="margin-top:4px;">${esc(analysisResult.response)}</p></div>
        </div>
        <div>
          <button type="button" class="btn ${analysisResult.intent === 'Emergency' ? 'btn-danger' : 'btn-teal'}" id="agent-open-module">
            <span>${esc(t('assistant.openModule'))}</span>${icon('arrowRight', 16)}
          </button>
        </div>
      </div>`;
  }

  return `
    <div class="list-stack" style="gap:20px;">
      <div class="module-intro">
        <div>
          <h2>${esc(t('assistant.title'))}</h2>
          <p>${esc(t('assistant.intro'))}</p>
        </div>
        <span class="prototype-badge">${esc(t('common.simulatedBadge'))}</span>
      </div>
      ${renderExampleSelector({ examples: cardExamples, selectedId, extraControlHtml: setToggleBtn })}
      ${bodyHtml}
    </div>
  `;
}

export function mount(container, rerender) {
  container.querySelector('#agent-toggle-set')?.addEventListener('click', () => {
    exampleSetKey = exampleSetKey === 'primary' ? 'secondary' : 'primary';
    selectedId = null;
    analysisResult = null;
    isProcessing = false;
    rerender();
  });

  container.querySelector('[data-example-reset]')?.addEventListener('click', () => {
    selectedId = null;
    analysisResult = null;
    isProcessing = false;
    rerender();
  });

  container.querySelectorAll('[data-example-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.exampleId;
      const raw = AGENT_EXAMPLE_SETS[exampleSetKey].find((e) => e.id === id);
      if (!raw) return;
      selectedId = id;
      isProcessing = true;
      analysisResult = null;
      rerender();

      window.setTimeout(() => {
        analysisResult = runAgentSimulation(raw, state.language);
        isProcessing = false;
        addPrivacyLog(
          'Agent Core Simulation',
          `Classified "${analysisResult.intent}" (${analysisResult.subject}) -> ${analysisResult.toolName}`,
          'allowed'
        );
        rerender();
      }, 450);
    });
  });

  container.querySelector('#agent-open-module')?.addEventListener('click', () => {
    if (analysisResult?.targetRoute) setActivePage(analysisResult.targetRoute);
  });
}
