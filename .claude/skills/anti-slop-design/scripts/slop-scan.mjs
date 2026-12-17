#!/usr/bin/env node
/**
 * slop-scan: find generic-AI design defaults in source files.
 *
 * Usage:
 *   node slop-scan.mjs [paths...] [--json] [--strict] [--threshold=10]
 *
 * With no paths it scans src, app, components, pages, styles, and public when
 * they exist. A finding is waived by a comment containing `slop-ok: <reason>`
 * on the same line or the line above. Waivers are reported, not hidden.
 *
 * No dependencies. Node 18+.
 */
import fs from "node:fs";
import path from "node:path";

const WEIGHT = { high: 5, med: 3, low: 1 };
const DEFAULT_ROOTS = ["src", "app", "components", "pages", "styles", "public"];
const SKIP_DIRS = new Set([
  "node_modules",
  ".next",
  "dist",
  "build",
  "out",
  ".git",
  "coverage",
  ".turbo",
  ".vercel",
  ".claude",
]);
const CODE_EXT = new Set([
  ".js",
  ".jsx",
  ".ts",
  ".tsx",
  ".mjs",
  ".cjs",
  ".vue",
  ".svelte",
  ".astro",
]);
const STYLE_EXT = new Set([".css", ".scss", ".sass", ".less"]);
const TEXT_EXT = new Set([".html", ".htm", ".md", ".mdx"]);

const OVERUSED_SANS = [
  "Inter",
  "Roboto",
  "Open Sans",
  "Poppins",
  "Montserrat",
  "Lato",
  "Nunito",
  "Plus Jakarta Sans",
  "Manrope",
  "DM Sans",
  "Geist",
  "Satoshi",
  "General Sans",
  "Clash Display",
  "Cabinet Grotesk",
];
const CLICHE_SERIF = ["Playfair Display", "Cormorant", "DM Serif Display"];
const FRAMEWORK_HEX =
  "6366f1|8b5cf6|a855f7|3b82f6|ec4899|10b981|4f46e5|7c3aed|9333ea|d946ef";

const fontAlternation = (names, sep) =>
  names.map((n) => n.replace(/ /g, sep)).join("|");

/**
 * Line rules. `scope` picks which part of the line a rule sees:
 * - "raw": the whole line (class names, CSS, imports)
 * - "copy": user-facing text only (string literals and JSX text in code;
 *   the whole line in HTML and Markdown)
 */
