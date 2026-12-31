import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  analyzeSequence,
  gcContent,
  findOrfs,
  keepLongestOrfs,
  parseFasta,
  reverseComplement,
  MAX_DNA_BASES,
} from '../src/utils/dna.js';
import { PHIX174_FASTA } from '../src/utils/sampleFasta.js';

const refFixture = JSON.parse(
  fs.readFileSync(new URL('./fixtures/fasta_toolkit_ref.json', import.meta.url), 'utf8')
);

test('empty input returns an empty, valid result', () => {
  const result = analyzeSequence('');
  assert.equal(result.sequence, '');
  assert.deepEqual(result.invalid, []);
  assert.equal(result.error, '');
  assert.equal(result.length, 0);
  assert.equal(result.nCount, 0);
  assert.equal(result.gc, '0.00');
  assert.equal(result.reverseComplement, '');
  assert.deepEqual(result.orfs, []);
});

test('normalizes lowercase bases and removes whitespace', () => {
  const result = analyzeSequence(' atg\n c ');
  assert.equal(result.sequence, 'ATGC');
  assert.equal(result.length, 4);
  assert.equal(result.gc, '50.00');
  assert.equal(result.reverseComplement, 'GCAT');
});

test('supports FASTA headers and IUPAC ambiguity codes matching fasta-toolkit', () => {
  const { input, gcIgnore, gcExpected, nCount, revcomp } = refFixture.iupacCase;
  const result = analyzeSequence(input);
  assert.equal(result.error, '');
  assert.deepEqual(result.invalid, []);
  assert.equal(result.name, 'iupac_test');
  assert.equal(result.description, 'synthetic ambiguity example');
  assert.equal(result.nCount, nCount);
  assert.equal(result.gcIgnore, gcIgnore);
  assert.equal(result.gcExpected, gcExpected);
  assert.equal(result.reverseComplement, revcomp);
});

test('expected GC policy weights IUPAC symbols while ignore mode uses ACGT only', () => {
  // 'S' = G or C (expected GC = 1.0); 'A','T','A','T' => ignore = 0%, expected = 20%
  assert.equal((gcContent('ATATS', 'ignore') * 100).toFixed(2), '0.00');
  assert.equal((gcContent('ATATS', 'expected') * 100).toFixed(2), '20.00');
  assert.equal(gcContent('---NN', 'ignore'), 0);
  assert.equal(gcContent('---NN', 'expected'), 0.5);
});

test('reports invalid non-IUPAC characters and withholds derived values', () => {
  const result = analyzeSequence('ATGN-?Z1');
  assert.deepEqual(result.invalid, ['1', '?', 'Z']);
  assert.equal(result.gc, '—');
  assert.equal(result.reverseComplement, '');
});

test('rejects malformed FASTA headers and sequence-before-header', () => {
  assert.match(parseFasta('>\nATGC').error, /header line is empty/i);
  assert.match(parseFasta('ATGC\n>s1\nATGC').error, /before the first/i);
  assert.match(parseFasta('>empty\n').error, /no bases/i);
});

test('JS output matches Python fasta-toolkit EXACTLY on sample_data/phix174.fasta', () => {
  const ref = refFixture.phix174;
  const result = analyzeSequence(PHIX174_FASTA, {
    minOrf: 100,
    bothStrands: true,
    geneticCode: 1,
    allOrfs: false,
    sortBy: 'position',
  });

  assert.equal(result.error, '');
  assert.deepEqual(result.invalid, []);
  assert.equal(result.name, ref.name);
  assert.equal(result.description, ref.description);
  assert.equal(result.length, ref.length);
  assert.equal(result.nCount, ref.nCount);
  assert.equal(result.gcIgnore, ref.gcIgnore);
  assert.equal(result.gcExpected, ref.gcExpected);
  assert.equal(result.reverseComplement, ref.revcomp);
  assert.equal(result.allOrfsCount, ref.allOrfsCount);
  assert.deepEqual(result.orfs, ref.orfsDefault);

  const code11 = keepLongestOrfs(findOrfs(result.sequence, { minLength: 100, bothStrands: true, geneticCode: 11 }));
  assert.equal(code11.length, ref.orfsCode11Count);

  const fwdOnly = keepLongestOrfs(findOrfs(result.sequence, { minLength: 100, bothStrands: false, geneticCode: 1 }));
  assert.equal(fwdOnly.length, ref.orfsForwardOnlyCount);
});

test('keepLongestOrfs handles nested ORFs on the minus strand using strand-aware stop boundary', () => {
  // Reverse complement of a sequence encoding two nested ORFs ending at the same stop on '-' strand
  const rcSeq = 'ATG' + 'AAA' + 'ATG' + 'CCC' + 'TAA';
  const fwdSeq = reverseComplement(rcSeq);
  const all = findOrfs(fwdSeq, { minLength: 0, bothStrands: true, geneticCode: 1 }).filter((o) => o.strand === '-');
  assert.equal(all.length, 2);
  const longest = keepLongestOrfs(all);
  assert.equal(longest.length, 1);
  assert.equal(longest[0].lengthNt, 12);
});

test('supports the configured maximum sequence size without failing', () => {
  const sequence = 'ATGC'.repeat(MAX_DNA_BASES / 4);
  const result = analyzeSequence(sequence);
  assert.equal(result.length, MAX_DNA_BASES);
  assert.equal(result.invalid.length, 0);
  assert.equal(result.reverseComplement.length, MAX_DNA_BASES);
});
