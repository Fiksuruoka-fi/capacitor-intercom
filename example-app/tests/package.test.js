// @vitest-environment node
import { readFileSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, it } from 'vitest';

it('uses the latest local web build in the example', () => {
  const installed = resolve(import.meta.dirname, '../node_modules/@foodello/intercom/dist/esm/web.js');
  const source = resolve(import.meta.dirname, '../../dist/esm/web.js');
  const matches = readFileSync(installed).equals(readFileSync(source));
  expect(matches, 'Run npm ci in example-app after rebuilding the plugin').toBe(true);
});

it('keeps the Swift manifest rewritten by cap sync separate from the published manifest', () => {
  const installed = resolve(import.meta.dirname, '../node_modules/@foodello/intercom/Package.swift');
  const source = resolve(import.meta.dirname, '../../Package.swift');
  expect(realpathSync(installed)).not.toBe(realpathSync(source));
});