const LINE_RULES = [
  // Color
  {
    id: "ai-gradient",
    category: "color",
    severity: "high",
    scope: "raw",
    re: /\bfrom-(?:purple|violet|indigo|fuchsia)-\d{2,3}\b[^\n]*?\b(?:via|to)-(?:pink|blue|cyan|sky|fuchsia|purple|violet|indigo|rose)-\d{2,3}\b/,
    message: "Purple/indigo gradient into pink or blue: the default AI look.",
    fix: "Build a palette from a real source and give the accent one meaning.",
  },
  {
    id: "ai-gradient-css",
    category: "color",
    severity: "high",
    scope: "raw",
    re: new RegExp(`linear-gradient\\([^)]*#(?:${FRAMEWORK_HEX})\\b`, "i"),
    message: "CSS gradient built from framework default purples/blues.",
    fix: "Use flat color with intent, or a gradient sampled from a real material.",
  },
  {
    id: "framework-hex",
    category: "color",
    severity: "med",
    scope: "raw",
    re: new RegExp(`#(?:${FRAMEWORK_HEX})\\b`, "i"),
    message: "Framework default palette hex used verbatim.",
    fix: "Define role tokens (--accent, --ink) from a sampled palette.",
  },
  {
    id: "gradient-text",
    category: "type",
    severity: "high",
    scope: "raw",
    re: /\bbg-clip-text\b[^\n]*\btext-transparent\b|\btext-transparent\b[^\n]*\bbg-clip-text\b|background-clip:\s*text/,
    message: "Gradient-filled headline text.",
    fix: "Get emphasis from scale, weight, or a signature underline instead.",
  },
  {
    id: "glow-blob",
    category: "surface",
    severity: "med",
    scope: "raw",
    re: /(?=[^\n]*\brounded-full\b)[^\n]*\bblur-(?:2xl|3xl|\[\d{2,}px\])\b/,
    message: "Blurred color blob used as background decoration.",
    fix: "Remove it, or replace it with a texture that carries meaning.",
  },
  // Type
  {
    id: "default-font-css",
    category: "type",
    severity: "med",
    scope: "raw",
    re: new RegExp(
      `font-family\\s*:\\s*["']?(?:${fontAlternation(OVERUSED_SANS, " ")})\\b`,
      "i",
    ),
    message: "Overused default typeface as the primary family.",
    fix: "Choose a pairing for the content's voice (see craft-playbook.md).",
  },
  {
    id: "default-font-cdn",
    category: "type",
    severity: "med",
    scope: "raw",
    re: new RegExp(
      `fonts\\.googleapis\\.com/css2?\\?family=(?:${fontAlternation(
        [...OVERUSED_SANS, ...CLICHE_SERIF],
        "\\+",
      )})\\b`,
      "i",
    ),
    message: "Overused default typeface loaded from Google Fonts.",
    fix: "Choose a pairing with a reason, and self-host it.",
  },
  {
    id: "geist-default",
    category: "type",
    severity: "low",
    scope: "raw",
    re: /from\s+["']geist\/font/,
    message: "Geist: the current scaffold default typeface.",
    fix: "Keep it only with a written reason; otherwise choose for voice.",
  },
  // Components and surface
  {
    id: "glassmorphism",
    category: "surface",
    severity: "med",
    scope: "raw",
    re: /\bbackdrop-blur(?:-\w+)?\b[^\n]*\bbg-white\/\d+|\bbg-white\/\d+[^\n]*\bbackdrop-blur(?:-\w+)?\b/,
    message: "Glassmorphism surface.",
    fix: "Use a solid surface, a rule, or a tinted ground with real layering.",
  },
  {
    id: "default-card",
    category: "surface",
    severity: "low",
    scope: "raw",
    re: /(?=[^\n]*\brounded-(?:2xl|3xl)\b)[^\n]*\bshadow-(?:lg|xl|2xl)\b/,
    message: "rounded-2xl + shadow-lg: the default card.",
    fix: "Use structure from rules, spacing, or a signature corner instead.",
  },
  {
    id: "icon-in-circle",
    category: "surface",
    severity: "low",
    scope: "raw",
    re: /(?=[^\n]*\brounded-full\b)(?=[^\n]*\b(?:h|w|size)-(?:10|12|14|16)\b)[^\n]*\bbg-[a-z]+-(?:50|100)\b/,
    message: "Icon inside a tinted circle: the feature-card cliché.",
    fix: "Show proof (a screenshot, a number) instead of a decorative icon.",
  },
  {
    id: "ai-sparkle-icon",
    category: "surface",
    severity: "med",
    scope: "raw",
    re: /import\s*\{[^}]*\bSparkles?(?:Icon)?\b[^}]*\}\s*from\s*["'](?:lucide-react|@heroicons|react-icons)/,
    message: "Sparkle icon to signal 'AI'.",
    fix: "Show what the AI produces instead of a symbol for it.",
  },
  {
    id: "sparkle-emoji",
    category: "surface",
    severity: "med",
    scope: "copy",
    re: /✨/,
    message: "Sparkle emoji in UI copy.",
    fix: "Delete it; let the content carry the excitement.",
  },
  {
    id: "emoji-heading",
    category: "type",
    severity: "med",
    scope: "raw",
    re: /<(?:h[1-6]|button)\b[^>]*>[^<]*\p{Extended_Pictographic}/u,
    message: "Emoji in a heading or button.",
    fix: "Use type and layout for emphasis.",
  },
  // Layout and motion
  {
    id: "fade-up-aos",
    category: "motion",
    severity: "med",
    scope: "raw",
    re: /data-aos=["']fade-up/,
    message: "Fade-up on scroll.",
    fix: "Pick one motion principle tied to the product's behavior.",
  },
  {
    id: "logo-marquee",
    category: "motion",
    severity: "low",
    scope: "raw",
    re: /\banimate-(?:marquee|scroll|infinite-scroll)\b/,
    message: "Infinite marquee.",
    fix: "Show fewer, stronger proof points, still.",
  },
  {
    id: "most-popular-tier",
    category: "layout",
    severity: "low",
    scope: "copy",
    re: /\bmost popular\b/i,
    message: "'Most popular' middle pricing tier: the template stack.",
    fix: "Recommend the plan based on the visitor's situation instead.",
  },
  // Copy
  {
    id: "lorem-ipsum",
    category: "copy",
    severity: "high",
    scope: "copy",
    re: /\blorem ipsum\b/i,
    message: "Placeholder copy.",
    fix: "Write the real copy; design depends on it.",
  },
  {
    id: "placeholder-person",
    category: "copy",
    severity: "high",
    scope: "copy",
    re: /\b(?:John|Jane) (?:Doe|Smith)\b/,
    message: "Placeholder person.",
    fix: "Use a real customer (with permission) or remove the testimonial.",
  },
  {
    id: "banned-phrase",
    category: "copy",
    severity: "med",
    scope: "copy",
    // "unlock" only in its marketing sense, so a real lock/unlock action passes.
    re: /\b(?:unlock(?:s|ing)? (?:the (?:power|potential|full)|your (?:potential|full|true|team|business)|new (?:levels|possibilities)|(?:growth|insights|productivity|success|creativity)\b)|unleash\w*|supercharg\w*|elevat(?:e|es|ing) your|empower\w*|harness(?:es|ing)? the|leverag(?:e|es|ing)|seamless(?:ly)?|effortless(?:ly)?|cutting[- ]edge|state[- ]of[- ]the[- ]art|next[- ]level|game[- ]chang\w*|revolutioni[sz]\w*|transform your|all[- ]in[- ]one|world[- ]class|best[- ]in[- ]class|delve\w*)/i,
    message: "Banned filler phrase.",
    fix: "Say the specific outcome in the customer's words.",
  },
  {
    id: "soft-filler",
    category: "copy",
    severity: "low",
    scope: "copy",
    re: /\b(?:robust|streamlin(?:e|es|ed|ing)|innovative|intuitive|powerful)\b/i,
    message: "Vague filler word; check that it's backed by a specific.",
    fix: "Replace the adjective with the fact that earns it.",
  },
  {
    id: "banned-construction",
    category: "copy",
    severity: "med",
    scope: "copy",
    re: /in today'?s fast[- ]paced|say goodbye to|look no further|to the next level|\bnot just [^.,]{1,40}, (?:it'?s|but)\b|whether you'?re an? [^.,]{1,30} or an? /i,
    message: "Stock AI sentence construction.",
    fix: "Rewrite it as a plain, specific claim.",
  },
  {
    id: "ai-powered",
    category: "copy",
    severity: "low",
    scope: "copy",
    re: /\bAI[- ]powered\b/i,
    message: "'AI-powered' as a value proposition.",
    fix: "Say what the user gets, not what's under the hood.",
  },
  {
    id: "unsourced-multiplier",
    category: "copy",
    severity: "low",
    scope: "copy",
    re: /\b\d+(?:\.\d+)?x (?:faster|better|more productive|more efficient)\b/i,
    message: "Multiplier claim; check that it has a source.",
    fix: "Add the source and date, or replace it with a concrete example.",
  },
];

