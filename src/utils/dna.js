export const MAX_DNA_BASES = 100000;

const COMPLEMENT = Object.freeze({ A: 'T', T: 'A', C: 'G', G: 'C' });

/**
 * Normalize and analyze an unambiguous DNA sequence.
 * Whitespace is ignored; only A, T, C and G are accepted.
 */
export const analyzeSequence = (raw = '') => {
  const sequence = String(raw).toUpperCase().replace(/\s+/g, '');
  const invalid = [...new Set(sequence.match(/[^ATCG]/g) || [])];

  if (!sequence) {
    return { sequence, invalid, length: 0, gc: '0.00', reverseComplement: '' };
  }

  if (invalid.length) {
    return { sequence, invalid, length: sequence.length, gc: '—', reverseComplement: '' };
  }

  let gcCount = 0;
  for (let index = 0; index < sequence.length; index += 1) {
    if (sequence[index] === 'G' || sequence[index] === 'C') gcCount += 1;
  }

  const reverseComplement = Array.from(sequence, (base) => COMPLEMENT[base]).reverse().join('');

  return {
    sequence,
    invalid,
    length: sequence.length,
    gc: ((gcCount / sequence.length) * 100).toFixed(2),
    reverseComplement,
  };
};
