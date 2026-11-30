# SYNEXA – Personal Health and Environmental Safety Assistant

SYNEXA is an example-driven, frontend-only healthcare and environmental safety assistant prototype built with **pure HTML, CSS, and Vanilla JavaScript (ES Modules)**. It requires no backend, no database server, and no build step.

---

## Project Structure

```text
Synexa/
├── README.md
└── synexa/
    ├── index.html                      # Application entry point
    └── frontend/
        ├── common/                     # Shared styles, shell, state, i18n & sample data
        │   ├── designSystem.css
        │   ├── main.js                 # Sidebar, header, notifications, page router
        │   ├── store.js                # Shared application state & localStorage sync
        │   ├── icons.js                # Inline SVG icon helper (works offline)
        │   ├── utils.js                # HTML escaping & 3-card ExampleSelector
        │   ├── localAppStorage.js      # localStorage helpers
        │   ├── predefinedScenarios.js  # Predefined sample scenarios
        │   └── i18n/                   # English & Bangla translations
        │       ├── en.js
        │       ├── bn.js
        │       └── index.js
        ├── dashboard/                  # Dashboard module
        │   └── dashboard.js
        ├── agent/                      # Simulated Agent Core (AI Assistant)
        │   ├── assistant.js
        │   ├── intentClassifier.js
        │   ├── subjectClassifier.js
        │   ├── toolSelector.js
        │   └── agentSimulation.js
        ├── symptoms/                   # Health & Symptom Checker
        │   └── symptoms.js
        ├── emergency/                  # Emergency Assistance
        │   └── emergency.js
        ├── medicines/                  # Medicine Management & Reminders
        │   └── medicines.js
        ├── environment/                # Environmental Risks Dashboard
        │   └── environment.js
        ├── family/                     # Family Care
        │   └── family.js
        ├── privacy/                    # Privacy Dashboard & Privacy Gateway
        │   └── privacy.js
        ├── profile/                    # Local Encrypted Health Profile
        │   ├── profile.js
        │   └── cryptoStorage.js        # IndexedDB + Web Crypto (PBKDF2 + AES-GCM)
        └── settings/                   # Language & Accessibility Settings
            └── settings.js
```

---

## Running Locally

Serve the `synexa/` folder over `http://localhost`:

```bash
cd synexa

# Option 1: Node
npx serve .

# Option 2: Python
python -m http.server 8000
```

Or right-click `synexa/index.html` in VS Code and select **Open with Live Server**.

---

## Static Deployment (Render / Netlify / GitHub Pages)

- **Build Command:** *(none)*
- **Publish Directory:** `synexa`

> **Prototype Disclaimer:** SYNEXA is a frontend-only prototype. Simulated AI responses, sample hospitals/pharmacies, and environmental scenarios are for demonstration purposes only and do not replace professional medical advice.
