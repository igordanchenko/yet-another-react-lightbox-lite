import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

import { createElement } from "react";
import { renderToString } from "react-dom/server";
import * as main from "yet-another-react-lightbox-lite";

assert.deepEqual(Object.keys(main).sort(), ["IconButton", "default", "useController", "useZoom"]);

// read by path, because the package does not export its package.json
const manifest = new URL("node_modules/yet-another-react-lightbox-lite/package.json", import.meta.url);
const entries = Object.keys(JSON.parse(readFileSync(manifest, "utf8")).exports);

assert.deepEqual(entries.sort(), [".", "./styles.css"]);
for (const entry of entries) {
  const url = new URL(import.meta.resolve(`yet-another-react-lightbox-lite${entry.slice(1)}`));
  assert.ok(existsSync(url), `${entry} does not exist`);
}

// the lightbox renders through a portal after mount, so the server output is empty
const props = { slides: [{ src: "image.jpg" }], setIndex: () => {} };
assert.equal(renderToString(createElement(main.default, { ...props, index: 0 })), "");
assert.equal(renderToString(createElement(main.default, { ...props, index: undefined })), "");
