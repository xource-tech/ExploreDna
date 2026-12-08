export const CODON_TABLE = {
  UUU: { aa3: 'Phe', aa1: 'F', name: 'Phenylalanine', bioClass: 'nonpolar' },
  UUC: { aa3: 'Phe', aa1: 'F', name: 'Phenylalanine', bioClass: 'nonpolar' },
  UUA: { aa3: 'Leu', aa1: 'L', name: 'Leucine', bioClass: 'nonpolar' },
  UUG: { aa3: 'Leu', aa1: 'L', name: 'Leucine', bioClass: 'nonpolar' },
  CUU: { aa3: 'Leu', aa1: 'L', name: 'Leucine', bioClass: 'nonpolar' },
  CUC: { aa3: 'Leu', aa1: 'L', name: 'Leucine', bioClass: 'nonpolar' },
  CUA: { aa3: 'Leu', aa1: 'L', name: 'Leucine', bioClass: 'nonpolar' },
  CUG: { aa3: 'Leu', aa1: 'L', name: 'Leucine', bioClass: 'nonpolar' },
  AUU: { aa3: 'Ile', aa1: 'I', name: 'Isoleucine', bioClass: 'nonpolar' },
  AUC: { aa3: 'Ile', aa1: 'I', name: 'Isoleucine', bioClass: 'nonpolar' },
  AUA: { aa3: 'Ile', aa1: 'I', name: 'Isoleucine', bioClass: 'nonpolar' },
  AUG: { aa3: 'Met', aa1: 'M', name: 'Methionine (Start)', bioClass: 'nonpolar' },
  GUU: { aa3: 'Val', aa1: 'V', name: 'Valine', bioClass: 'nonpolar' },
  GUC: { aa3: 'Val', aa1: 'V', name: 'Valine', bioClass: 'nonpolar' },
  GUA: { aa3: 'Val', aa1: 'V', name: 'Valine', bioClass: 'nonpolar' },
  GUG: { aa3: 'Val', aa1: 'V', name: 'Valine', bioClass: 'nonpolar' },
  UCU: { aa3: 'Ser', aa1: 'S', name: 'Serine', bioClass: 'polar' },
  UCC: { aa3: 'Ser', aa1: 'S', name: 'Serine', bioClass: 'polar' },
  UCA: { aa3: 'Ser', aa1: 'S', name: 'Serine', bioClass: 'polar' },
  UCG: { aa3: 'Ser', aa1: 'S', name: 'Serine', bioClass: 'polar' },
  CCU: { aa3: 'Pro', aa1: 'P', name: 'Proline', bioClass: 'nonpolar' },
  CCC: { aa3: 'Pro', aa1: 'P', name: 'Proline', bioClass: 'nonpolar' },
  CCA: { aa3: 'Pro', aa1: 'P', name: 'Proline', bioClass: 'nonpolar' },
  CCG: { aa3: 'Pro', aa1: 'P', name: 'Proline', bioClass: 'nonpolar' },
  ACU: { aa3: 'Thr', aa1: 'T', name: 'Threonine', bioClass: 'polar' },
  ACC: { aa3: 'Thr', aa1: 'T', name: 'Threonine', bioClass: 'polar' },
  ACA: { aa3: 'Thr', aa1: 'T', name: 'Threonine', bioClass: 'polar' },
  ACG: { aa3: 'Thr', aa1: 'T', name: 'Threonine', bioClass: 'polar' },
  GCU: { aa3: 'Ala', aa1: 'A', name: 'Alanine', bioClass: 'nonpolar' },
  GCC: { aa3: 'Ala', aa1: 'A', name: 'Alanine', bioClass: 'nonpolar' },
  GCA: { aa3: 'Ala', aa1: 'A', name: 'Alanine', bioClass: 'nonpolar' },
  GCG: { aa3: 'Ala', aa1: 'A', name: 'Alanine', bioClass: 'nonpolar' },
  UAU: { aa3: 'Tyr', aa1: 'Y', name: 'Tyrosine', bioClass: 'polar' },
  UAC: { aa3: 'Tyr', aa1: 'Y', name: 'Tyrosine', bioClass: 'polar' },
  UAA: { aa3: 'Stop', aa1: '*', name: 'Stop (Ochre)', bioClass: 'stop', isStop: true },
  UAG: { aa3: 'Stop', aa1: '*', name: 'Stop (Amber)', bioClass: 'stop', isStop: true },
  CAU: { aa3: 'His', aa1: 'H', name: 'Histidine', bioClass: 'basic' },
  CAC: { aa3: 'His', aa1: 'H', name: 'Histidine', bioClass: 'basic' },
  CAA: { aa3: 'Gln', aa1: 'Q', name: 'Glutamine', bioClass: 'polar' },
  CAG: { aa3: 'Gln', aa1: 'Q', name: 'Glutamine', bioClass: 'polar' },
  AAU: { aa3: 'Asn', aa1: 'N', name: 'Asparagine', bioClass: 'polar' },
  AAC: { aa3: 'Asn', aa1: 'N', name: 'Asparagine', bioClass: 'polar' },
  AAA: { aa3: 'Lys', aa1: 'K', name: 'Lysine', bioClass: 'basic' },
  AAG: { aa3: 'Lys', aa1: 'K', name: 'Lysine', bioClass: 'basic' },
  GAU: { aa3: 'Asp', aa1: 'D', name: 'Aspartate', bioClass: 'acidic' },
  GAC: { aa3: 'Asp', aa1: 'D', name: 'Aspartate', bioClass: 'acidic' },
  GAA: { aa3: 'Glu', aa1: 'E', name: 'Glutamate', bioClass: 'acidic' },
  GAG: { aa3: 'Glu', aa1: 'E', name: 'Glutamate', bioClass: 'acidic' },
  UGU: { aa3: 'Cys', aa1: 'C', name: 'Cysteine', bioClass: 'polar' },
  UGC: { aa3: 'Cys', aa1: 'C', name: 'Cysteine', bioClass: 'polar' },
  UGA: { aa3: 'Stop', aa1: '*', name: 'Stop (Opal)', bioClass: 'stop', isStop: true },
  UGG: { aa3: 'Trp', aa1: 'W', name: 'Tryptophan', bioClass: 'nonpolar' },
  CGU: { aa3: 'Arg', aa1: 'R', name: 'Arginine', bioClass: 'basic' },
  CGC: { aa3: 'Arg', aa1: 'R', name: 'Arginine', bioClass: 'basic' },
  CGA: { aa3: 'Arg', aa1: 'R', name: 'Arginine', bioClass: 'basic' },
  CGG: { aa3: 'Arg', aa1: 'R', name: 'Arginine', bioClass: 'basic' },
  AGU: { aa3: 'Ser', aa1: 'S', name: 'Serine', bioClass: 'polar' },
  AGC: { aa3: 'Ser', aa1: 'S', name: 'Serine', bioClass: 'polar' },
  AGA: { aa3: 'Arg', aa1: 'R', name: 'Arginine', bioClass: 'basic' },
  AGG: { aa3: 'Arg', aa1: 'R', name: 'Arginine', bioClass: 'basic' },
  GGU: { aa3: 'Gly', aa1: 'G', name: 'Glycine', bioClass: 'nonpolar' },
  GGC: { aa3: 'Gly', aa1: 'G', name: 'Glycine', bioClass: 'nonpolar' },
  GGA: { aa3: 'Gly', aa1: 'G', name: 'Glycine', bioClass: 'nonpolar' },
  GGG: { aa3: 'Gly', aa1: 'G', name: 'Glycine', bioClass: 'nonpolar' },
};

