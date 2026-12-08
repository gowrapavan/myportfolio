import test from 'node:test';
import assert from 'node:assert/strict';
import { redact, validate } from '../scripts/generate-log.mjs';

test('redacts common secret shapes', () => {
  const s = 'const k = "gsk_abcdefghijklmnopqrstuvwx"; GROQ_API_KEY=supersecretvalue1 Authorization: Bearer abcdefghijklmnopqrstuv0123 ghp_' + 'a'.repeat(36);
  const out = redact(s);
  assert.ok(!/gsk_abc|supersecretvalue1|abcdefghijklmnopqrstuv0123|ghp_a/.test(out), out);
  assert.match(out, /\[REDACTED\]/);
});
test('redacts bare 32-char hex keys', () => assert.equal(redact('x 281705414df7ea8aa6ff1650a2dc4c04 y'), 'x [REDACTED] y'));
test('validate accepts good output and normalises category', () => {
  const r = validate(JSON.stringify({ summary: 'Moved the chatbot behind a serverless endpoint to protect the API key.', category: 'nonsense' }));
  assert.equal(r.category, 'chore');
});
test('validate rejects malformed or too-short output', () => {
  assert.throws(() => validate('not json'));
  assert.throws(() => validate(JSON.stringify({ summary: 'short', category: 'fix' })));
  assert.throws(() => validate(JSON.stringify({ category: 'fix' })));
});
test('validate strips URLs from summaries', () => {
  const r = validate(JSON.stringify({ summary: 'Updated the deploy config, see https://evil.example/x for details later today.', category: 'chore' }));
  assert.ok(!r.summary.includes('http'));
});
