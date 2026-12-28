import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeSequence, MAX_DNA_BASES } from '../src/utils/dna.js';

test('empty input returns an empty, valid result', () => {
  assert.deepEqual(analyzeSequence(''), {
    sequence: '',
    invalid: [],
    length: 0,
    gc: '0.00',
    reverseComplement: '',
  });
});

test('normalizes lowercase bases and removes whitespace', () => {
  const result = analyzeSequence(' atg\n c ');
  assert.equal(result.sequence, 'ATGC');
  assert.equal(result.length, 4);
  assert.equal(result.gc, '50.00');
  assert.equal(result.reverseComplement, 'GCAT');
});

test('calculates length, GC percentage, and reverse complement', () => {
  const result = analyzeSequence('ATGCCGTA');
  assert.equal(result.length, 8);
  assert.equal(result.gc, '50.00');
  assert.equal(result.reverseComplement, 'TACGGCAT');
});

test('handles all-A/T and all-G/C sequences', () => {
  assert.equal(analyzeSequence('ATAT').gc, '0.00');
  assert.equal(analyzeSequence('GGCC').gc, '100.00');
});

test('reports distinct invalid symbols and withholds derived values', () => {
  const result = analyzeSequence('ATGN-?N');
  assert.deepEqual(result.invalid, ['N', '-', '?']);
  assert.equal(result.gc, '—');
  assert.equal(result.reverseComplement, '');
});

test('does not treat ambiguous IUPAC symbols as canonical DNA bases', () => {
  assert.deepEqual(analyzeSequence('ACGTN').invalid, ['N']);
});

test('supports the configured maximum sequence size', () => {
  const sequence = 'ATGC'.repeat(MAX_DNA_BASES / 4);
  const result = analyzeSequence(sequence);
  assert.equal(result.length, MAX_DNA_BASES);
  assert.equal(result.invalid.length, 0);
  assert.equal(result.reverseComplement.length, MAX_DNA_BASES);
});

test('analyzes sequences above the UI limit without changing their content', () => {
  const sequence = 'A'.repeat(MAX_DNA_BASES + 1);
  const result = analyzeSequence(sequence);
  assert.equal(result.length, MAX_DNA_BASES + 1);
  assert.equal(result.reverseComplement.length, MAX_DNA_BASES + 1);
});