const COMPLEMENT_MAP = { A: 'T', T: 'A', C: 'G', G: 'C', N: 'N' };

export function complementBase(base) {
  return COMPLEMENT_MAP[String(base).toUpperCase()] || 'N';
}

export function reverseComplement(seq) {
  return seq
    .toUpperCase()
    .split('')
    .reverse()
    .map(complementBase)
    .join('');
}

export function sanitizeSequence(raw = '') {
  const lines = String(raw).split(/\r?\n/);
  let hadFastaHeader = false;
  const headerLines = [];
  const bodyParts = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith('>')) {
      hadFastaHeader = true;
      headerLines.push(trimmed.slice(1).trim());
    } else {
      bodyParts.push(trimmed);
    }
  }

  const rawJoined = bodyParts.join('').toUpperCase().replace(/[\s\d-]/g, '');
  const normalized = rawJoined.replace(/U/g, 'T');
  const invalidMatches = normalized.match(/[^ATCGN]/g) || [];
  const cleanSeq = normalized.replace(/[^ATCG]/g, '');

  return {
    sequence: cleanSeq,
    hadFastaHeader,
    header: headerLines[0] || null,
    invalidChars: [...new Set(invalidMatches)],
    isValid: cleanSeq.length > 0 && invalidMatches.length === 0,
    length: cleanSeq.length,
  };
}

export function transcribeToRna(dnaSeq) {
  return String(dnaSeq).toUpperCase().replace(/T/g, 'U');
}

export function translateRnaToProtein(rnaSeq, startAtFirstAug = false) {
  const clean = String(rnaSeq).toUpperCase().replace(/T/g, 'U');
  let startIdx = 0;
  if (startAtFirstAug) {
    const augPos = clean.indexOf('AUG');
    if (augPos === -1) return { codons: [], peptide: [], truncatedByStop: false };
    startIdx = augPos;
  }

  const codons = [];
  const peptide = [];
  let truncatedByStop = false;

  for (let i = startIdx; i + 2 < clean.length; i += 3) {
    const triplet = clean.slice(i, i + 3);
    const info = CODON_TABLE[triplet] || {
      aa3: 'Unk',
      aa1: 'X',
      name: 'Ambiguous codon',
      bioClass: 'unknown',
    };
    const entry = {
      codon: triplet,
      codonIndex: codons.length + 1,
      ...info,
    };
    codons.push(entry);
    if (!truncatedByStop) {
      peptide.push(entry);
      if (info.isStop) {
        truncatedByStop = true;
      }
    }
  }

  return { codons, peptide, truncatedByStop };
}

function applyRegionMutations(sequence, mutations = []) {
  const chars = sequence.split('');
  const sorted = [...mutations].sort((a, b) => b.index - a.index);
  for (const mut of sorted) {
    if (mut.index < 0 || mut.index > chars.length) continue;
    if (mut.type === 'sub' && mut.index < chars.length) {
      chars[mut.index] = String(mut.base || 'A').toUpperCase();
    } else if (mut.type === 'del' && mut.index < chars.length) {
      chars.splice(mut.index, 1);
    } else if (mut.type === 'ins') {
      chars.splice(mut.index, 0, String(mut.base || 'A').toUpperCase());
    }
  }
  return chars.join('');
}

