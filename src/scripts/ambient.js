// Ambient kinetic hardware artwork: live PCB trace network + floating ESP32 / 3D printer / oscilloscope / UAV SVGs.

const FLOATING_ITEMS = [
  {
    kind: "esp32",
    top: "8%",
    left: "3%",
    size: 132,
    duration: "26s",
    delay: "0s",
    rotate: "-10deg",
    driftX: "28px",
    driftY: "-36px",
  },
  {
    kind: "printer3d",
    top: "14%",
    right: "3%",
    size: 146,
    duration: "31s",
    delay: "-6s",
    rotate: "8deg",
    driftX: "-30px",
    driftY: "-42px",
  },
  {
    kind: "oscilloscope",
    top: "38%",
    left: "2%",
    size: 140,
    duration: "29s",
    delay: "-11s",
    rotate: "6deg",
    driftX: "24px",
    driftY: "-32px",
  },
  {
    kind: "uav",
    top: "44%",
    right: "2%",
    size: 136,
    duration: "24s",
    delay: "-4s",
    rotate: "-8deg",
    driftX: "-26px",
    driftY: "-34px",
  },
  {
    kind: "ic-chip",
    top: "66%",
    left: "4%",
    size: 118,
    duration: "27s",
    delay: "-15s",
    rotate: "12deg",
    driftX: "22px",
    driftY: "-28px",
  },
  {
    kind: "printer3d",
    top: "74%",
    right: "4%",
    size: 126,
    duration: "33s",
    delay: "-9s",
    rotate: "-7deg",
    driftX: "-22px",
    driftY: "-30px",
  },
  {
    kind: "esp32",
    top: "90%",
    left: "12%",
    size: 114,
    duration: "28s",
    delay: "-19s",
    rotate: "9deg",
    driftX: "20px",
    driftY: "-26px",
  },
  {
    kind: "soldering",
    top: "88%",
    right: "10%",
    size: 120,
    duration: "25s",
    delay: "-7s",
    rotate: "-12deg",
    driftX: "-20px",
    driftY: "-26px",
  },
];

