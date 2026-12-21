// @vitest-environment node
import { realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, it } from 'vitest';

it('keeps the Swift manifest rewritten by cap sync separate from the published manifest', () => {
  const installed = resolve(import.meta.dirname, '../node_modules/@foodello/intercom/Package.swift');
  const source = resolve(import.meta.dirname, '../../Package.swift');
  expect(realpathSync(installed)).not.toBe(realpathSync(source));
});