/** File-level rules see the whole file and the extension. */
const FILE_RULES = [
  {
    id: "default-font-next",
    category: "type",
    severity: "med",
    message: "Overused default typeface imported from next/font/google.",
    fix: "Choose a pairing for the content's voice (see craft-playbook.md).",
    test(text) {
      const hits = [];
      const re = /import\s*\{([^}]*)\}\s*from\s*["']next\/font\/google["']/g;
      let m;
      while ((m = re.exec(text))) {
        const names = m[1].split(",").map((s) => s.trim().split(/\s+as\s+/)[0]);
        const bad = names.filter((n) =>
          [...OVERUSED_SANS, ...CLICHE_SERIF]
            .map((f) => f.replace(/ /g, "_"))
            .includes(n),
        );
        if (bad.length) hits.push({ index: m.index, detail: bad.join(", ") });
      }
      return hits;
    },
  },
  {
    id: "fade-up-everywhere",
    category: "motion",
    severity: "med",
    message: "whileInView entrance animation repeated 3+ times in one file.",
    fix: "Animate state changes, not section entrances.",
    test(text) {
      const all = [...text.matchAll(/\bwhileInView\b/g)];
      return all.length >= 3
        ? [{ index: all[0].index, detail: `${all.length} uses` }]
        : [];
    },
  },
  {
    id: "three-up-feature-grid",
    category: "layout",
    severity: "low",
    message: "Three-column grid plus 3+ stock icons: the feature-card row.",
    fix: "Replace icon cards with proof: real UI, a number, or a worked example.",
    test(text) {
      const grid = /\b(?:sm:|md:|lg:)?grid-cols-3\b/.exec(text);
      if (!grid) return [];
      const names = [];
      const imp =
        /import\s*\{([^}]*)\}\s*from\s*["'](?:lucide-react|@heroicons\/react[^"']*|react-icons[^"']*)["']/g;
      let m;
      while ((m = imp.exec(text)))
        for (const part of m[1].split(",")) {
          const local = part
            .trim()
            .split(/\s+as\s+/)
            .pop();
          if (local) names.push(local);
        }
      const icons = names.reduce(
        (n, name) =>
          n + (text.match(new RegExp(`<${name}\\b`, "g")) ?? []).length,
        0,
      );
      return icons >= 3
        ? [{ index: grid.index, detail: `${icons} icons` }]
        : [];
    },
  },
  {
    id: "generic-cta",
    category: "copy",
    severity: "low",
    message: "'Get started' / 'Learn more' used as the CTA 3+ times.",
    fix: "Label each CTA with what happens next.",
    test(text) {
      const all = [...text.matchAll(/\b(?:get started|learn more)\b/gi)];
      return all.length >= 3
        ? [{ index: all[0].index, detail: `${all.length} uses` }]
        : [];
    },
  },
];

