import { state, t, notify, setActivePage, exportMyData } from '../common/store.js';
import { icon } from '../common/icons.js';
import { esc } from '../common/utils.js';

export function render() {
  return `
    <div class="list-stack" style="gap:20px;">
      <div class="module-intro">
        <div>
          <h2>${esc(t('settings.title'))}</h2>
          <p>${esc(t('settings.intro'))}</p>
        </div>
        <span class="prototype-badge">${esc(t('brand.name'))}</span>
      </div>

      <div class="grid-2">
        <div class="card list-stack" style="gap:14px;">
          <div class="card-header" style="margin-bottom:0;">
            <h3 class="card-title">${icon('globe', 18, 'color:var(--teal-600)')}<span>${esc(t('settings.languageTitle'))}</span></h3>
          </div>
          <div style="display:flex;gap:10px;">
            <button type="button" class="btn ${state.language === 'en' ? 'btn-teal' : 'btn-outline'}" data-set-lang="en">English</button>
            <button type="button" class="btn ${state.language === 'bn' ? 'btn-teal' : 'btn-outline'}" data-set-lang="bn">বাংলা (Bangla)</button>
          </div>
        </div>

        <div class="card list-stack" style="gap:14px;">
          <div class="card-header" style="margin-bottom:0;">
            <h3 class="card-title">${icon('eye', 18, 'color:var(--teal-600)')}<span>${esc(t('settings.accessibilityTitle'))}</span></h3>
          </div>
          <div class="form-group">
            <span class="form-label">${esc(t('settings.textSize'))}</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${(['normal', 'large', 'xlarge']).map((size) => `
                <button type="button" class="btn btn-sm ${state.accessibility.textSize === size ? 'btn-primary' : 'btn-outline'}" data-text-size="${size}">
                  ${esc(t(`settings.sizes.${size}`))}
                </button>`).join('')}
            </div>
          </div>
          <label class="list-row" style="cursor:pointer;">
            <span>${esc(t('settings.highContrast'))}</span>
            <input type="checkbox" id="set-high-contrast" ${state.accessibility.highContrast ? 'checked' : ''} />
          </label>
          <label class="list-row" style="cursor:pointer;">
            <span>${esc(t('settings.reducedMotion'))}</span>
            <input type="checkbox" id="set-reduced-motion" ${state.accessibility.reducedMotion ? 'checked' : ''} />
          </label>
        </div>
      </div>

      <div class="card">
        <div class="card-header" style="margin-bottom:12px;">
          <h3 class="card-title">${icon('shieldCheck', 18, 'color:var(--teal-600)')}<span>${esc(t('settings.dataManagement'))}</span></h3>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline" id="set-export-btn">${esc(t('privacy.exportData'))}</button>
          <button type="button" class="btn btn-primary" id="set-privacy-btn"><span>${esc(t('nav.privacy'))}</span>${icon('arrowRight', 15)}</button>
        </div>
      </div>
    </div>
  `;
}

export function mount(container) {
  container.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.language = btn.dataset.setLang;
      notify();
    });
  });

  container.querySelectorAll('[data-text-size]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.accessibility = { ...state.accessibility, textSize: btn.dataset.textSize };
      notify();
    });
  });

  container.querySelector('#set-high-contrast')?.addEventListener('change', (e) => {
    state.accessibility = { ...state.accessibility, highContrast: e.target.checked };
    notify();
  });

  container.querySelector('#set-reduced-motion')?.addEventListener('change', (e) => {
    state.accessibility = { ...state.accessibility, reducedMotion: e.target.checked };
    notify();
  });

  container.querySelector('#set-export-btn')?.addEventListener('click', exportMyData);
  container.querySelector('#set-privacy-btn')?.addEventListener('click', () => setActivePage('privacy'));
}