export function simulateLocusExpression({
  template,
  mutations = [],
  switches = {},
  depthLens = 'mechanism',
}) {
  const simple = depthLens === 'intuition';
  const activeSwitches = {
    promoterMethylated: false,
    enhancerActive: true,
    ctcfLoopIntact: true,
    ...template.defaultSwitches,
    ...switches,
  };

  const mutExon1 = applyRegionMutations(
    template.exon1,
    mutations.filter((m) => m.region === 'exon1')
  );
  const mutIntron1 = applyRegionMutations(
    template.intron1,
    mutations.filter((m) => m.region === 'intron1')
  );
  const mutExon2 = applyRegionMutations(
    template.exon2,
    mutations.filter((m) => m.region === 'exon2')
  );
  const mutEnhancer = template.enhancerSeq
    ? applyRegionMutations(
        template.enhancerSeq,
        mutations.filter((m) => m.region === 'enhancer')
      )
    : null;

  // Check enhancer motif state for regulatory templates like MCM6/LCT
  let enhancerSwitchTriggeredByBase = false;
  if (template.isRegulatoryFocus && mutEnhancer && template.enhancerMotifIndex != null) {
    enhancerSwitchTriggeredByBase =
      mutEnhancer[template.enhancerMotifIndex] === template.enhancerDerivedBase;
  }

  const effectiveEnhancerActive =
    template.isRegulatoryFocus && mutations.some((m) => m.region === 'enhancer')
      ? enhancerSwitchTriggeredByBase
      : activeSwitches.enhancerActive;

  // Compute transcription rate from epigenetic/3D chromatin state
  let transcriptionRate = 100;
  let transcriptionState = simple
    ? 'Gene Open & Actively Copied'
    : 'Active Open Euchromatin';
  if (activeSwitches.promoterMethylated) {
    transcriptionRate = 4;
    transcriptionState = simple
      ? 'Locked Off by Chemical Padlocks (Zero DNA Letters Changed)'
      : 'Silenced via Promoter CpG Methylation (Heterochromatin)';
  } else if (!activeSwitches.ctcfLoopIntact) {
    transcriptionRate = 18;
    transcriptionState = simple
      ? '3D Folding Loop Broken — Weak Copying'
      : 'Weak Basal Leakage (CTCF/Cohesin 3D Loop Disrupted)';
  } else if (!effectiveEnhancerActive) {
    transcriptionRate = 12;
    transcriptionState = template.isRegulatoryFocus
      ? simple
        ? 'Infant-Only Switch Off — Adult Cells Stop Copying Milk Enzyme'
        : 'Post-Weaning Repressed (Ancestral -13910*C — No OCT-1 Docking)'
      : simple
      ? 'Dimmer Switch Off — Low Copying'
      : 'Low Basal Transcription (Enhancer Deacetylated / Off)';
  } else if (template.isRegulatoryFocus) {
    transcriptionRate = 95;
    transcriptionState = simple
      ? 'Adult Milk Switch ON — Gene Copied Actively Into Adulthood'
      : 'Sustained Adult Transcription (-13910*T Recruits OCT-1)';
  }

  // Spliceosome GT...AG check
  const spliceDonor = mutIntron1.slice(0, 2);
  const spliceAcceptor = mutIntron1.slice(-2);
  const spliceDonorIntact = spliceDonor === 'GT';
  const spliceAcceptorIntact = spliceAcceptor === 'AG';
  const spliceIntact = spliceDonorIntact && spliceAcceptorIntact;

  const wtCodingDna = template.exon1 + template.exon2;
  const wtRna = transcribeToRna(wtCodingDna);
  const wtTranslation = translateRnaToProtein(wtRna, false);

  const mutCodingDna = spliceIntact
    ? mutExon1 + mutExon2
    : mutExon1 + mutIntron1 + mutExon2;
  const mutRna = transcribeToRna(mutCodingDna);
  const mutTranslation = translateRnaToProtein(mutRna, false);

  // Compare WT vs Mutant peptides
  const wtPeptide = wtTranslation.peptide;
  const mutPeptide = mutTranslation.peptide;
  const codonDiffs = [];
  const maxLen = Math.max(wtPeptide.length, mutPeptide.length);
  let frameshiftDetected = false;

  for (let i = 0; i < maxLen; i += 1) {
    const w = wtPeptide[i] || null;
    const m = mutPeptide[i] || null;
    const changed = !w || !m || w.aa1 !== m.aa1 || w.codon !== m.codon;
    if (i > 0 && w && m && w.codon !== m.codon && w.aa1 !== m.aa1) {
      if (mutExon1.length !== template.exon1.length || mutExon2.length !== template.exon2.length || !spliceIntact) {
        frameshiftDetected = true;
      }
    }
    if (changed) {
      codonDiffs.push({
        position: i + 1,
        wt: w,
        mut: m,
        sameAminoAcid: Boolean(w && m && w.aa1 === m.aa1),
      });
    }
  }

  const aaChangedCount = codonDiffs.filter((d) => !d.sameAminoAcid).length;
  const hasPrematureStop =
    mutTranslation.truncatedByStop &&
    (!wtTranslation.truncatedByStop || mutPeptide.length < wtPeptide.length);
  const hasIntronMutation = mutations.some((m) => m.region === 'intron1');
  const hasExonMutation = mutations.some((m) => m.region === 'exon1' || m.region === 'exon2');
  const hasEnhancerMutation = mutations.some((m) => m.region === 'enhancer');

  // Determine molecular consequence & strict 4-Tier Epistemic Verdict
  let effectType = 'wild_type';
  let effectTitle = simple ? 'Normal Healthy DNA Reading' : 'Reference (Wild-Type) Expression';
  let tier = template.tier === 'unknown' ? 'unknown' : 'verified';
  let certainFacts = [];
  let unconfirmedQuestions = [];
  let whyScienceStopsHere = '';

  if (activeSwitches.promoterMethylated) {
    effectType = 'epigenetic_silencing';
    effectTitle = simple
      ? 'Gene Locked Off by Chemical Padlocks (Zero Letters Changed)'
      : 'Epigenetic Promoter Silencing (Zero DNA Sequence Change)';
    tier = 'verified';
    certainFacts = simple
      ? [
          'Every single A/T/C/G letter is 100% unchanged, yet chemical padlocks keep this gene closed.',
          `Gene copying drops sharply to ~${transcriptionRate}%.`,
        ]
      : [
          'DNA base sequence is 100% unchanged, yet dense promoter methylation blocks transcription factors and compacts chromatin.',
          `RNA output collapses to ~${transcriptionRate}%.`,
        ];
    unconfirmedQuestions = simple
      ? [
          'Which life factors (age, diet, or cell stress) flip these chemical padlocks on or off in specific organs is still active research.',
        ]
      : [
          'Environmental triggers (diet, age, cell stress) that flip specific methylation marks in individual tissues remain active research.',
        ];
    whyScienceStopsHere =
      'Chromatin silencing mechanisms (DNMT methylation + histone deacetylation) are mechanistically verified, even when upstream environmental cues remain complex.';
  } else if (!activeSwitches.ctcfLoopIntact) {
    effectType = 'regulatory_loop_loss';
    effectTitle = simple
      ? '3D Folding Loop Broken — Dimmer Switch Cannot Reach Gene'
      : '3D Chromatin Loop Disruption (CTCF Boundary Lost)';
    tier = 'verified';
    certainFacts = simple
      ? [
          'When the 3D DNA loop breaks, the distant dimmer switch floats too far away to boost the gene (~18% output).',
        ]
      : [
          'Without CTCF/cohesin anchoring, the distal enhancer fails to contact the promoter cleanly, dropping expression to basal levels (~18%).',
        ];
    unconfirmedQuestions = [
      'Exact threshold of copying loss needed to trigger symptoms varies by gene and person.',
    ];
    whyScienceStopsHere =
      '3D TAD loop mechanics are verified via Hi-C and CRISPR boundary deletions; clinical threshold effects in rare non-coding structural variants often require patient cohort data.';
  } else if (!spliceIntact) {
    effectType = 'splice_disruption';
    effectTitle = simple
      ? `Spacer Cut Flag Broken (${spliceDonorIntact ? '' : 'Start ' + spliceDonor}${!spliceDonorIntact && !spliceAcceptorIntact ? ' & ' : ''}${spliceAcceptorIntact ? '' : 'End ' + spliceAcceptor})`
      : `Canonical Splice Junction Broken (${spliceDonorIntact ? '' : '5′ Donor ' + spliceDonor}${!spliceDonorIntact && !spliceAcceptorIntact ? ' & ' : ''}${spliceAcceptorIntact ? '' : '3′ Acceptor ' + spliceAcceptor})`;
    tier = 'verified';
    certainFacts = simple
      ? [
          `Molecular scissors look for exact "GT" and "AG" spacer tags. Breaking them leaves ${mutIntron1.length} extra spacer letters stuck in the protein draft.`,
          hasPrematureStop
            ? 'Those leftover spacer letters contain an early "Stop" word, causing cells to scrap the broken recipe.'
            : 'The leftover spacer letters insert scrambled protein pieces.',
        ]
      : [
          `Spliceosome U1/U2AF recognition requires canonical GT...AG intron borders. Mutating this border causes intron retention (+${mutIntron1.length} bp).`,
          hasPrematureStop
            ? 'Retained intron introduces an in-frame Stop codon, triggering Nonsense-Mediated mRNA Decay (NMD).'
            : 'Retained intron inserts extra codons and shifts the downstream reading frame.',
        ];
    unconfirmedQuestions = simple
      ? [
          'Living cells sometimes switch to a nearby backup cut tag instead of keeping the whole spacer — doctors check real RNA samples to be certain.',
        ]
      : [
          'Real living cells sometimes activate hidden "cryptic" nearby splice sites instead of retaining the entire intron—requiring RNA-seq from patient tissue to confirm exact isoform ratios.',
        ];
    whyScienceStopsHere =
      'Loss of canonical GT–AG splicing is causally proven, though exact ratios of exon skipping vs. intron retention depend on competing splice-enhancer motifs.';
  } else if (hasIntronMutation && spliceIntact && !hasExonMutation) {
    effectType = 'deep_intronic';
    effectTitle = simple
      ? 'Change Inside Non-Coding Spacer (Effect Usually Harmless, Hard to Be 100% Sure)'
      : 'Internal Intron Variant (Splicing Preserved Here)';
    tier = 'debated';
    certainFacts = simple
      ? [
          'Both "GT" and "AG" cut tags are intact, so cells still remove the spacer cleanly and build the exact same protein.',
        ]
      : [
          'Both canonical GT donor and AG acceptor borders remain intact, so the spliceosome excises Intron 1 cleanly and the protein sequence is unchanged.',
        ];
    unconfirmedQuestions = simple
      ? [
          'Could this spot inside the spacer secretly hide a tissue dimmer switch (like adult milk digestion)? Lab RNA checks are needed to rule that out.',
        ]
      : [
          'Could this deep-intronic base sit inside a hidden branchpoint, cryptic splice site, or tissue-specific enhancer (like MCM6 Intron 13)? Without RNA assays, science cannot exclude subtle regulatory effects.',
        ];
    whyScienceStopsHere =
      'Most deep-intronic variants are neutral, yet a verified minority create cryptic exons or harbor hidden enhancers—making computational prediction alone unconfirmed.';
  } else if (mutations.some((m) => m.type === 'ins' || m.type === 'del') && hasExonMutation) {
    effectType = 'frameshift';
    effectTitle = hasPrematureStop
      ? simple
        ? 'Letter Deletion / Addition Scrambles Reading Frame → Early Stop!'
        : 'Frameshift Deletion/Insertion -> Premature Stop Codon'
      : simple
      ? 'Letter Deletion / Addition Shifts Every Downstream Word'
      : 'Reading-Frame Shift Across Coding Exons';
    tier = template.id === 'tmem254' ? 'unknown' : 'verified';
    certainFacts = [
      simple
        ? 'Because cells read DNA strictly in 3-letter words, deleting or inserting 1 letter scrambles every word after it.'
        : 'Because ribosomes read RNA strictly in non-overlapping 3-letter codons, inserting or deleting 1–2 bases scrambles every amino acid downstream.',
      hasPrematureStop
        ? simple
          ? `Hits an early "Stop" sign at block #${mutPeptide.length} (instead of normal ${wtPeptide.length} blocks), so cells discard the broken message.`
          : `Hit premature Stop codon at position ${mutPeptide.length} (vs. ${wtPeptide.length} aa wild-type), typically triggering mRNA destruction (NMD).`
        : 'Downstream amino acid chain is completely altered.',
    ];
    unconfirmedQuestions =
      template.id === 'tmem254'
        ? [
            'Even though this clearly breaks the TMEM254 protein, scientists still do not know what organ or body trait changes when TMEM254 is lost!',
          ]
        : [
            simple
              ? 'How mild or severe symptoms are often depends on whether your second copy (inherited from your other parent) backs it up.'
              : 'Exact clinical severity still depends on whether the second parental chromosome copy compensates (recessive vs. dominant haploinsufficiency).',
          ];
    whyScienceStopsHere =
      template.id === 'tmem254'
        ? 'Molecular destruction of an Unknome protein is certain; human organismal consequence remains unknown.'
        : 'Frameshift and premature termination consequences on mRNA stability are textbook verified mechanisms.';
  } else if (hasPrematureStop) {
    effectType = 'nonsense';
    effectTitle = simple
      ? 'Early "Stop" Signal Cuts Protein Short'
      : 'Nonsense Mutation (Premature Stop Codon)';
    tier = template.id === 'tmem254' ? 'unknown' : 'verified';
    certainFacts = [
      simple
        ? `Creates an early "Stop" sign at building block #${mutPeptide.length}, halting protein assembly mid-sentence.`
        : `Creates an early Stop signal at block #${mutPeptide.length}, halting protein assembly early.`,
    ];
    unconfirmedQuestions =
      template.id === 'tmem254'
        ? [
            simple
              ? 'Because this is a mystery "Unknome" gene, scientists still do not know what changes in the body when it is lost.'
              : 'Biological consequence of losing this Unknome protein in humans is unmapped.',
          ]
        : [
            simple
              ? 'If the early Stop sits near the very end of the gene, the shortened protein sometimes still works partially.'
              : 'If located near the very end of the gene, a shortened protein may behave differently than a completely missing one.',
          ];
    whyScienceStopsHere = 'Ribosomal termination at UAA/UAG/UGA is 100% deterministic.';
  } else if (hasExonMutation && aaChangedCount === 0) {
    effectType = 'synonymous';
    effectTitle = simple
      ? '"Silent" Spelling Swap (Protein Stays 100% Identical)'
      : 'Synonymous ("Silent") Codon Substitution';
    tier = 'verified';
    certainFacts = simple
      ? [
          'One DNA letter changed, yet the new 3-letter word translates to the exact same protein building block.',
          'The finished protein chain stays 100% identical!',
        ]
      : [
          'Codon spelling changed, but the degenerate genetic code maps the new triplet to the exact same amino acid.',
          'Primary amino acid chain is 100% identical.',
        ];
    unconfirmedQuestions = simple
      ? [
          'Rare exceptions exist: in a few spots, backup spellings slightly alter how smoothly the protein folds or where spacers are cut — which scientists still study.',
        ]
      : [
          'Subtle exceptions exist: a small minority of synonymous changes alter co-translational folding speed or cryptic exonic splice enhancers (ESE), which remains an active research frontier.',
        ];
    whyScienceStopsHere =
      'Amino acid identity is guaranteed by the verified codon table; rare non-canonical folding or splice-silencer effects are investigated case-by-case.';
  } else if (hasExonMutation && aaChangedCount > 0) {
    const firstDiff = codonDiffs.find((d) => !d.sameAminoAcid);
    const isHbbSickle =
      template.id === 'hbb' &&
      mutations.length === 1 &&
      mutations[0].region === 'exon1' &&
      mutations[0].index === 19 &&
      mutations[0].base === 'T';

    if (isHbbSickle) {
      effectType = 'missense_verified_pathogenic';
      effectTitle = simple
        ? 'Sickle-Cell Swap (GAG → GTG · Water-Friendly → Sticky)'
        : 'Sickle-Cell Missense Swap (GAG→GTG · Glu→Val)';
      tier = 'verified';
      certainFacts = simple
        ? [
            'Proven word swap: water-friendly Glutamate (Glu) changes to water-repelling, sticky Valine (Val).',
            'Proven physics: sticky Valine makes hemoglobin molecules clump into stiff fibers under low oxygen, bending blood cells into sickle shapes.',
          ]
        : [
            'Verified codon swap: acidic/polar Glutamate (Glu) changes to hydrophobic Valine (Val).',
            'Verified structural physics: hydrophobic Val creates a sticky surface patch on deoxygenated hemoglobin, polymerizing into sickle fibers.',
          ];
      unconfirmedQuestions = [
        simple
          ? 'Mystery remaining: why do two patients with this exact same DNA swap have very different pain severity? Backup blood-gene regulators are still being studied.'
          : 'Why do two patients with identical homozygous rs334 genotypes experience vastly different pain-crisis frequencies? Modifier genes & HbF regulation are still actively researched.',
      ];
      whyScienceStopsHere =
        'Unlike most missense changes, HBB Glu6Val has 75+ years of atomic crystallography, biochemistry, and clinical proof.';
    } else if (template.id === 'tmem254') {
      effectType = 'unknome_coding';
      effectTitle = simple
        ? `Mystery Gene Swap (${firstDiff?.wt?.aa3} → ${firstDiff?.mut?.aa3})`
        : `Unknome Missense (${firstDiff?.wt?.aa3} → ${firstDiff?.mut?.aa3})`;
      tier = 'unknown';
      certainFacts = [
        `The code proves block #${firstDiff?.position} switches from ${firstDiff?.wt?.name} to ${firstDiff?.mut?.name}.`,
      ];
      unconfirmedQuestions = [
        'We still do not know what TMEM254 does in the body, what it binds to, or whether changing this block affects health.',
      ];
      whyScienceStopsHere =
        'Translating DNA -> Amino Acid is solved; mapping Amino Acid -> Organ Health fails when the gene itself sits in the Unknome.';
    } else {
      effectType = 'missense_vus';
      effectTitle = simple
        ? `Uncertain Block Swap (${firstDiff?.wt?.aa3} → ${firstDiff?.mut?.aa3}) — Honest "We Don't Know Yet"`
        : `Missense Swap (${firstDiff?.wt?.aa3} → ${firstDiff?.mut?.aa3}) — Clinical VUS Boundary`;
      tier = 'unknown';
      certainFacts = [
        simple
          ? `The code clearly confirms block #${firstDiff?.position} changes from ${firstDiff?.wt?.name} (${firstDiff?.wt?.bioClass}) to ${firstDiff?.mut?.name} (${firstDiff?.mut?.bioClass}).`
          : `Genetic code deterministically confirms codon ${firstDiff?.position} changes from ${firstDiff?.wt?.name} (${firstDiff?.wt?.bioClass}) to ${firstDiff?.mut?.name} (${firstDiff?.mut?.bioClass}).`,
      ];
      unconfirmedQuestions = simple
        ? [
            'Does swapping this one block twist the 3D protein out of shape, break an active pocket, or sit harmlessly on the outside?',
            'Without real patient records or lab tests, medical genetics honestly labels novel swaps "Uncertain" (VUS) — never guessing.',
          ]
        : [
            'Does this single amino acid substitution destabilize 3D protein folding, break an active binding pocket, or sit harmlessly on the protein surface?',
            'Without patient pedigree data, population allele frequencies, or functional lab assays, clinical genetics classifies novel missense changes as Variant of Uncertain Significance (VUS).',
          ];
      whyScienceStopsHere =
        'This illustrates why ~47% of ClinVar variants are VUS: knowing the exact amino acid swap does NOT automatically prove whether a protein stops working in a human cell.';
    }
  } else if (hasEnhancerMutation && template.isRegulatoryFocus) {
    effectType = 'regulatory_shift';
    effectTitle = effectiveEnhancerActive
      ? simple
        ? 'Outside Dimmer Switch Activated — Milk Digestion Stays ON!'
        : 'Non-Coding Enhancer Activated (-13910 C>T · OCT-1 Motif Created)'
      : simple
      ? 'Outside Dimmer Switch Off — Adult Milk Digestion Fades'
      : 'Non-Coding Enhancer Inactive (Ancestral -13910*C)';
    tier = 'verified';
    certainFacts = simple
      ? [
          'Zero blocks inside the milk-digesting protein itself changed!',
          effectiveEnhancerActive
            ? 'Flipping letter C to T 14,000 letters away leaves the adult milk-enzyme switch ON (~95% output).'
            : 'Without the T letter nearby, the adult cell turns the milk-enzyme gene down after infancy (~12%).',
        ]
      : [
          'Zero amino acids inside the LCT protein changed—the lactase enzyme recipe is identical.',
          effectiveEnhancerActive
            ? 'The C>T swap inside MCM6 Intron 13 creates an OCT-1 transcription factor pad, sustaining LCT transcription into adulthood (~95%).'
            : 'Without the T allele, intestinal LCT promoter becomes silenced after weaning (~12%).',
        ];
    unconfirmedQuestions = [
      'How gut bacteria comfort digestion even when the gene is turned down differs from person to person.',
    ];
    whyScienceStopsHere =
      'MCM6/LCT -13910 C>T is one of the best-proven causal non-coding regulatory variants in human biology.';
  } else if (template.id === 'tmem254') {
    effectType = 'unknome_coding';
    effectTitle = simple
      ? 'Active Mystery ("Unknome") Gene — Recipe Clear, Body Job Unknown'
      : 'Wild-Type Unknome Gene (Active Transcription, Unknown Role)';
    tier = 'unknown';
    certainFacts = [
      simple
        ? 'Cells copy the gene, snip out its spacer cleanly, and translate every protein building block accurately.'
        : 'Promoter transcribes RNA, spliceosome removes Intron 1 cleanly, and ribosome translates the predicted transmembrane amino acid chain.',
    ];
    unconfirmedQuestions = [
      'What primary job TMEM254 performs inside human cells, and whether it links to any health traits, remain unknown.',
    ];
    whyScienceStopsHere =
      'Demonstrates the central frontier of modern genomics: reading and translating an open reading frame is easy; discovering what it does in physiology takes years of experiments.';
  } else {
    certainFacts = simple
      ? [
          `Gene copying is running at ${transcriptionRate}% (${transcriptionState}).`,
          `Molecular scissors cleanly remove the non-coding spacer, leaving a ${mutPeptide.length}-block protein recipe.`,
        ]
      : [
          `Transcription active at ${transcriptionRate}% (${transcriptionState}).`,
          `Spliceosome cleanly excises Intron 1 (${spliceDonor}...${spliceAcceptor}) to yield a ${mutPeptide.length}-codon mature coding segment.`,
        ];
    unconfirmedQuestions = [
      simple
        ? 'Which human organs keep this gene open versus locked away changes dramatically across 200+ cell types.'
        : 'Cell-type chromatin state and long-range enhancers determine where and when this gene activates across 200+ human tissues.',
    ];
    whyScienceStopsHere =
      'Core transcription, splicing, and codon translation rules are verified; context-dependent regulation varies across cell states.';
  }

  return {
    switches: activeSwitches,
    effectiveEnhancerActive,
    transcriptionRate,
    transcriptionState,
    mutExon1,
    mutIntron1,
    mutExon2,
    mutEnhancer,
    spliceDonor,
    spliceAcceptor,
    spliceIntact,
    wtCodingDna,
    mutCodingDna,
    wtRna,
    mutRna,
    wtPeptide,
    mutPeptide,
    wtAllCodons: wtTranslation.codons,
    mutAllCodons: mutTranslation.codons,
    codonDiffs,
    aaChangedCount,
    frameshiftDetected,
    hasPrematureStop,
    effectType,
    effectTitle,
    tier,
    certainFacts,
    unconfirmedQuestions,
    whyScienceStopsHere,
  };
}

