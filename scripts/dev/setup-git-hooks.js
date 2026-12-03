#!/usr/bin/env node
"use strict";

const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, '..', '..');
const hooksPath = path.join(root, ".githooks");
fs.chmodSync(path.join(hooksPath, "pre-commit"), 0o755);
execFileSync("git", ["config", "core.hooksPath", hooksPath], { cwd: root, stdio: "inherit" });
console.log(`Git hooks enabled from ${hooksPath}`);
