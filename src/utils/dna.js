export const MAX_DNA_BASES = 100000;

export const VALID_LETTERS = new Set('ACGTUNRYSWKMBDHV-');

// Exact IUPAC complement map matching fasta_toolkit/stats.py
export const COMPLEMENT = Object.freeze({
  A: 'T', C: 'G', G: 'C', T: 'A', U: 'A',
  R: 'Y', Y: 'R', S: 'S', W: 'W', K: 'M', M: 'K',
  B: 'V', V: 'B', D: 'H', H: 'D', N: 'N',
  '-': '-',
});

// Exact expected GC fraction map matching fasta_toolkit/stats.py
const EXPECTED_GC = Object.freeze({
  A: 0.0, C: 1.0, G: 1.0, T: 0.0,
  R: 0.5, Y: 0.5, S: 1.0, W: 0.0,
  K: 0.5, M: 0.5, B: 2 / 3, D: 1 / 3,
  H: 1 / 3, V: 2 / 3, N: 0.5,
});

// NCBI standard genetic code (table 1), matching fasta_toolkit/orfs.py
const BASES = 'TCAG';
const AMINO_ACIDS =
  'FFLLSSSSYY**CC*W' +
  'LLLLPPPPHHQQRRRR' +
  'IIIMTTTTNNKKSSRR' +
  'VVVVAAAADDEEGGGG';

const buildCodonTable = () => {
  const table = {};
  let index = 0;
  for (const first of BASES) {
    for (const second of BASES) {
      for (const third of BASES) {
        table[first + second + third] = AMINO_ACIDS[index];
        index += 1;
      }
    }
  }
  return Object.freeze(table);
};

export const CODON_TABLE = buildCodonTable();
export const STOP_CODONS = new Set(
  Object.entries(CODON_TABLE).filter(([, aa]) => aa === '*').map(([codon]) => codon)
);
export const START_CODONS = Object.freeze({
  1: new Set(['ATG']),
  11: new Set(['TTG', 'CTG', 'ATT', 'ATC', 'ATA', 'ATG', 'GTG']),
});

export const gcContent = (sequence, ambiguous = 'ignore') => {
  if (ambiguous !== 'ignore' && ambiguous !== 'expected') {
    throw new Error("ambiguous must be 'ignore' or 'expected'");
  }
  const upper = String(sequence || '').toUpperCase();
  let total = 0;
  let sum = 0;
  for (let i = 0; i < upper.length; i += 1) {
    const ch = upper[i];
    if (!(ch in EXPECTED_GC)) continue;
    if (ambiguous === 'ignore' && ch !== 'A' && ch !== 'C' && ch !== 'G' && ch !== 'T') continue;
    sum += EXPECTED_GC[ch];
    total += 1;
  }
  return total === 0 ? 0.0 : sum / total;
};

export const countN = (sequence) => {
  let count = 0;
  const upper = String(sequence || '').toUpperCase();
  for (let i = 0; i < upper.length; i += 1) {
    if (upper[i] === 'N') count += 1;
  }
  return count;
};

export const reverseComplement = (sequence) => {
  const upper = String(sequence || '').toUpperCase();
  const out = new Array(upper.length);
  for (let i = 0; i < upper.length; i += 1) {
    const ch = upper[upper.length - 1 - i];
    out[i] = COMPLEMENT[ch] ?? ch;
  }
  return out.join('');
};

export const translate = (sequence, frame = 0) => {
  const upper = String(sequence || '').toUpperCase();
  const aa = [];
  for (let pos = frame; pos + 3 <= upper.length; pos += 3) {
    const codon = upper.slice(pos, pos + 3);
    aa.push(Object.prototype.hasOwnProperty.call(CODON_TABLE, codon) ? CODON_TABLE[codon] : 'X');
  }
  return aa.join('');
};

