import { icon } from './icons.js';
import { t } from './store.js';

export function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderExampleSelector({
  examples,
  selectedId,
  title,
  extraControlHtml = '',
  showReset = true,
}) {
  const visible = (examples || []).slice(0, 3);
  return `
    <section class="examples-section" aria-label="${esc(title || t('common.tryExample'))}">
      <div class="examples-header">
        <div>
          <h3 class="examples-title">
            ${icon('sparkles', 17, 'color:var(--teal-600)')}
            <span>${esc(title || t('common.tryExample'))}</span>
          </h3>
          <p style="font-size:0.82rem;color:var(--text-muted);margin-top:2px;">
            ${esc(t('common.maxThreeNote'))}
          </p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          ${extraControlHtml}
          ${
            selectedId && showReset
              ? `<button type="button" class="btn btn-outline btn-sm" data-example-reset="true">
                  ${icon('rotateCcw', 14)}
                  <span>${esc(t('common.backToExamples'))}</span>
                </button>`
              : ''
          }
        </div>
      </div>
      <div class="example-grid">
        ${visible
          .map((ex, idx) => {
            const isSel = ex.id === selectedId;
            return `
              <button
                type="button"
                data-example-id="${esc(ex.id)}"
                class="example-card ${isSel ? 'selected' : ''} ${ex.isEmergency ? 'emergency' : ''}"
                aria-pressed="${isSel}"
              >
                <div class="example-card-top">
                  <span class="badge ${ex.isEmergency ? 'badge-danger' : 'badge-teal'}">
                    ${esc(ex.badge || `#${idx + 1}`)}
                  </span>
                  ${
                    isSel
                      ? `<span class="badge ${ex.isEmergency ? 'badge-danger' : 'badge-success'}">
                          ${icon('checkCircle', 12)}
                          <span>${esc(t('common.selected'))}</span>
                        </span>`
                      : ''
                  }
                </div>
                <div class="example-card-title">${esc(ex.title)}</div>
                <div class="example-card-desc">${esc(ex.description)}</div>
              </button>
            `;
          })
          .join('')}
      </div>
    </section>
  `;
}
