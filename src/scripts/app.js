import { PORTFOLIO_DATA } from "../data/portfolioData.js";
import { renderDiagramSvg } from "./diagrams.js";
import { initAmbientArt } from "./ambient.js";

const STORAGE_KEY = "omer_portfolio_lang";

let state = {
  lang: localStorage.getItem(STORAGE_KEY) === "tr" ? "tr" : "en",
  filter: "all",
  activeProjectId: null,
};

function t(obj) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[state.lang] ?? obj.en ?? "";
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderStaticTexts() {
  const ui = PORTFOLIO_DATA.ui[state.lang];
  const { profile } = PORTFOLIO_DATA;

  document.documentElement.lang = state.lang;

  const set = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  set("nav-projects", ui.nav.projects);
  set("nav-experience", ui.nav.experience);
  set("nav-workshop", ui.nav.workshop);
  set("nav-capabilities", ui.nav.capabilities);
  set("nav-education", ui.nav.education);
  set("nav-notice", ui.nav.notice);

  set("hero-badge", t(profile.availabilityBadge));
  set("hero-role", t(profile.role));
  set("hero-headline", t(profile.headline));
  set("hero-summary", t(profile.summary));
  set("hero-location", t(profile.location));
  set("hero-languages", t(profile.languages));
  set("hero-cta-projects", ui.heroCtaProjects);
  set("hero-cta-workshop", ui.heroCtaWorkshop);

  set("section-projects-title", ui.sectionProjectsTitle);
  set("section-projects-sub", ui.sectionProjectsSub);
  set("filter-all", ui.filterAll);
  set("filter-embedded", ui.filterEmbedded);
  set("filter-mechanical", ui.filterMechanical);
  set("filter-diagnostics", ui.filterDiagnostics);

  set("section-experience-title", ui.sectionExperienceTitle);
  set("section-experience-sub", ui.sectionExperienceSub);

  set("section-workshop-title", ui.sectionWorkshopTitle);
  set("section-workshop-sub", ui.sectionWorkshopSub);
  set("workshop-caption", t(PORTFOLIO_DATA.workshop.caption));
  set("workshop-equipment-title", ui.workshopEquipmentTitle);
  set("workshop-delivery-title", ui.workshopDeliveryTitle);

  set("section-capabilities-title", ui.sectionCapabilitiesTitle);
  set("section-capabilities-sub", ui.sectionCapabilitiesSub);
  set("section-education-title", ui.sectionEducationTitle);

  set("section-notice-title", ui.sectionNoticeTitle);
  set("section-notice-sub", ui.sectionNoticeSub);
  set("footer-note", ui.footerNote);

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    const active = btn.dataset.langBtn === state.lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function renderMetrics() {
  const container = document.getElementById("hero-metrics");
  if (!container) return;
  container.innerHTML = PORTFOLIO_DATA.profile.metrics
    .map(
      (m) => `
      <div class="metric-card">
        <div class="metric-value">${escapeHtml(m.value)}</div>
        <div class="metric-label">${escapeHtml(t(m.label))}</div>
        <div class="metric-detail">${escapeHtml(t(m.detail))}</div>
      </div>`
    )
    .join("");
}

function renderProjects() {
  const container = document.getElementById("projects-grid");
  if (!container) return;
  const ui = PORTFOLIO_DATA.ui[state.lang];

  const filtered = PORTFOLIO_DATA.projects.filter(
    (p) => state.filter === "all" || p.categories.includes(state.filter)
  );

  container.innerHTML = filtered
    .map(
      (p) => `
      <article class="project-card" data-project-id="${escapeHtml(p.id)}" tabindex="0" role="button" aria-label="${escapeHtml(t(p.title))}">
        <div class="project-meta">
          <span class="pill pill-accent">${escapeHtml(p.org)}</span>
          <span class="project-date">${escapeHtml(p.date)}</span>
        </div>
        <h3 class="project-title">${escapeHtml(t(p.title))}</h3>
        <div class="project-status">${escapeHtml(t(p.status))}</div>
        <p class="project-summary">${escapeHtml(t(p.summary))}</p>
        <div class="project-metrics">
          ${p.metrics.map((m) => `<span class="metric-chip">${escapeHtml(m)}</span>`).join("")}
        </div>
        <div class="project-footer">
          <div class="stack-preview">
            ${p.stack
              .slice(0, 3)
              .map((s) => `<span class="stack-tag">${escapeHtml(s)}</span>`)
              .join("")}
          </div>
          <span class="inspect-link">${escapeHtml(ui.inspectBtn)} →</span>
        </div>
      </article>`
    )
    .join("");

  document.querySelectorAll("[data-filter]").forEach((btn) => {
    const active = btn.dataset.filter === state.filter;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function renderExperience() {
  const container = document.getElementById("experience-timeline");
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.experience
    .map(
      (exp) => `
      <article class="timeline-item">
        <div class="timeline-marker" aria-hidden="true"></div>
        <div class="timeline-content">
          <div class="timeline-header">
            <div>
              <h3 class="exp-role">${escapeHtml(t(exp.role))}</h3>
              <div class="exp-company">${escapeHtml(exp.company)} · <span>${escapeHtml(exp.location)}</span></div>
            </div>
            <div class="exp-period-wrap">
              ${exp.badge ? `<span class="pill pill-green">${escapeHtml(t(exp.badge))}</span>` : ""}
              <span class="exp-period">${escapeHtml(exp.period)}</span>
            </div>
          </div>
          <ul class="exp-bullets">
            ${exp.bullets.map((b) => `<li>${escapeHtml(t(b))}</li>`).join("")}
          </ul>
          ${
            exp.ndaNote
              ? `<div class="nda-notice"><strong>NDA:</strong> ${escapeHtml(t(exp.ndaNote))}</div>`
              : ""
          }
        </div>
      </article>`
    )
    .join("");
}

function renderWorkshop() {
  const eqEl = document.getElementById("workshop-equipment");
  const wfEl = document.getElementById("workshop-workflow");
  if (eqEl) {
    eqEl.innerHTML = PORTFOLIO_DATA.workshop.equipment
      .map((item) => `<li>${escapeHtml(t(item))}</li>`)
      .join("");
  }
  if (wfEl) {
    wfEl.innerHTML = PORTFOLIO_DATA.workshop.workflowSteps
      .map((step) => `<div class="workflow-step">${escapeHtml(t(step))}</div>`)
      .join("");
  }
}

function renderCapabilities() {
  const container = document.getElementById("capabilities-grid");
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.capabilities
    .map(
      (cap) => `
      <div class="cap-card">
        <h3 class="cap-title">${escapeHtml(t(cap.title))}</h3>
        <div class="cap-items">
          ${cap.items.map((item) => `<span class="cap-pill">${escapeHtml(item)}</span>`).join("")}
        </div>
      </div>`
    )
    .join("");
}

function renderEducation() {
  const eduEl = document.getElementById("education-list");
  const certEl = document.getElementById("certifications-list");
  if (eduEl) {
    eduEl.innerHTML = PORTFOLIO_DATA.education
      .map(
        (ed) => `
        <div class="edu-card">
          <div class="edu-period">${escapeHtml(ed.period)}</div>
          <h3 class="edu-school">${escapeHtml(ed.school)}</h3>
          <div class="edu-degree">${escapeHtml(t(ed.degree))}</div>
          <p class="edu-details">${escapeHtml(t(ed.details))}</p>
        </div>`
      )
      .join("");
  }
  if (certEl) {
    certEl.innerHTML = PORTFOLIO_DATA.certifications
      .map((c) => `<div class="cert-item">${escapeHtml(t(c))}</div>`)
      .join("");
  }
}

function openProjectModal(projectId) {
  const project = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
  const modal = document.getElementById("project-modal");
  const body = document.getElementById("modal-body");
  if (!project || !modal || !body) return;

  const ui = PORTFOLIO_DATA.ui[state.lang];
  state.activeProjectId = projectId;

  body.innerHTML = `
    <div class="modal-top">
      <div class="project-meta">
        <span class="pill pill-accent">${escapeHtml(project.org)}</span>
        <span class="project-date">${escapeHtml(project.date)}</span>
      </div>
      <h2 class="modal-title">${escapeHtml(t(project.title))}</h2>
      <div class="project-status">${escapeHtml(t(project.status))}</div>
    </div>

    <div class="modal-section">
      <h4>${escapeHtml(ui.modalArchitecture)}</h4>
      <div class="diagram-frame">
        ${renderDiagramSvg(project.diagramId)}
      </div>
    </div>

    <div class="modal-section">
      <h4>${escapeHtml(ui.modalChallenge)}</h4>
      <p>${escapeHtml(t(project.challenge))}</p>
    </div>

    <div class="modal-section">
      <h4>${escapeHtml(ui.modalExecution)}</h4>
      <ul class="exp-bullets">
        ${project.execution.map((step) => `<li>${escapeHtml(t(step))}</li>`).join("")}
      </ul>
    </div>

    <div class="modal-section">
      <h4>${escapeHtml(ui.modalOutcome)}</h4>
      <div class="outcome-box">${escapeHtml(t(project.outcome))}</div>
    </div>

    <div class="modal-section">
      <h4>${escapeHtml(ui.modalStack)}</h4>
      <div class="cap-items">
        ${project.stack.map((s) => `<span class="cap-pill">${escapeHtml(s)}</span>`).join("")}
      </div>
    </div>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;
  state.activeProjectId = null;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function renderCraftMarquee() {
  const topEl = document.getElementById("craft-marquee-top");
  const bottomEl = document.getElementById("craft-marquee-bottom");
  if (!topEl || !bottomEl) return;

  const row1 = [
    { label: "ESP32 / ESP32-S3", tone: "" },
    { label: "FDM & SLA 3D Printing", tone: "amber" },
    { label: "Oscilloscope Diagnostics", tone: "green" },
    { label: "Avionics Wiring Harnesses", tone: "" },
    { label: "PCB Layout & SMD Rework", tone: "amber" },
    { label: "Autodesk Inventor CAD", tone: "green" },
  ];

  const row2 = [
    { label: "İHA-1 UAV Pilot", tone: "amber" },
    { label: "RF & Spectrum Analysis", tone: "" },
    { label: "Embedded C / C++", tone: "green" },
    { label: "Op-Amp Signal Conditioning", tone: "amber" },
    { label: "Creality K1 / Bambu X1C", tone: "" },
    { label: "Log-Driven Fault RCA", tone: "green" },
  ];

  const renderTrack = (items) =>
    [...items, ...items]
      .map(
        (item) =>
          `<span class="craft-chip ${item.tone}"><span class="craft-chip-dot" aria-hidden="true"></span>${escapeHtml(item.label)}</span>`
      )
      .join("");

  topEl.innerHTML = renderTrack(row1);
  bottomEl.innerHTML = renderTrack(row2);
}

function renderAll() {
  renderStaticTexts();
  renderMetrics();
  renderCraftMarquee();
  renderProjects();
  renderExperience();
  renderWorkshop();
  renderCapabilities();
  renderEducation();
  if (state.activeProjectId) {
    openProjectModal(state.activeProjectId);
  }
}

function bindEvents() {
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.langBtn === "tr" ? "tr" : "en";
      localStorage.setItem(STORAGE_KEY, state.lang);
      renderAll();
    });
  });

  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter || "all";
      renderProjects();
    });
  });

  const projectsGrid = document.getElementById("projects-grid");
  if (projectsGrid) {
    projectsGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-project-id]");
      if (card) openProjectModal(card.dataset.projectId);
    });
    projectsGrid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("[data-project-id]");
        if (card) {
          e.preventDefault();
          openProjectModal(card.dataset.projectId);
        }
      }
    });
  }

  document.getElementById("modal-close-btn")?.addEventListener("click", closeProjectModal);
  document.getElementById("project-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "project-modal") closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.activeProjectId) closeProjectModal();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initAmbientArt();
  bindEvents();
  renderAll();
});
