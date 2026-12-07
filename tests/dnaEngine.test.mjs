import test from 'node:test';
import assert from 'node:assert/strict';

import { CHROMOSOMES_T2T } from '../src/data/chromosomesT2T.js';
import { SANDBOX_TEMPLATES } from '../src/data/curatedLoci.js';
import {
  sanitizeSequence,
  transcribeToRna,
  translateRnaToProtein,
  simulateLocusExpression,
  analyzeRawSequence,
} from '../src/utils/dnaEngine.js';
import { classifyVariantEvidence, classifyGeneEpistemic } from '../src/utils/epistemicClassifier.js';

test('chromosomesT2T covers all 24 human chromosomes with valid 4-tier sums', () => {
  assert.equal(CHROMOSOMES_T2T.length, 24);
  const ids = CHROMOSOMES_T2T.map((c) => c.id);
  assert.ok(ids.includes('1') && ids.includes('22') && ids.includes('X') && ids.includes('Y'));

  for (const chr of CHROMOSOMES_T2T) {
    assert.ok(chr.lengthBp > 40_000_000, `${chr.id} length should exceed 40 Mb`);
    const sum =
      chr.tiers.verified + chr.tiers.correlated + chr.tiers.debated + chr.tiers.unknown;
    assert.ok(Math.abs(sum - 100) < 0.05, `${chr.id} tiers sum to ${sum}`);
  }
});

test('sanitizeSequence strips FASTA header, digits, and normalizes U to T', () => {
  const res = sanitizeSequence('>HBB_Test\n1 AUG GUG\nCAT CTG');
  assert.equal(res.hadFastaHeader, true);
  assert.equal(res.isValid, true);
  assert.equal(res.sequence, 'ATGGTGCATCTG');
  const rna = transcribeToRna(res.sequence);
  assert.equal(rna, 'AUGGUGCAUCUG');
  const protein = translateRnaToProtein(rna, true);
  assert.equal(protein.peptide.map((p) => p.aa3).join('-'), 'Met-Val-His-Leu');
});

test('HBB wild type splices GT...AG cleanly into 17 amino acids', () => {
  const res = simulateLocusExpression({
    template: SANDBOX_TEMPLATES.hbb,
    mutations: [],
    switches: {},
  });
  assert.equal(res.spliceIntact, true);
  assert.equal(res.transcriptionRate, 100);
  assert.equal(res.wtPeptide.length, 17);
  assert.equal(res.wtPeptide[0].aa3, 'Met');
  assert.equal(res.wtPeptide[6].aa3, 'Glu');
  assert.equal(res.aaChangedCount, 0);
});

test('HBB Sickle-Cell Glu->Val swap is classified as Tier 1 Verified Mechanism', () => {
  const res = simulateLocusExpression({
    template: SANDBOX_TEMPLATES.hbb,
    mutations: [{ region: 'exon1', index: 19, type: 'sub', base: 'T' }],
    switches: {},
  });
  assert.equal(res.tier, 'verified');
  assert.equal(res.effectType, 'missense_verified_pathogenic');
  assert.equal(res.mutPeptide[6].aa3, 'Val');
  assert.equal(res.aaChangedCount, 1);
});

test('HBB synonymous swap keeps amino acid sequence 100% identical', () => {
  const res = simulateLocusExpression({
    template: SANDBOX_TEMPLATES.hbb,
    mutations: [{ region: 'exon1', index: 20, type: 'sub', base: 'A' }],
    switches: {},
  });
  assert.equal(res.effectType, 'synonymous');
  assert.equal(res.aaChangedCount, 0);
  assert.equal(res.mutPeptide[6].aa3, 'Glu');
});

test('HBB 1-bp deletion triggers frameshift and immediate premature TGA stop codon', () => {
  const res = simulateLocusExpression({
    template: SANDBOX_TEMPLATES.hbb,
    mutations: [{ region: 'exon1', index: 4, type: 'del' }],
    switches: {},
  });
  assert.equal(res.effectType, 'frameshift');
  assert.equal(res.hasPrematureStop, true);
  assert.ok(res.mutPeptide.length < res.wtPeptide.length);
  assert.equal(res.mutPeptide.at(-1).aa3, 'Stop');
});

test('Intron 1 splice donor GT->AT mutation triggers intron retention & premature stop', () => {
  const res = simulateLocusExpression({
    template: SANDBOX_TEMPLATES.hbb,
    mutations: [{ region: 'intron1', index: 0, type: 'sub', base: 'A' }],
    switches: {},
  });
  assert.equal(res.spliceIntact, false);
  assert.equal(res.effectType, 'splice_disruption');
  assert.equal(res.hasPrematureStop, true);
});