const findStopCodon = (sequence, start) => {
  for (let pos = start; pos + 3 <= sequence.length; pos += 3) {
    if (STOP_CODONS.has(sequence.slice(pos, pos + 3))) return pos;
  }
  return -1;
};

const toForwardCoordinates = (start, stop, strand, forwardLength) => {
  if (strand === '+') return { start: start + 1, end: stop + 3 };
  return { start: forwardLength - stop - 2, end: forwardLength - start };
};

const findOrfsOnStrand = (strandSequence, strand, forwardLength, minLength, startCodons) => {
  const orfs = [];
  for (let frame = 0; frame < 3; frame += 1) {
    let pos = frame;
    while (pos + 3 <= strandSequence.length) {
      if (!startCodons.has(strandSequence.slice(pos, pos + 3))) {
        pos += 3;
        continue;
      }
      const stop = findStopCodon(strandSequence, pos);
      if (stop === -1) break;
      const lengthNt = stop - pos;
      if (lengthNt >= minLength) {
        const { start, end } = toForwardCoordinates(pos, stop, strand, forwardLength);
        orfs.push({
          strand,
          frame: frame + 1,
          start,
          end,
          lengthNt,
          lengthAa: Math.floor(lengthNt / 3),
          protein: 'M' + translate(strandSequence.slice(pos, stop)).slice(1),
        });
      }
      pos += 3;
    }
  }
  return orfs;
};

export const findOrfs = (sequence, { minLength = 100, bothStrands = true, geneticCode = 1 } = {}) => {
  if (!Object.prototype.hasOwnProperty.call(START_CODONS, geneticCode)) {
    throw new Error('unsupported genetic code; choose 1 (standard) or 11 (bacterial)');
  }
  if (minLength < 0) throw new Error('minLength cannot be negative');
  const upper = String(sequence || '').toUpperCase();
  const starts = START_CODONS[geneticCode];
  const strands = [['+', upper]];
  if (bothStrands) strands.push(['-', reverseComplement(upper)]);

  const orfs = [];
  for (const [strand, strandSeq] of strands) {
    orfs.push(...findOrfsOnStrand(strandSeq, strand, upper.length, minLength, starts));
  }
  return orfs;
};

export const keepLongestOrfs = (orfs) => {
  const longest = new Map();
  for (const orf of orfs) {
    const stopBoundary = orf.strand === '+' ? orf.end : orf.start;
    const key = `${orf.strand}:${stopBoundary}`;
    const prev = longest.get(key);
    if (!prev || orf.lengthNt > prev.lengthNt) {
      longest.set(key, orf);
    }
  }
  return Array.from(longest.values());
};

/**
 * Parse FASTA text (supports '>' header lines, multi-record input, and plain DNA without a header).
 */
export const parseFasta = (raw = '') => {
  const text = String(raw || '');
  const lines = text.split(/\r?\n/);
  const hasHeader = lines.some((l) => l.trim().startsWith('>'));

  if (!hasHeader) {
    const sequence = text.toUpperCase().replace(/\s+/g, '');
    if (!sequence) return { records: [], invalid: [], error: '' };
    const invalid = [...new Set(Array.from(sequence).filter((ch) => !VALID_LETTERS.has(ch)))].sort();
    return {
      records: [{ name: 'sequence', description: '', sequence }],
      invalid,
      error: '',
    };
  }

  const records = [];
  let name = null;
  let description = '';
  let chunks = [];

  const finalize = (lineNumber) => {
    const sequence = chunks.join('').replace(/\s+/g, '').toUpperCase();
    if (!sequence) {
      return { error: `line ${lineNumber}: sequence '${name}' has no bases`, invalid: [] };
    }
    const invalid = [...new Set(Array.from(sequence).filter((ch) => !VALID_LETTERS.has(ch)))].sort();
    if (invalid.length > 0) {
      return { error: `line ${lineNumber}: sequence '${name}' contains non-DNA characters: ${invalid.join(' ')}`, invalid };
    }
    records.push({ name, description, sequence });
    return null;
  };

  for (let idx = 0; idx < lines.length; idx += 1) {
    const lineNumber = idx + 1;
    const line = lines[idx].trim();
    if (!line) continue;

    if (line.startsWith('>')) {
      if (name !== null) {
        const err = finalize(lineNumber);
        if (err) return { records: [], invalid: err.invalid, error: err.error };
      }
      const header = line.slice(1).trim();
      if (!header) {
        return { records: [], invalid: [], error: `line ${lineNumber}: header line is empty` };
      }
      const match = header.match(/^(\S+)(?:\s+([\s\S]*))?$/);
      name = match[1];
      description = (match[2] || '').trim();
      chunks = [];
    } else {
      if (name === null) {
        return { records: [], invalid: [], error: `line ${lineNumber}: sequence found before the first '>' header` };
      }
      chunks.push(line);
    }
  }

  if (name !== null) {
    const err = finalize(lines.length);
    if (err) return { records: [], invalid: err.invalid, error: err.error };
  }

  return { records, invalid: [], error: '' };
};

