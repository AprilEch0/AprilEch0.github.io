# Ömer Aydın — Avionics & Embedded Systems R&D Portfolio

[![Deploy Portfolio to GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Ready-10B981?style=flat-square&logo=github)](https://pages.github.com/)
[![Bilingual](https://img.shields.io/badge/Language-EN%20%7C%20TR-22D3EE?style=flat-square)](#)
[![Focus](https://img.shields.io/badge/Domain-Avionics%20%26%20Embedded%20R%26D-F59E0B?style=flat-square)](#)

> **Avionics and Embedded Systems R&D | Electronics Product Development**
> Ankara, Türkiye · Open to international relocation

This repository hosts a **read-only, bilingual (`EN | TR`) engineering showcase** highlighting delivered hardware, embedded, mechanical, and diagnostic outcomes.

> **Confidentiality, Commercial IP & Privacy Notice:**
> - This public repository is strictly a showcase of **what** was delivered and verified. Commercial product internals ("how" systems are built) and employer identities are intentionally omitted.
> - Defence/simulator project specifics are omitted under confidentiality and employment-agreement obligations.
> - Direct contact channels (email, phone number, and external profile links) are intentionally excluded from this public repository.

---

## Key Measured Engineering Outcomes

| Metric | Context |
|---|---|
| **±1 cm over 10 m** | Independently delivered 10-channel cable measurement unit (active field use) |
| **~1 week → ~1 day** | Industrial cabling preparation turnaround reduction |
| **> 1 year battery target** | Ultra-low-power wireless port detection node validated with multi-week current logging |
| **~36.5 µL vs 40 µL** | Log-driven root cause analysis isolating clinical blood bank analyser >1:8 titration failures |
| **R&D Engineer Selection** | Selected for an R&D Engineer vacancy without an engineering degree by meeting every technical requirement |

---

## Selected Engineering Outcomes (High-Level Summaries)

1. **[10-Channel Precision Cable Measurement Machine](./docs/projects/01-cable-measurement-machine.md)** — Full mechanical/embedded ownership, `±1 cm / 10 m` accuracy, active field production use.
2. **[Ultra Low Power Wireless Port Detection Node](./docs/projects/02-ulp-ir-glove-port-detection.md)** — Battery-operated wireless safety sensing validated for `>1 year` autonomy target.
3. **[Container-Mounted Peristaltic Liquid Transfer System](./docs/projects/03-peristaltic-liquid-transfer.md)** — Custom 20 L container-mounted automated dosing system in daily operational use.
4. **[Brake Pad Vibration Characterisation Test Rig](./docs/projects/04-brake-pad-vibration-rig.md)** — Exploratory electromechanical bench with live waveform acquisition.
5. **[Blood Bank Analyser Log RCA & Hardware Upgrades](./docs/projects/05-blood-bank-analyser-rca.md)** — Board-level service, quantitative dilution-transfer RCA, and two approved hardware improvement designs.

---

## Personal Electronics & Prototyping Workshop

![Personal electronics workshop in Ankara](./assets/workshop.jpg)

Equipped in Ankara since 2022 with oscilloscope, signal generator, bench power supply, multimeters, microscope, hot-air rework/soldering tools, component stock, and an in-house Creality K1 for rapid mechanical and embedded iteration.

---

## Repository Structure

```text
.
├── .github/workflows/deploy-pages.yml  # CI privacy validation + GitHub Pages deployment
├── assets/
│   ├── favicon.svg                     # Custom oscilloscope waveform favicon
│   └── workshop.jpg                    # Personal electronics workshop (Ankara)
├── docs/projects/                      # High-level outcome & scope summaries
├── src/
│   ├── data/portfolioData.js           # Bilingual (EN/TR) showcase data
│   ├── scripts/
│   │   ├── app.js                      # UI rendering, language switch, filter & modal
│   │   └── diagrams.js                 # High-level ownership & outcome flow diagrams
│   └── styles/main.css                 # Hardware-bench dark theme & responsive layout
├── tests/validate.mjs                  # Automated parity, privacy & confidentiality checks
├── index.html                          # Portfolio entry point
├── PROFILE_README.md                   # Ready-to-use read-only GitHub Profile README
└── README.md
```

---

## Local Preview & Verification

```bash
# Run automated validation & privacy checks
node tests/validate.mjs

# Preview locally with Python
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploying to GitHub Pages

1. Create a new GitHub repository (for example `omer-aydin-portfolio`, or `<your-username>.github.io`).
2. Keep your Git commit author configured with GitHub's anonymous `noreply` email so your personal email is never stored in commit history.
3. Push `main`, then in GitHub open **Settings → Pages → Source** and select **GitHub Actions**.
4. `.github/workflows/deploy-pages.yml` automatically runs `node tests/validate.mjs` before deploying.
