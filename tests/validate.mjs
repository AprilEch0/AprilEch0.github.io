import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PORTFOLIO_DATA } from "../src/data/portfolioData.js";
import { renderDiagramSvg } from "../src/scripts/diagrams.js";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// One-way SHA-256 hashes of redacted employer names, internal identifiers, and commercial details
// so private strings are never stored in plaintext inside the public test suite.
const REDACTED_NGRAM_HASHES = new Set([
  "b955dcad5f340bfe1fe78020969cbf0ca9b6cdc22f507d9e85b33c93b4285d9c",
  "6a87911617967a5a50e05f6722403cb258934449ff41c6592c36b989ebf29275",
  "d8635a87fe62ec289042e2699ec85d36764cbfff9727834b2dbe980a0576a016",
  "3690959d296df06efcf21560a0a1bb50b18bec077da0da6060bba155332369bd",
  "cb02cadff2194a7371aeb4bcf78ef95c237fbf44be026eb7599876c81e8ec11a",
  "df4e787e2b946f811d0056a8b0e87bed13889f984e4b78791ae829d5c872a814",
  "273c3e9d8ef23f65b774c4f99260d0dc504f54b7d02554e900551235b8275818",
  "d2064c2ad41018039ad896b7f2f8e07d18d6116e94d4f300e1d8a73969fd9c7c",
  "47c5b4388d82c7b99f5c7c4d083785a337ea2a42f29d3b42a427c14459d00110",
  "d97e14511fac1386b41b29795d6768f9872025af3ab3026650fe883b1264c191",
  "366e45b436f10dddfce12b9f1831e5c61fbf87a03374181442a994053fcb9eb4",
  "5eeed60b7c2347d258528272d5c691ad7ab9c240905b1d2c473a2c4a2a43f9cb",
  "aecfec783cd4a01ef445b53be6631038e63fd25e139506803856bd0c7f93dcdc",
  "02a90bdec37367259071577f2dc6f6d886cf6f2e65db3a3b7a108075fb68e862",
  "21a51c8627a86704919e9a4f2de7355c3b509f4cc8123a4c7685f8ead4a3ccac",
  "e1a0d24c0aaeab886e868595a350b807b4b691dcfccdeba2ac56967d08d2038a",
  "a502831d92ddd39b96ff8698fd955fb2b65792912c8a394a96d69ac1493b8002",
  "8547df69e517632fd356284d53644ddc6f11e6a7bf33426cd71df18fc8b227da",
  "110649946abbf503876502723547890f5100e3b835c8281eca30d697ace45e6a",
]);

function sha256(text) {
  return crypto.createHash("sha256").update(text).digest("hex");
}

function checkFilesExist() {
  const required = [
    "index.html",
    "README.md",
    "PROFILE_README.md",
    ".nojekyll",
    "assets/favicon.svg",
    "assets/avatar.jpg",
    "assets/workshop.jpg",
    "src/styles/main.css",
    "src/scripts/app.js",
    "src/scripts/ambient.js",
    "src/scripts/diagrams.js",
    "src/data/portfolioData.js",
    ".github/workflows/deploy-pages.yml",
  ];

  for (const rel of required) {
    const full = path.join(rootDir, rel);
    assert.ok(fs.existsSync(full), `Missing required file: ${rel}`);
  }
}

function checkBilingualParity() {
  const enKeys = Object.keys(PORTFOLIO_DATA.ui.en).sort();
  const trKeys = Object.keys(PORTFOLIO_DATA.ui.tr).sort();
  assert.deepEqual(enKeys, trKeys, "UI EN/TR top-level keys must match");

  const enNavKeys = Object.keys(PORTFOLIO_DATA.ui.en.nav).sort();
  const trNavKeys = Object.keys(PORTFOLIO_DATA.ui.tr.nav).sort();
  assert.deepEqual(enNavKeys, trNavKeys, "UI EN/TR nav keys must match");

  assert.ok(PORTFOLIO_DATA.projects.length >= 6, "Expected at least 6 documented projects");
  for (const project of PORTFOLIO_DATA.projects) {
    assert.ok(project.title.en && project.title.tr, `Missing bilingual title for ${project.id}`);
    assert.ok(project.summary.en && project.summary.tr, `Missing bilingual summary for ${project.id}`);
    assert.ok(project.outcome.en && project.outcome.tr, `Missing bilingual outcome for ${project.id}`);
    const svg = renderDiagramSvg(project.diagramId);
    assert.ok(svg.includes("<svg") && svg.includes("</svg>"), `Missing SVG diagram for ${project.id}`);
    if (project.docPath) {
      assert.ok(fs.existsSync(path.join(rootDir, project.docPath)), `Missing docPath: ${project.docPath}`);
    }
  }
}