export function detectConsumerSnpLines(raw = '') {
  const lines = String(raw)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));

  if (lines.length === 0) return null;
  const parsed = [];
  for (const line of lines) {
    const parts = line.split(/[\t,\s]+/);
    if (parts.length >= 4 && /^rs\d+$/i.test(parts[0])) {
      parsed.push({
        rsid: parts[0].toLowerCase(),
        chromosome: parts[1],
        position: Number(parts[2]) || parts[2],
        genotype: parts[3].toUpperCase(),
      });
    }
  }
  return parsed.length > 0 ? parsed : null;
}

export function analyzeRawSequence(rawInput = '', depthLens = 'mechanism') {
  const simple = depthLens === 'intuition';
  const consumerSnps = detectConsumerSnpLines(rawInput);
  if (consumerSnps) {
    return {
      inputKind: 'consumer_snp',
      snps: consumerSnps,
    };
  }

  const sanitized = sanitizeSequence(rawInput);
  const seq = sanitized.sequence;
  if (!seq) {
    return {
      inputKind: 'empty',
      error: simple
        ? 'Paste A, T, C, G DNA letters or a line from a home DNA test (such as 23andMe or AncestryDNA).'
        : 'Enter valid DNA/RNA bases (A, T, C, G, U) or a 23andMe/AncestryDNA rsID genotype line.',
    };
  }

  const counts = { A: 0, T: 0, C: 0, G: 0 };
  let cpgCount = 0;
  for (let i = 0; i < seq.length; i += 1) {
    const b = seq[i];
    if (counts[b] !== undefined) counts[b] += 1;
    if (b === 'C' && seq[i + 1] === 'G') cpgCount += 1;
  }

  const gcPercent = Number((((counts.G + counts.C) / seq.length) * 100).toFixed(1));
  const cpgObservedExpected =
    counts.C > 0 && counts.G > 0
      ? Number(((cpgCount * seq.length) / (counts.C * counts.G)).toFixed(2))
      : 0;

  let cpgStatus = simple
    ? 'Normal Scattered Letters — does not look like a packed gene "On/Off" starter switch.'
    : 'Normal / Low CpG Density';
  if (seq.length >= 200 && gcPercent >= 50 && cpgObservedExpected >= 0.6) {
    cpgStatus = simple
      ? 'Likely Gene "On/Off" Control Island — packed with CG switch pairs across 200+ letters (common at human gene starting lines).'
      : 'Meets Gardiner-Frommer CpG Island Criteria (>=200 bp, GC >=50%, Obs/Exp >=0.60)';
  } else if (gcPercent >= 50 && cpgObservedExpected >= 0.6) {
    cpgStatus = simple
      ? `Short CG-Rich Patch (${seq.length} letters) — packed with CG switch pairs, though full gene starter islands usually span 200+ letters.`
      : `Short CpG-Rich Patch (${seq.length} bp; needs >=200 bp to satisfy formal promoter island threshold)`;
  }

  // Structural verified motifs
  const motifs = [];
  const findAll = (regex, label, tier, explanation) => {
    const positions = [];
    let match;
    while ((match = regex.exec(seq)) !== null) {
      positions.push(match.index + 1);
      if (regex.lastIndex === match.index) regex.lastIndex += 1;
    }
    if (positions.length > 0) {
      motifs.push({ label, count: positions.length, positions: positions.slice(0, 8), tier, explanation });
    }
  };

  findAll(
    /(TTAGGG){2,}/g,
    simple ? 'Protective Chromosome End-Cap (TTAGGG repeats)' : 'Telomeric Repeat (TTAGGG)n',
    'verified',
    simple
      ? 'Works like the plastic tip on a shoelace — stops chromosome ends from fraying or sticking together.'
      : 'Canonical human chromosome end-cap protecting linear chromosomes from fusion.'
  );
  findAll(
    /TATAAA/g,
    simple ? 'Gene Landing Strip (TATAAA)' : 'TATA Box Consensus (TATAAA)',
    'correlated',
    simple
      ? 'A classic "start copying here" signpost — though cells only use it when that DNA chapter is unlocked in a given organ.'
      : 'Classic core promoter motif—only drives transcription if chromatin is open in that cell type.'
  );
  findAll(
    /AATAAA/g,
    simple ? 'Message End Bookmark (AATAAA)' : 'Polyadenylation Signal (AATAAA)',
    'correlated',
    simple
      ? 'Tells copying machines where to finish a gene message and add a protective tail.'
      : 'Cleavage & poly-A tail addition motif near gene 3′ ends when transcribed.'
  );
  findAll(
    /(GCCACC|ACC)ATGG/g,
    simple ? 'Clear Protein "Start" Signal (Kozak + ATG)' : 'Kozak Translation Start Context',
    'verified',
    simple
      ? 'An extra-clear green light around an ATG start word telling protein builders where to begin.'
      : 'Optimal ribosome initiation context flanking an ATG start codon.'
  );
  findAll(
    /CAGCTG|CACGTG/g,
    simple ? 'Common Switch Tag (E-Box)' : 'E-Box Motif (CANNTG)',
    'debated',
    simple
      ? 'A tiny 6-letter docking pattern that pops up often by pure chance — lab experiments are needed to prove a cell actually uses it.'
      : 'Short motif bound by bHLH factors—occurs widely by chance and requires ChIP/ATAC proof.'
  );

  // Forward reading frames (+1, +2, +3)
  const rna = transcribeToRna(seq);
  const frames = [0, 1, 2].map((offset) => {
    const subRna = rna.slice(offset);
    const { codons } = translateRnaToProtein(subRna, false);
    // Find longest ATG->Stop or open peptide
    const firstAugIdx = codons.findIndex((c) => c.codon === 'AUG');
    let openPeptide = '';
    let hasStop = false;
    if (firstAugIdx !== -1) {
      for (let i = firstAugIdx; i < codons.length; i += 1) {
        openPeptide += codons[i].aa1;
        if (codons[i].isStop) {
          hasStop = true;
          break;
        }
      }
    }
    return {
      frame: `+${offset + 1}`,
      codonCount: codons.length,
      hasStartAtg: firstAugIdx !== -1,
      firstAtgCodonPos: firstAugIdx !== -1 ? firstAugIdx + 1 : null,
      openPeptide: openPeptide || codons.slice(0, 14).map((c) => c.aa1).join(''),
      hasStop,
      previewAa: codons.slice(0, 18).map((c) => c.aa1).join(''),
    };
  });

  const bestOrf = frames
    .filter((f) => f.hasStartAtg)
    .sort((a, b) => b.openPeptide.length - a.openPeptide.length)[0] || null;

  const cpgDensityPlain =
    cpgCount === 0
      ? 'none found'
      : cpgObservedExpected >= 0.6
      ? 'clustered closer together than random chance'
      : 'scattered normally';

  const verifiedFindings = simple
    ? [
        `Exact letter count: ${seq.length} DNA letters (${gcPercent}% G+C letters, ${cpgCount} CG switch pair${cpgCount === 1 ? '' : 's'} — ${cpgDensityPlain}).`,
        bestOrf
          ? `Longest protein-recipe stretch (track ${bestOrf.frame}): starts at an ATG "Start" signal and runs ${bestOrf.openPeptide.length} protein building blocks (${bestOrf.openPeptide.slice(0, 20)}${bestOrf.openPeptide.length > 20 ? '…' : ''}).`
          : 'No standard "Start" signal (ATG) found when reading these letters forward.',
        motifs.length > 0
          ? `Recognized DNA landmarks: ${motifs.map((m) => `${m.label} (×${m.count})`).join(', ')}.`
          : 'No common chromosome end-caps, landing strips, or message end bookmarks spotted in this snippet.',
      ]
    : [
        `Exact physical composition: ${seq.length} nt (${gcPercent}% G+C, ${cpgCount} CpG dinucleotides, Obs/Exp = ${cpgObservedExpected}).`,
        bestOrf
          ? `Longest forward AUG-initiated reading frame (${bestOrf.frame}): ${bestOrf.openPeptide.length} codons (${bestOrf.openPeptide.slice(0, 20)}${bestOrf.openPeptide.length > 20 ? '…' : ''}).`
          : 'No canonical AUG start codon detected on forward strand frames +1/+2/+3.',
        motifs.length > 0
          ? `Detected ${motifs.map((m) => `${m.label} (×${m.count})`).join(', ')}.`
          : 'No canonical TATA, poly-A, or telomeric repeats detected in this fragment.',
      ];

  const unknownFromLettersAlone = simple
    ? [
        'Which organs in your body actually leave this page of DNA open to read versus locked away in storage (like keeping a recipe book closed in a drawer).',
        'Whether a stretch that looks like a protein recipe actually builds a real working protein in cells, or is just an inactive fossil copy or faint background static.',
        'Whether changing a single letter here is harmful, protective, or completely harmless — that requires real hospital records and large population studies, not letters alone.',
      ]
    : [
        'Which human tissues actually keep this chromatin region open (euchromatin) vs. locked shut (heterochromatin).',
        'Whether an ORF here is translated into a functional protein or merely represents pervasive transcription / pseudogene noise.',
        'Whether changing a single base here is pathogenic, protective, or completely benign—requiring population biobanks (gnomAD) and clinical/functional assays.',
      ];

  return {
    inputKind: 'dna',
    sanitized,
    length: seq.length,
    counts,
    gcPercent,
    cpgCount,
    cpgObservedExpected,
    cpgStatus,
    reverseComplementPreview: reverseComplement(seq).slice(0, 120),
    rnaPreview: rna.slice(0, 120),
    motifs,
    frames,
    bestOrf,
    verifiedFindings,
    unknownFromLettersAlone,
  };
}
