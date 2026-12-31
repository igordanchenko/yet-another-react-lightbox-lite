import assert from "node:assert/strict";
import { existsSync } from "node:fs";

import { createElement } from "react";
import { renderToString } from "react-dom/server";
import * as main from "yet-another-react-lightbox-lite";

assert.deepEqual(Object.keys(main).sort(), ["IconButton", "default", "useController", "useZoom"]);

const styles = "yet-another-react-lightbox-lite/styles.css";
assert.ok(existsSync(new URL(import.meta.resolve(styles))), `${styles} does not exist`);

// the lightbox renders through a portal after mount, so the server output is empty
const props = { slides: [{ src: "image.jpg" }], setIndex: () => {} };
assert.equal(renderToString(createElement(main.default, { ...props, index: 0 })), "");
assert.equal(renderToString(createElement(main.default, { ...props, index: undefined })), "");
