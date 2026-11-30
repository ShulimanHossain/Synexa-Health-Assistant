import { state, t, addPrivacyLog, exportMyData, deleteAllData } from '../common/store.js';
import { icon } from '../common/icons.js';
import { esc, renderExampleSelector } from '../common/utils.js';
import { PRIVACY_EXAMPLES } from '../common/predefinedScenarios.js';

let selectedId = PRIVACY_EXAMPLES[0].id;
let consentGranted = true;
let showDeleteModal = false;

export function render() {
  const cardExamples = PRIVACY_EXAMPLES.map((ex) => ({
    id: ex.id,
    badge: 'Privacy Gateway',
    title: state.language === 'bn' ? ex.titleBn : ex.titleEn,
    description: state.language === 'bn' ? ex.descBn : ex.descEn,
    isEmergency: false,
  }));

  const selectedScenario = PRIVACY_EXAMPLES.find((p) => p.id === selectedId);
  const isApproved = !state.offlineMode && consentGranted;

  const sixChecks = selectedScenario
    ? [
        { name: '1. Label Check', passed: true, detail: 'Classified fields into Sensitive, Restricted, and Public.' },
        { name: '2. Purpose Check', passed: true, detail: `Verified purpose: ${selectedScenario.purpose}.` },
        { name: '3. Free-text Scan', passed: true, detail: 'No unapproved free-text PII detected.' },
        { name: '4. Generalization', passed: true, detail: 'Restricted/generalized to non-identifying scope.' },
        {
          name: '5. Consent Check',
          passed: isApproved,
          detail: state.offlineMode
            ? 'Blocked: Offline Mode disables simulated external requests.'
            : consentGranted
            ? 'Approved: User consent granted.'
            : 'Rejected: User consent denied.',
        },
        { name: '6. Privacy Log', passed: true, detail: 'Recorded locally in Privacy Activity Log.' },
      ]
    : [];

  const consentControlHtml = `
    <label class="btn btn-outline btn-sm" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
      <input type="checkbox" id="priv-consent-toggle" ${consentGranted ? 'checked' : ''} />
      <span>${esc(consentGranted ? t('privacy.consentApproved') : t('privacy.consentRejected'))}</span>
    </label>`;

  return `
    <div class="list-stack" style="gap:20px;">
      <div class="module-intro">
        <div>
          <h2>${esc(t('privacy.title'))}</h2>
          <p>${esc(t('privacy.intro'))}</p>
        </div>
        <span class="prototype-badge">${esc(t('common.simulatedBadge'))}</span>
      </div>

      <div class="grid-3">
        <div class="card list-stack" style="gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="display:flex;align-items:center;gap:7px;">${icon('wifiOff', 17, 'color:var(--warning-600)')}<span>${esc(t('privacy.offlineMode'))}</span></strong>
            <input type="checkbox" id="priv-offline-toggle" aria-label="${esc(t('privacy.offlineMode'))}" ${state.offlineMode ? 'checked' : ''} />
          </div>
          <p style="font-size:0.82rem;color:var(--text-muted)">${esc(t('privacy.offlineDesc'))}</p>
        </div>

        <div class="card list-stack" style="gap:10px;">
          <strong>${esc(t('privacy.exportData'))}</strong>
          <p style="font-size:0.82rem;color:var(--text-muted)">Downloads your local profile (if unlocked), medicines, reminders, and logs as JSON. PINs are never exported.</p>
          <button type="button" class="btn btn-teal btn-sm" id="priv-export-btn">${icon('download', 15)}<span>${esc(t('privacy.exportData'))}</span></button>
        </div>

        <div class="card list-stack" style="gap:10px;">
          <strong style="color:var(--danger-700)">${esc(t('privacy.deleteAll'))}</strong>
          <p style="font-size:0.82rem;color:var(--text-muted)">Clears IndexedDB and localStorage data and resets SYNEXA to first-time setup.</p>
          <button type="button" class="btn btn-danger btn-sm" id="priv-delete-btn">${icon('trash', 15)}<span>${esc(t('privacy.deleteAll'))}</span></button>
        </div>
      </div>

      ${renderExampleSelector({
        title: t('privacy.gatewayTitle'),
        examples: cardExamples,
        selectedId,
        extraControlHtml: consentControlHtml,
        showReset: false,
      })}

      ${
        selectedScenario
          ? `
        <div class="grid-2">
          <div class="card list-stack" style="gap:10px;">
            <div class="card-header" style="margin-bottom:0;">
              <h3 class="card-title">${icon('shieldCheck', 18, 'color:var(--teal-600)')}<span>6 Privacy Checks</span></h3>
              <span class="badge ${isApproved ? 'badge-success' : 'badge-danger'}">${isApproved ? 'Approved' : 'Blocked'}</span>
            </div>
            ${sixChecks
              .map(
                (c) => `
              <div class="list-row" style="padding:9px 12px;">
                <div><strong style="font-size:0.88rem">${esc(c.name)}</strong><div style="font-size:0.8rem;color:var(--text-muted)">${esc(c.detail)}</div></div>
                ${c.passed ? icon('checkCircle', 18, 'color:var(--success-600)') : icon('xCircle', 18, 'color:var(--danger-600)')}
              </div>`
              )
              .join('')}
          </div>

          <div class="card list-stack" style="gap:12px;">
            <div class="card-header" style="margin-bottom:0;"><h3 class="card-title">${esc(t('privacy.dataClassification'))}</h3></div>
            <div class="list-stack" style="gap:8px;">
              ${selectedScenario.incoming
                .map(
                  (item) => `
                <div class="list-row" style="padding:8px 12px;">
                  <div><strong>${esc(item.field)}:</strong> <span>${esc(item.value)}</span><div style="font-size:0.76rem;color:var(--text-muted)">Classification: ${esc(item.classification)}</div></div>
                  <span class="badge ${item.allowed && isApproved ? 'badge-success' : 'badge-danger'}">${item.allowed && isApproved ? 'Allowed' : 'Blocked'}</span>
                </div>`
                )
                .join('')}
            </div>
            <div>
              <strong style="font-size:0.86rem;">${esc(t('privacy.sanitizedRequest'))}:</strong>
              <pre style="background:var(--navy-900);color:#5eead4;padding:12px;border-radius:8px;font-size:0.8rem;overflow-x:auto;margin-top:6px;">${esc(
                isApproved
                  ? JSON.stringify(selectedScenario.sanitizedPayload, null, 2)
                  : JSON.stringify({ status: 'BLOCKED', reason: state.offlineMode ? 'OFFLINE_MODE' : 'CONSENT_DENIED' }, null, 2)
              )}</pre>
            </div>
            <p style="font-size:0.84rem;color:var(--text-secondary)">${esc(state.language === 'bn' ? selectedScenario.explanationBn : selectedScenario.explanationEn)}</p>
          </div>
        </div>`
          : ''
      }

      <div class="card">
        <div class="card-header" style="margin-bottom:10px;">
          <h3 class="card-title">${icon('lock', 17, 'color:var(--navy-700)')}<span>${esc(t('privacy.activityLog'))}</span></h3>
        </div>
        ${
          state.privacyLogs.length === 0
            ? `<p style="font-size:0.86rem;color:var(--text-muted)">No privacy activity logged yet.</p>`
            : `<div class="list-stack" style="max-height:260px;overflow-y:auto;">
                ${state.privacyLogs
                  .map(
                    (log) => `
                  <div class="list-row" style="padding:8px 12px;">
                    <div><strong>${esc(log.action)}</strong><div style="font-size:0.8rem;color:var(--text-muted)">${esc(log.detail)}</div></div>
                    <span class="badge ${log.status === 'blocked' ? 'badge-danger' : 'badge-success'}">${esc(log.timestamp)}</span>
                  </div>`
                  )
                  .join('')}
              </div>`
        }
      </div>

      ${
        showDeleteModal
          ? `<div class="modal-backdrop" role="dialog" aria-modal="true">
              <div class="modal-card">
                <div style="display:flex;align-items:center;gap:10px;color:var(--danger-600);">
                  ${icon('alertTriangle', 22)}<h3>${esc(t('privacy.deleteConfirmTitle'))}</h3>
                </div>
                <p style="font-size:0.9rem;color:var(--text-secondary)">${esc(t('privacy.deleteConfirmDesc'))}</p>
                <div style="display:flex;justify-content:flex-end;gap:10px;">
                  <button type="button" class="btn btn-outline" id="priv-del-cancel">${esc(t('common.cancel'))}</button>
                  <button type="button" class="btn btn-danger" id="priv-del-confirm">${esc(t('common.confirm'))}</button>
                </div>
              </div>
            </div>`
          : ''
      }
    </div>
  `;
}