function getHardwareSvg(kind) {
  switch (kind) {
    case "esp32":
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="26" y="14" width="68" height="92" rx="6" stroke="#22d3ee" stroke-width="1.6" fill="#0b131e" fill-opacity="0.55" />
          <path d="M40 22 H80 V30 H48 V36 H76" stroke="#f59e0b" stroke-width="1.6" stroke-linecap="round" />
          <rect x="38" y="42" width="44" height="34" rx="3" stroke="#94a3b8" stroke-width="1.4" fill="#131c28" fill-opacity="0.7" />
          <text x="60" y="62" text-anchor="middle" fill="#22d3ee" font-family="monospace" font-size="9.5" font-weight="700">ESP32</text>
          <rect x="49" y="96" width="22" height="10" rx="2" stroke="#10b981" stroke-width="1.4" />
          <circle cx="42" cy="88" r="2.5" fill="#10b981" />
          <circle cx="78" cy="88" r="2.5" fill="#f59e0b" />
          <g fill="#f59e0b">
            <rect x="20" y="28" width="6" height="3" /><rect x="20" y="38" width="6" height="3" />
            <rect x="20" y="48" width="6" height="3" /><rect x="20" y="58" width="6" height="3" />
            <rect x="20" y="68" width="6" height="3" /><rect x="20" y="78" width="6" height="3" />
            <rect x="20" y="88" width="6" height="3" />
            <rect x="94" y="28" width="6" height="3" /><rect x="94" y="38" width="6" height="3" />
            <rect x="94" y="48" width="6" height="3" /><rect x="94" y="58" width="6" height="3" />
            <rect x="94" y="68" width="6" height="3" /><rect x="94" y="78" width="6" height="3" />
            <rect x="94" y="88" width="6" height="3" />
          </g>
        </svg>`;
    case "printer3d":
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="16" y="14" width="88" height="92" rx="6" stroke="#f59e0b" stroke-width="1.6" fill="#0b131e" fill-opacity="0.5" />
          <line x1="24" y1="36" x2="96" y2="36" stroke="#22d3ee" stroke-width="2" />
          <rect x="48" y="28" width="24" height="18" rx="3" stroke="#22d3ee" stroke-width="1.5" fill="#131c28" />
          <polygon points="56,46 64,46 60,55" fill="#f59e0b" />
          <path d="M40 84 H80 L76 68 H44 Z" stroke="#10b981" stroke-width="1.5" fill="#10b981" fill-opacity="0.14" />
          <line x1="43" y1="74" x2="77" y2="74" stroke="#10b981" stroke-width="1" stroke-dasharray="3 2" />
          <line x1="42" y1="79" x2="78" y2="79" stroke="#10b981" stroke-width="1" />
          <rect x="26" y="86" width="68" height="6" rx="2" stroke="#94a3b8" stroke-width="1.4" />
          <circle cx="90" cy="99" r="3" fill="#22d3ee" />
        </svg>`;
    case "oscilloscope":
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="24" width="96" height="72" rx="8" stroke="#22d3ee" stroke-width="1.6" fill="#0b131e" fill-opacity="0.55" />
          <rect x="20" y="32" width="56" height="44" rx="4" stroke="#334863" stroke-width="1.2" fill="#071018" />
          <line x1="20" y1="54" x2="76" y2="54" stroke="#223042" stroke-width="1" />
          <line x1="48" y1="32" x2="48" y2="76" stroke="#223042" stroke-width="1" />
          <path d="M22 54 Q30 36 38 54 T54 54 T70 54" stroke="#10b981" stroke-width="1.8" />
          <path d="M22 65 H30 V45 H42 V65 H54 V45 H66 V65 H74" stroke="#f59e0b" stroke-width="1.4" opacity="0.85" />
          <circle cx="92" cy="40" r="5" stroke="#f59e0b" stroke-width="1.4" />
          <circle cx="92" cy="56" r="5" stroke="#22d3ee" stroke-width="1.4" />
          <circle cx="92" cy="72" r="4" stroke="#10b981" stroke-width="1.4" />
        </svg>`;
    case "uav":
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="28" y1="28" x2="92" y2="92" stroke="#22d3ee" stroke-width="2" stroke-linecap="round" />
          <line x1="92" y1="28" x2="28" y2="92" stroke="#22d3ee" stroke-width="2" stroke-linecap="round" />
          <circle cx="28" cy="28" r="15" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="5 3" />
          <circle cx="92" cy="28" r="15" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="5 3" />
          <circle cx="28" cy="92" r="15" stroke="#10b981" stroke-width="1.4" stroke-dasharray="5 3" />
          <circle cx="92" cy="92" r="15" stroke="#10b981" stroke-width="1.4" stroke-dasharray="5 3" />
          <rect x="48" y="48" width="24" height="24" rx="5" stroke="#22d3ee" stroke-width="1.6" fill="#0b131e" />
          <circle cx="60" cy="60" r="4" fill="#f59e0b" />
        </svg>`;
    case "ic-chip":
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="34" y="34" width="52" height="52" rx="6" stroke="#10b981" stroke-width="1.8" fill="#0b131e" fill-opacity="0.6" />
          <circle cx="44" cy="44" r="3" fill="#f59e0b" />
          <text x="60" y="64" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="10">MCU</text>
          <g stroke="#22d3ee" stroke-width="1.6" stroke-linecap="round">
            <line x1="44" y1="20" x2="44" y2="34" /><line x1="55" y1="20" x2="55" y2="34" />
            <line x1="65" y1="20" x2="65" y2="34" /><line x1="76" y1="20" x2="76" y2="34" />
            <line x1="44" y1="86" x2="44" y2="100" /><line x1="55" y1="86" x2="55" y2="100" />
            <line x1="65" y1="86" x2="65" y2="100" /><line x1="76" y1="86" x2="76" y2="100" />
            <line x1="20" y1="44" x2="34" y2="44" /><line x1="20" y1="55" x2="34" y2="55" />
            <line x1="20" y1="65" x2="34" y2="65" /><line x1="20" y1="76" x2="34" y2="76" />
            <line x1="86" y1="44" x2="100" y2="44" /><line x1="86" y1="55" x2="100" y2="55" />
            <line x1="86" y1="65" x2="100" y2="65" /><line x1="86" y1="76" x2="100" y2="76" />
          </g>
        </svg>`;
    case "soldering":
    default:
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 94 L46 70 L54 78 L30 102 Z" stroke="#22d3ee" stroke-width="1.6" fill="#0b131e" />
          <path d="M50 74 L78 46" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" />
          <polygon points="78,42 94,28 84,48" fill="#f59e0b" />
          <circle cx="94" cy="28" r="5" stroke="#f59e0b" stroke-width="1.4" opacity="0.65" />
          <path d="M28 38 H54 L66 50" stroke="#10b981" stroke-width="1.5" stroke-dasharray="4 3" />
          <circle cx="28" cy="38" r="3" fill="#10b981" />
        </svg>`;
  }
}

