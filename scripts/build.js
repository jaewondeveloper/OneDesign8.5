const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const dist = path.join(root, "dist");
const demo = path.join(root, "demo");

fs.mkdirSync(dist, { recursive: true });
fs.mkdirSync(demo, { recursive: true });

const tokens = fs.readFileSync(path.join(root, "src/core/tokens.css"), "utf8");
const mainCss = fs
  .readFileSync(path.join(root, "src/onedesign.css"), "utf8")
  .replace(/@import\s+["']\.?\/tokens\.css["'];\s*/i, "");
const fullCss = tokens.trim() + "\n\n" + mainCss.trim();

fs.writeFileSync(path.join(dist, "onedesign.css"), fullCss);
fs.writeFileSync(path.join(demo, "onedesign.css"), fullCss);

function stripModuleSyntax(code) {
  return code
    .replace(/^import\s+.*?;\s*$/gm, "")
    .replace(/^export\s+default\s+\w+;\s*$/gm, "")
    .replace(/^export\s+\{[^}]+\};\s*$/gm, "")
    .replace(/^export\s+(function|class)\s+/gm, "$1 ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function wrapComponent(filePath, className, tag) {
  let code = stripModuleSyntax(fs.readFileSync(filePath, "utf8"));
  code = code
    .replace(/^const TAG = "[^"]+";\s*\n/m, "")
    .replace(
      /^if \(!customElements\.get\(TAG\)\) \{\s*customElements\.define\(TAG, \w+\);\s*\}\s*$/m,
      ""
    )
    .trim();

  code = code.replace(
    new RegExp(`class ${className}`),
    `${className} = class ${className}`
  );

  return `var ${className};
{
  const TAG = "${tag}";
  ${code}
  if (!customElements.get(TAG)) {
    customElements.define(TAG, ${className});
  }
}`;
}

const ripple = stripModuleSyntax(
  fs.readFileSync(path.join(root, "src/utils/ripple.js"), "utf8")
);

const settingsScroll = stripModuleSyntax(
  fs.readFileSync(path.join(root, "src/settings-scroll.js"), "utf8")
);

const components = [
  ["loader.js", "Od85Loader", "od85-loader"],
  ["button.js", "Od85Button", "od85-button"],
  ["checkbox.js", "Od85Checkbox", "od85-checkbox"],
  ["toggle.js", "Od85Toggle", "od85-toggle"],
]
  .map(([file, className, tag]) =>
    wrapComponent(path.join(root, "src/components", file), className, tag)
  )
  .join("\n\n");

const combined = [ripple, components, settingsScroll].join("\n\n");

const bundle = `/*! OneDesign 8.5 — 서버 없이 file:// 로 사용 가능 */
(function (global) {
  "use strict";

  var CSS = ${JSON.stringify(fullCss)};

  function loadStyles() {
    if (document.getElementById("onedesign-85-styles")) return;
    var style = document.createElement("style");
    style.id = "onedesign-85-styles";
    style.textContent = CSS;
    (document.head || document.documentElement).appendChild(style);
  }

${combined}

  function initOneDesign(options) {
    options = options || {};
    var settingsScroll = options.settingsScroll === true;
    var root = options.root || document;

    if (options.loadCss !== false) loadStyles();

    if (settingsScroll) return initSettingsScroll({ root: root });

    bindRippleAll(".od85-card-item, .od85-btn-primary", root);
    return function () {};
  }

  global.OneDesign = {
    loadStyles: loadStyles,
    initOneDesign: initOneDesign,
    initSettingsScroll: initSettingsScroll,
    bindRipple: bindRipple,
    bindRippleAll: bindRippleAll,
    Od85Loader: Od85Loader,
    Od85Button: Od85Button,
    Od85Checkbox: Od85Checkbox,
    Od85Toggle: Od85Toggle,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadStyles);
  } else {
    loadStyles();
  }
})(typeof window !== "undefined" ? window : this);
`;

const jsPath = path.join(dist, "onedesign.js");
fs.writeFileSync(jsPath, bundle);
fs.writeFileSync(path.join(demo, "onedesign.js"), bundle);

console.log("Built dist/onedesign.js, dist/onedesign.css, demo copies");