export function mount(container, rerender) {
  container.querySelector('#priv-offline-toggle')?.addEventListener('change', (e) => {
    state.offlineMode = e.target.checked;
    addPrivacyLog('Offline Mode', e.target.checked ? 'Offline Mode enabled.' : 'Offline Mode disabled.', 'allowed');
  });

  container.querySelector('#priv-export-btn')?.addEventListener('click', exportMyData);

  container.querySelector('#priv-delete-btn')?.addEventListener('click', () => {
    showDeleteModal = true;
    rerender();
  });

  container.querySelector('#priv-del-cancel')?.addEventListener('click', () => {
    showDeleteModal = false;
    rerender();
  });

  container.querySelector('#priv-del-confirm')?.addEventListener('click', async () => {
    showDeleteModal = false;
    await deleteAllData();
  });

  container.querySelector('#priv-consent-toggle')?.addEventListener('change', (e) => {
    consentGranted = e.target.checked;
    rerender();
  });

  container.querySelectorAll('[data-example-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedId = btn.dataset.exampleId;
      const sc = PRIVACY_EXAMPLES.find((p) => p.id === selectedId);
      const status = state.offlineMode || !consentGranted ? 'blocked' : 'allowed';
      addPrivacyLog(
        `Gateway Check: ${sc?.titleEn || selectedId}`,
        state.offlineMode
          ? 'Blocked because Offline Mode is active.'
          : consentGranted
          ? 'Sensitive fields stripped; generalized request approved.'
          : 'Blocked because user consent was denied.',
        status
      );
    });
  });
}