function checkPrivacyAndNdaGuards() {
  assert.equal(PORTFOLIO_DATA.profile.email, undefined, "profile.email must be omitted");
  assert.equal(PORTFOLIO_DATA.profile.linkedinUrl, undefined, "profile.linkedinUrl must be omitted");

  const docsDir = path.join(rootDir, "docs", "projects");
  const docFiles = fs
    .readdirSync(docsDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => path.join("docs", "projects", f));

  const filesToScan = [
    "index.html",
    "README.md",
    "PROFILE_README.md",
    "src/data/portfolioData.js",
    "src/scripts/app.js",
    "src/scripts/ambient.js",
    "src/scripts/diagrams.js",
    ...docFiles,
  ];

  const contactPatterns = [
    { name: "email address", regex: /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i },
    { name: "mailto link", regex: /mailto:/i },
    { name: "LinkedIn URL", regex: /linkedin\.com/i },
    { name: "phone number", regex: /\b0?5\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}\b|\b5\d{9}\b/ },
  ];

  for (const rel of filesToScan) {
    const content = fs.readFileSync(path.join(rootDir, rel), "utf8");
    for (const { name, regex } of contactPatterns) {
      assert.ok(!regex.test(content), `Forbidden ${name} found in ${rel}`);
    }

    const tokens = content
      .toLowerCase()
      .split(/[\s"'`.,:;!?()[\]{}<>/\\|*+=]+/)
      .filter(Boolean);

    for (let i = 0; i < tokens.length; i += 1) {
      for (let n = 1; n <= 3 && i + n <= tokens.length; n += 1) {
        const phrase = tokens.slice(i, i + n).join(" ");
        assert.ok(
          !REDACTED_NGRAM_HASHES.has(sha256(phrase)),
          `Forbidden redacted term detected in ${rel} (token window size ${n})`
        );
      }
    }
  }

  const avionicsExp = PORTFOLIO_DATA.experience.find((e) =>
    e.company.includes("Defence & Aviation Simulation")
  );
  assert.ok(avionicsExp, "Defence & Aviation Simulation experience entry must exist");
  assert.ok(
    avionicsExp.ndaNote?.en && avionicsExp.ndaNote?.tr,
    "Avionics NDA notice must be present in EN and TR"
  );
}

function checkHtmlReferences() {
  const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
  const appJs = fs.readFileSync(path.join(rootDir, "src/scripts/app.js"), "utf8");
  const ambientJs = fs.readFileSync(path.join(rootDir, "src/scripts/ambient.js"), "utf8");
  const css = fs.readFileSync(path.join(rootDir, "src/styles/main.css"), "utf8");

  const idMatches = [
    ...[...appJs.matchAll(/set\("([^"]+)"/g)].map((m) => m[1]),
    ...[...appJs.matchAll(/getElementById\("([^"]+)"/g)].map((m) => m[1]),
    ...[...ambientJs.matchAll(/getElementById\("([^"]+)"/g)].map((m) => m[1]),
  ];
  for (const id of new Set(idMatches)) {
    assert.ok(html.includes(`id="${id}"`), `index.html is missing element id="${id}"`);
  }

  const localRefs = [...html.matchAll(/(?:src|href)="\.\/([^"]+)"/g)].map((m) => m[1]);
  for (const rel of localRefs) {
    assert.ok(fs.existsSync(path.join(rootDir, rel)), `index.html references missing asset: ${rel}`);
  }

  for (const selector of [
    ".avatar-portal",
    ".hero-art-panel",
    ".craft-marquee-section",
    ".float-hw-item",
    "#pcb-canvas",
  ]) {
    assert.ok(css.includes(selector), `main.css is missing artistic selector: ${selector}`);
  }
}

checkFilesExist();
checkBilingualParity();
checkPrivacyAndNdaGuards();
checkHtmlReferences();

console.log("All portfolio validation checks passed.");