test('MCM6/LCT non-coding -13910 C>T enhancer boosts transcription without altering protein', () => {
  const basal = simulateLocusExpression({
    template: SANDBOX_TEMPLATES['mcm6-lct'],
    mutations: [],
    switches: {},
  });
  assert.equal(basal.transcriptionRate, 12);

  const lactasePersistent = simulateLocusExpression({
    template: SANDBOX_TEMPLATES['mcm6-lct'],
    mutations: [{ region: 'enhancer', index: 11, type: 'sub', base: 'T' }],
    switches: { enhancerActive: true },
  });
  assert.equal(lactasePersistent.transcriptionRate, 95);
  assert.equal(lactasePersistent.aaChangedCount, 0);
  assert.equal(lactasePersistent.effectType, 'regulatory_shift');
  assert.equal(lactasePersistent.tier, 'verified');
});

test('BRCA1 novel missense teaches VUS epistemic humility (Tier 4 Unknown)', () => {
  const res = simulateLocusExpression({
    template: SANDBOX_TEMPLATES.brca1,
    mutations: [{ region: 'exon1', index: 13, type: 'sub', base: 'G' }],
    switches: {},
  });
  assert.equal(res.tier, 'unknown');
  assert.equal(res.effectType, 'missense_vus');
  assert.ok(res.unconfirmedQuestions.length > 0);
});

test('Promoter methylation silences transcription without touching DNA sequence', () => {
  const res = simulateLocusExpression({
    template: SANDBOX_TEMPLATES.hbb,
    mutations: [],
    switches: { promoterMethylated: true },
  });
  assert.equal(res.effectType, 'epigenetic_silencing');
  assert.ok(res.transcriptionRate <= 5);
});

test('analyzeRawSequence detects CpG islands, telomere repeats, and 23andMe lines', () => {
  const cpgSeq = 'GCGCGC'.repeat(40); // 240 bp
  const cpgReport = analyzeRawSequence(cpgSeq);
  assert.equal(cpgReport.inputKind, 'dna');
  assert.equal(cpgReport.length, 240);
  assert.ok(cpgReport.cpgObservedExpected >= 0.6);
  assert.match(cpgReport.cpgStatus, /Meets Gardiner-Frommer/);

  const teloReport = analyzeRawSequence('TTAGGGTTAGGGTTAGGG');
  assert.ok(teloReport.motifs.some((m) => m.label.includes('Telomeric')));

  const snpReport = analyzeRawSequence('# rsid chromosome position genotype\nrs4988235 2 136608646 CT');
  assert.equal(snpReport.inputKind, 'consumer_snp');
  assert.equal(snpReport.snps[0].rsid, 'rs4988235');
  assert.equal(snpReport.snps[0].genotype, 'CT');
});

test('epistemicClassifier properly aggregates ClinVar rcv arrays and separates all 4 tiers', () => {
  // Tier 1: rs334 with array rcv where first item is 'not provided' and second is 'pathogenic'
  const rs334 = classifyVariantEvidence({
    ensemblVar: { name: 'rs334', most_severe_consequence: 'missense_variant', clinical_significance: ['not provided', 'pathogenic'] },
    myvariantData: {
      hits: [
        {
          _id: 'chr11:g.5248232T>A',
          clinvar: {
            rcv: [
              { clinical_significance: 'not provided', review_status: 'no assertion provided' },
              { clinical_significance: 'Pathogenic', review_status: 'reviewed by expert panel' },
            ],
          },
        },
      ],
    },
  });
  assert.equal(rs334.tier, 'verified');
  assert.equal(rs334.reviewStars, 3);

  // Tier 2: GWAS only
  const gwasOnly = classifyVariantEvidence({
    ensemblVar: {
      name: 'rs1333049',
      phenotypes: [{ trait: 'Coronary artery disease', pvalue: '1e-50', source: 'NHGRI-EBI GWAS catalog' }],
    },
    myvariantData: { hits: [] },
  });
  assert.equal(gwasOnly.tier, 'correlated');

  // Tier 3: Conflicting
  const conflicting = classifyVariantEvidence({
    ensemblVar: { name: 'rs587781737' },
    myvariantData: {
      hits: [
        {
          _id: 'chr17:g.41246532T>C',
          clinvar: {
            rcv: {
              clinical_significance: 'Conflicting interpretations of pathogenicity',
              review_status: 'criteria provided, conflicting interpretations',
            },
          },
        },
      ],
    },
  });
  assert.equal(conflicting.tier, 'debated');

  // Tier 4: VUS
  const vus = classifyVariantEvidence({
    ensemblVar: { name: 'rs587781623' },
    myvariantData: {
      hits: [
        {
          _id: 'chr17:g.41223141G>T',
          clinvar: {
            rcv: {
              clinical_significance: 'Uncertain significance',
              review_status: 'criteria provided, multiple submitters, no conflicts',
            },
          },
        },
      ],
    },
  });
  assert.equal(vus.tier, 'unknown');

  // Unknome gene classification
  const unknome = classifyGeneEpistemic({
    mygeneHit: { symbol: 'C11orf96', summary: '' },
    ensemblGene: { display_name: 'C11orf96' },
    clinvarCounts: { pathogenic: 0, benign: 2, conflicting: 0, vus: 4 },
  });
  assert.equal(unknome.tier, 'unknown');
});