function parseArgs(argv) {
  const opts = { json: false, strict: false, threshold: 10, paths: [] };
  for (const a of argv) {
    if (a === "--json") opts.json = true;
    else if (a === "--strict") opts.strict = true;
    else if (a.startsWith("--threshold=")) opts.threshold = Number(a.slice(12));
    else if (a === "-h" || a === "--help") opts.help = true;
    else opts.paths.push(a);
  }
  return opts;
}

function walk(target, out, explicit) {
  let stat;
  try {
    stat = fs.statSync(target);
  } catch {
    return;
  }
  if (stat.isDirectory()) {
    if (!explicit && SKIP_DIRS.has(path.basename(target))) return;
    for (const entry of fs.readdirSync(target)) {
      if (SKIP_DIRS.has(entry)) continue;
      walk(path.join(target, entry), out, false);
    }
    return;
  }
  const ext = path.extname(target).toLowerCase();
  const scannable =
    CODE_EXT.has(ext) || STYLE_EXT.has(ext) || TEXT_EXT.has(ext);
  if (!scannable) return;
  if (!explicit && /\.(?:test|spec|stories)\.[a-z]+$/i.test(target)) return;
  if (stat.size > 1_000_000) return;
  out.push(target);
}

function isCommentLine(line, ext) {
  const t = line.trim();
  if (STYLE_EXT.has(ext)) return t.startsWith("/*") || t.startsWith("*");
  if (CODE_EXT.has(ext))
    return (
      t.startsWith("//") ||
      t.startsWith("/*") ||
      t.startsWith("*") ||
      t.startsWith("{/*")
    );
  return t.startsWith("<!--");
}

