const DIAGRAM_LAYOUTS = {
  "cable-machine": {
    nodes: [
      { x: 20, y: 42, w: 155, h: 64, title: "Operational Need", sub: "Batch Cable Prep", accent: "#F59E0B" },
      { x: 205, y: 42, w: 165, h: 64, title: "Owned Scope", sub: "CAD, Control & HMI", accent: "#22D3EE" },
      { x: 400, y: 42, w: 150, h: 64, title: "Verification", sub: "Reference Calibration", accent: "#10B981" },
      { x: 580, y: 42, w: 140, h: 64, title: "Field Result", sub: "±1 cm / 10 m · 1 day", accent: "#F59E0B" },
    ],
    edges: [
      [175, 74, 205, 74],
      [370, 74, 400, 74],
      [550, 74, 580, 74],
    ],
  },
  "ulp-ir-glove": {
    nodes: [
      { x: 20, y: 42, w: 155, h: 64, title: "Operational Need", sub: "Unwired Port Safety", accent: "#F59E0B" },
      { x: 205, y: 42, w: 165, h: 64, title: "Owned Scope", sub: "ULP & Wireless Node", accent: "#22D3EE" },
      { x: 400, y: 42, w: 150, h: 64, title: "Validation", sub: "Multi-Week Current Log", accent: "#10B981" },
      { x: 580, y: 42, w: 140, h: 64, title: "Design Target", sub: ">1 yr Battery Life", accent: "#F59E0B" },
    ],
    edges: [
      [175, 74, 205, 74],
      [370, 74, 400, 74],
      [550, 74, 580, 74],
    ],
  },
  "peristaltic-transfer": {
    nodes: [
      { x: 20, y: 42, w: 155, h: 64, title: "Operational Need", sub: "20 L Viscous Dosing", accent: "#F59E0B" },
      { x: 205, y: 42, w: 165, h: 64, title: "Owned Scope", sub: "Mount, Drive & HMI", accent: "#22D3EE" },
      { x: 400, y: 42, w: 150, h: 64, title: "Calibration", sub: "Timed Dosing Cycles", accent: "#10B981" },
      { x: 580, y: 42, w: 140, h: 64, title: "Field Result", sub: "Daily Operational Use", accent: "#F59E0B" },
    ],
    edges: [
      [175, 74, 205, 74],
      [370, 74, 400, 74],
      [550, 74, 580, 74],
    ],
  },
  "brake-pad-rig": {
    nodes: [
      { x: 20, y: 42, w: 155, h: 64, title: "Research Goal", sub: "Specimen Excitation", accent: "#F59E0B" },
      { x: 205, y: 42, w: 165, h: 64, title: "Owned Scope", sub: "Fixture & Conditioning", accent: "#22D3EE" },
      { x: 400, y: 42, w: 150, h: 64, title: "Acquisition", sub: "Live Waveform UI", accent: "#10B981" },
      { x: 580, y: 42, w: 140, h: 64, title: "Current Status", sub: "Exploratory Bench", accent: "#F59E0B" },
    ],
    edges: [
      [175, 74, 205, 74],
      [370, 74, 400, 74],
      [550, 74, 580, 74],
    ],
  },
  "blood-bank-rca": {
    nodes: [
      { x: 20, y: 42, w: 155, h: 64, title: "Field Symptom", sub: ">1:8 Dilution Failure", accent: "#F59E0B" },
      { x: 205, y: 42, w: 165, h: 64, title: "Diagnostic Scope", sub: "Log Trace & Board Fix", accent: "#22D3EE" },
      { x: 400, y: 42, w: 150, h: 64, title: "Quantified Gap", sub: "~36.5 µL vs 40 µL", accent: "#10B981" },
      { x: 580, y: 42, w: 140, h: 64, title: "Field Impact", sub: "2 Approved Upgrades", accent: "#F59E0B" },
    ],
    edges: [
      [175, 74, 205, 74],
      [370, 74, 400, 74],
      [550, 74, 580, 74],
    ],
  },
  "early-foundations": {
    nodes: [
      { x: 20, y: 42, w: 210, h: 64, title: "TÜBİTAK Smart Bin", sub: "Interactive Sensor Unit", accent: "#F59E0B" },
      { x: 265, y: 42, w: 210, h: 64, title: "Periodic Table App", sub: "Name & Voice Lookup", accent: "#22D3EE" },
      { x: 510, y: 42, w: 210, h: 64, title: "TEKNOFEST UUV", sub: "Concept Submission", accent: "#10B981" },
    ],
    edges: [
      [230, 74, 265, 74],
      [475, 74, 510, 74],
    ],
  },
};

export function renderDiagramSvg(diagramId) {
  const layout = DIAGRAM_LAYOUTS[diagramId];
  if (!layout) return "";

  const edgesSvg = layout.edges
    .map(
      ([x1, y1, x2, y2]) =>
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#475569" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arrow)" />`
    )
    .join("");

  const nodesSvg = layout.nodes
    .map(
      (n) => `
      <g>
        <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="8" fill="#111827" stroke="${n.accent}" stroke-width="1.5" />
        <text x="${n.x + n.w / 2}" y="${n.y + 26}" text-anchor="middle" fill="#F8FAFC" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5" font-weight="600">${n.title}</text>
        <text x="${n.x + n.w / 2}" y="${n.y + 44}" text-anchor="middle" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="10.5">${n.sub}</text>
      </g>`
    )
    .join("");

  return `
    <svg viewBox="0 0 740 150" class="diagram-svg" role="img" aria-label="Ownership and outcome flow diagram">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
        </marker>
      </defs>
      ${edgesSvg}
      ${nodesSvg}
    </svg>
  `;
}