function mountFloatingHardware() {
  const container = document.getElementById("floating-hardware");
  if (!container) return;

  container.innerHTML = FLOATING_ITEMS.map((item) => {
    const pos = [
      item.top ? `top:${item.top}` : "",
      item.left ? `left:${item.left}` : "",
      item.right ? `right:${item.right}` : "",
    ]
      .filter(Boolean)
      .join(";");

    return `
      <div
        class="float-hw-item"
        style="${pos};width:${item.size}px;height:${item.size}px;--hw-rot:${item.rotate};--hw-dx:${item.driftX};--hw-dy:${item.driftY};animation-duration:${item.duration};animation-delay:${item.delay};"
      >
        ${getHardwareSvg(item.kind)}
      </div>`;
  }).join("");
}

function startPcbCanvas() {
  const canvas = document.getElementById("pcb-canvas");
  if (!(canvas instanceof HTMLCanvasElement)) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let traces = [];
  let pulses = [];
  let pointer = { x: -9999, y: -9999 };

  const colors = ["#22d3ee", "#f59e0b", "#10b981"];

  function buildTraces() {
    traces = [];
    pulses = [];
    const count = Math.max(14, Math.min(34, Math.floor(width / 55)));
    for (let i = 0; i < count; i += 1) {
      const startX = Math.random() * width;
      const startY = Math.random() * height;
      const pts = [{ x: startX, y: startY }];
      let cx = startX;
      let cy = startY;
      const segs = 3 + Math.floor(Math.random() * 4);
      for (let s = 0; s < segs; s += 1) {
        const len = 55 + Math.random() * 110;
        const dir = Math.floor(Math.random() * 4);
        if (dir === 0) cx += len;
        else if (dir === 1) cx -= len;
        else if (dir === 2) {
          cx += len * 0.7;
          cy += len * 0.7;
        } else {
          cy += len;
        }
        pts.push({ x: cx, y: cy });
      }
      const color = colors[i % colors.length];
      traces.push({ pts, color });
      pulses.push({
        traceIdx: i,
        t: Math.random(),
        speed: 0.0022 + Math.random() * 0.0032,
        color,
      });
    }
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildTraces();
  }

  function sampleTrace(pts, t) {
    const totalSegs = pts.length - 1;
    const scaled = t * totalSegs;
    const idx = Math.min(totalSegs - 1, Math.floor(scaled));
    const localT = scaled - idx;
    const a = pts[idx];
    const b = pts[idx + 1];
    return {
      x: a.x + (b.x - a.x) * localT,
      y: a.y + (b.y - a.y) * localT,
    };
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    if (pointer.x > 0 && pointer.y > 0) {
      const grad = ctx.createRadialGradient(pointer.x, pointer.y, 10, pointer.x, pointer.y, 260);
      grad.addColorStop(0, "rgba(34, 211, 238, 0.08)");
      grad.addColorStop(1, "rgba(34, 211, 238, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }

    for (const tr of traces) {
      ctx.beginPath();
      ctx.moveTo(tr.pts[0].x, tr.pts[0].y);
      for (let i = 1; i < tr.pts.length; i += 1) {
        ctx.lineTo(tr.pts[i].x, tr.pts[i].y);
      }
      ctx.strokeStyle = tr.color;
      ctx.globalAlpha = 0.09;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const start = tr.pts[0];
      const end = tr.pts[tr.pts.length - 1];
      ctx.fillStyle = tr.color;
      ctx.globalAlpha = 0.16;
      ctx.beginPath();
      ctx.arc(start.x, start.y, 2.4, 0, Math.PI * 2);
      ctx.arc(end.x, end.y, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!prefersReduced) {
      for (const p of pulses) {
        p.t += p.speed;
        if (p.t >= 1) p.t = 0;
        const pos = sampleTrace(traces[p.traceIdx].pts, p.t);
        ctx.globalAlpha = 0.55;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 0.18;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(drawFrame);
    }
  }

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  });

  resize();
  drawFrame();
}

export function initAmbientArt() {
  mountFloatingHardware();
  startPcbCanvas();
}