/**
 * Analyze a FASTA record (or plain DNA string) matching fasta-toolkit behaviour.
 * Preserves backward-compatible summary keys while adding IUPAC, header, N-count, and ORF data.
 */
export const analyzeSequence = (raw = '', options = {}) => {
  const {
    minOrf = 100,
    bothStrands = true,
    geneticCode = 1,
    allOrfs = false,
    gcAmbiguous = 'ignore',
    sortBy = 'position',
  } = options;

  const parsed = parseFasta(raw);
  if (parsed.error) {
    return {
      records: [],
      name: '',
      description: '',
      sequence: '',
      invalid: parsed.invalid,
      error: parsed.error,
      length: 0,
      nCount: 0,
      gc: '—',
      gcIgnore: '—',
      gcExpected: '—',
      reverseComplement: '',
      orfs: [],
      allOrfsCount: 0,
    };
  }

  if (parsed.records.length === 0) {
    return {
      records: [],
      name: '',
      description: '',
      sequence: '',
      invalid: [],
      error: '',
      length: 0,
      nCount: 0,
      gc: '0.00',
      gcIgnore: '0.00',
      gcExpected: '0.00',
      reverseComplement: '',
      orfs: [],
      allOrfsCount: 0,
    };
  }

  const record = parsed.records[0];
  const { sequence, name, description } = record;
  const invalid = parsed.invalid;

  if (invalid.length > 0) {
    return {
      records: parsed.records,
      name,
      description,
      sequence,
      invalid,
      error: '',
      length: sequence.length,
      nCount: 0,
      gc: '—',
      gcIgnore: '—',
      gcExpected: '—',
      reverseComplement: '',
      orfs: [],
      allOrfsCount: 0,
    };
  }

  const gcIgnoreVal = (gcContent(sequence, 'ignore') * 100).toFixed(2);
  const gcExpectedVal = (gcContent(sequence, 'expected') * 100).toFixed(2);
  const rawOrfs = findOrfs(sequence, { minLength: minOrf, bothStrands, geneticCode });
  const selectedOrfs = allOrfs ? rawOrfs : keepLongestOrfs(rawOrfs);
  const orderedOrfs = [...selectedOrfs].sort((a, b) => (
    sortBy === 'length'
      ? (b.lengthNt - a.lengthNt) || (a.start - b.start)
      : (a.start - b.start) || (a.end - b.end)
  ));

  return {
    records: parsed.records,
    name,
    description,
    sequence,
    invalid: [],
    error: '',
    length: sequence.length,
    nCount: countN(sequence),
    gc: gcAmbiguous === 'expected' ? gcExpectedVal : gcIgnoreVal,
    gcIgnore: gcIgnoreVal,
    gcExpected: gcExpectedVal,
    reverseComplement: reverseComplement(sequence),
    orfs: orderedOrfs,
    allOrfsCount: rawOrfs.length,
  };
};