/** User-facing text in a code line: string literals and JSX text. */
function copySegments(line, ext) {
  if (!CODE_EXT.has(ext)) return line;
  if (/^\s*import\b/.test(line)) return "";
  const parts = [];
  const re = /(["'`])((?:\\.|(?!\1).)*)\1|>([^<>{}]+)</g;
  let m;
  while ((m = re.exec(line))) parts.push(m[2] ?? m[3] ?? "");
  // JSX text that spans a whole line between tags.
  if (
    !parts.length &&
    /^[\s\w,.'’!?:;()&%-]+$/.test(line) &&
    /[a-z]{3}/i.test(line)
  )
    parts.push(line);
  return parts.join(" │ ");
}

function waiverFor(lines, i) {
  for (const j of [i, i - 1]) {
    if (j < 0) continue;
    const m = /slop-ok:?\s*([^*\n]*?)\s*(?:\*\/|-->|\}|$)/.exec(lines[j]);
    if (m) return m[1].trim() || "(no reason given)";
  }
  return null;
}

function lineOf(text, index) {
  return text.slice(0, index).split("\n").length;
}

function scanFile(file) {
  const ext = path.extname(file).toLowerCase();
  const text = fs.readFileSync(file, "utf8");
  const lines = text.split("\n");
  const findings = [];
  const push = (rule, lineNo, snippet, detail) => {
    const waiver = waiverFor(lines, lineNo - 1);
    findings.push({
      file,
      line: lineNo,
      rule: rule.id,
      category: rule.category,
      severity: rule.severity,
      message: detail ? `${rule.message} (${detail})` : rule.message,
      fix: rule.fix,
      snippet: snippet.trim().slice(0, 140),
      waived: waiver,
    });
  };

  lines.forEach((line, i) => {
    if (isCommentLine(line, ext)) return;
    const copy = copySegments(line, ext);
    for (const rule of LINE_RULES) {
      if (STYLE_EXT.has(ext) && rule.scope === "copy") continue;
      const subject = rule.scope === "copy" ? copy : line;
      if (subject && rule.re.test(subject)) push(rule, i + 1, line);
    }
  });

  for (const rule of FILE_RULES) {
    for (const hit of rule.test(text, ext)) {
      const ln = lineOf(text, hit.index);
      push(rule, ln, lines[ln - 1] ?? "", hit.detail);
    }
  }
  return findings;
}

function band(index) {
  if (index === 0) return "clean";
  if (index < 10) return "trace";
  if (index < 25) return "noticeable";
  return "template";
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(
      "Usage: node slop-scan.mjs [paths...] [--json] [--strict] [--threshold=10]",
    );
    return;
  }
  const roots = opts.paths.length
    ? opts.paths
    : DEFAULT_ROOTS.filter((r) => fs.existsSync(r));
  const files = [];
  for (const r of roots) walk(r, files, true);

  const findings = files.flatMap(scanFile);
  const active = findings.filter((f) => !f.waived);
  const waived = findings.filter((f) => f.waived);
  const index = active.reduce((s, f) => s + WEIGHT[f.severity], 0);
  const result = {
    scannedFiles: files.length,
    slopIndex: index,
    band: band(index),
    findings: active,
    waivers: waived,
  };

  if (opts.json) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(
      `slop-scan: ${files.length} files, slop index ${index} (${result.band})`,
    );
    if (!files.length)
      console.log("  No scannable files found. Pass paths explicitly.");
    const byCat = Object.groupBy
      ? Object.groupBy(active, (f) => f.category)
      : active.reduce((acc, f) => ((acc[f.category] ??= []).push(f), acc), {});
    for (const [cat, list] of Object.entries(byCat)) {
      console.log(`\n${cat.toUpperCase()}`);
      for (const f of list) {
        console.log(`  [${f.severity}] ${f.file}:${f.line}  ${f.message}`);
        console.log(`         ${f.snippet}`);
        console.log(`         fix: ${f.fix}`);
      }
    }
    if (waived.length) {
      console.log("\nWAIVED (check each defense)");
      for (const f of waived)
        console.log(`  ${f.file}:${f.line}  ${f.rule}: ${f.waived}`);
    }
  }

  if (opts.strict && index >= opts.threshold) process.exitCode = 1;
}

main();
