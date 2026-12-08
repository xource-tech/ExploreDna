// Strict 4-tier epistemic classification logic for live Ensembl, MyGene, MyVariant (ClinVar/GWAS) payloads.

export function getClinvarStarRating(reviewStatuses = []) {
  const joined = reviewStatuses.join(' | ').toLowerCase();
  if (!joined) return 0;
  if (joined.includes('practice guideline')) return 4;
  if (joined.includes('reviewed by expert panel')) return 3;
  if (joined.includes('multiple submitters') && !joined.includes('conflicting')) return 2;
  if (joined.includes('criteria provided') || joined.includes('conflicting')) return 1;
  return 0;
}

export function extractClinvarEntries(myvariantData) {
  const hits = Array.isArray(myvariantData?.hits) ? myvariantData.hits : [];
  const entries = [];

  for (const hit of hits) {
    const rawRcv = hit?.clinvar?.rcv;
    const rcvList = Array.isArray(rawRcv) ? rawRcv : rawRcv ? [rawRcv] : [];
    for (const rcv of rcvList) {
      if (!rcv) continue;
      const sig = rcv.clinical_significance || 'not provided';
      const rev = rcv.review_status || 'no assertion provided';
      const condRaw = rcv.conditions;
      const condNames = Array.isArray(condRaw)
        ? condRaw.map((c) => c?.name).filter(Boolean)
        : condRaw?.name
        ? [condRaw.name]
        : [];
      entries.push({
        variantId: hit._id,
        preferredName: rcv.preferred_name || null,
        clinicalSignificance: sig,
        reviewStatus: rev,
        conditions: condNames,
      });
    }
  }

  return entries;
}

export function classifyVariantEvidence({ ensemblVar, myvariantData, curatedFallback }) {
  const entries = extractClinvarEntries(myvariantData);
  const hits = Array.isArray(myvariantData?.hits) ? myvariantData.hits : [];

  const allSignificances = new Set();
  const allReviewStatuses = [];

  for (const entry of entries) {
    allSignificances.add(entry.clinicalSignificance.toLowerCase());
    allReviewStatuses.push(entry.reviewStatus);
  }

  if (Array.isArray(ensemblVar?.clinical_significance)) {
    for (const s of ensemblVar.clinical_significance) {
      allSignificances.add(String(s).toLowerCase());
    }
  }

  const sigList = [...allSignificances];
  const hasConflicting =
    sigList.some((s) => s.includes('conflicting')) ||
    allReviewStatuses.some((r) => r.toLowerCase().includes('conflicting'));
  const hasPathogenic = sigList.some((s) => s.includes('pathogenic') && !s.includes('conflicting'));
  const hasBenign = sigList.some((s) => s.includes('benign'));
  const hasVus = sigList.some((s) => s.includes('uncertain significance'));
  const hasProtective = sigList.some((s) => s.includes('protective'));

  const phenotypes = Array.isArray(ensemblVar?.phenotypes) ? ensemblVar.phenotypes : [];
  const gwasPhenos = phenotypes.filter((p) => {
    const src = String(p.source || '').toLowerCase();
    return src.includes('gwas') || p.pvalue;
  });

  // Extract CADD phred and gnomAD AF
  let maxCadd = null;
  let gnomadAf = null;
  let geneSymbol = null;
  const consequences = new Set();

  if (ensemblVar?.most_severe_consequence) {
    consequences.add(ensemblVar.most_severe_consequence);
  }

  for (const hit of hits) {
    if (typeof hit?.cadd?.phred === 'number') {
      maxCadd = maxCadd === null ? hit.cadd.phred : Math.max(maxCadd, hit.cadd.phred);
    }
    if (typeof hit?.gnomad_exome?.af?.af === 'number') {
      gnomadAf = gnomadAf === null ? hit.gnomad_exome.af.af : Math.max(gnomadAf, hit.gnomad_exome.af.af);
    }
    const sym = hit?.dbsnp?.gene?.symbol;
    if (sym && !geneSymbol) {
      geneSymbol = Array.isArray(sym) ? sym[0] : sym;
    }
    const caddCons = hit?.cadd?.consequence;
    if (Array.isArray(caddCons)) {
      caddCons.forEach((c) => consequences.add(c));
    } else if (typeof caddCons === 'string') {
      consequences.add(caddCons);
    }
  }

  const reviewStars = getClinvarStarRating(allReviewStatuses);

  // Epistemic tier classification rules
  let tier = 'unknown';
  let rationale = '';

  if (hasConflicting || (hasPathogenic && hasBenign && !hasProtective)) {
    tier = 'debated';
    rationale = 'Clinical laboratories report conflicting interpretations for this variant in ClinVar.';
  } else if (hasPathogenic || (hasBenign && reviewStars >= 2) || curatedFallback?.tier === 'verified') {
    // Distinguish single-submitter unconfirmed vs multi-lab/verified mechanism
    if (hasPathogenic || hasProtective || curatedFallback?.tier === 'verified') {
      tier = 'verified';
      rationale =
        reviewStars >= 2
          ? `Multi-submitter or expert-reviewed ClinVar consensus (${reviewStars}★) with verified clinical evidence.`
          : 'Established ClinVar pathogenic/functional mechanism verified across clinical records.';
    } else if (hasBenign && reviewStars >= 2) {
      tier = 'verified';
      rationale = 'Multi-submitter ClinVar consensus confirms Benign impact.';
    }
  } else if (hasVus && !hasPathogenic && !hasBenign) {
    tier = 'unknown';
    rationale =
      'ClinVar classifies this variant as Uncertain Significance (VUS)—science does not yet have enough evidence to call it harmful or harmless.';
  } else if (gwasPhenos.length > 0) {
    tier = 'correlated';
    rationale =
      'Population GWAS studies detect a statistical trait correlation, without proven single-variant clinical pathogenicity.';
  } else if (hasBenign && reviewStars < 2) {
    tier = 'debated';
    rationale = 'Single-submitter benign assertion without multi-laboratory replication.';
  } else if (curatedFallback?.tier) {
    tier = curatedFallback.tier;
    rationale = 'Classified via curated clinical and genomic reference criteria.';
  } else {
    tier = 'unknown';
    rationale = 'No ClinVar clinical consensus or replicated GWAS phenotype found; functional effect remains unknown.';
  }

  return {
    tier,
    rationale,
    reviewStars,
    entries,
    clinvarSignificances: sigList,
    gwasPhenotypes: gwasPhenos.slice(0, 8),
    allPhenotypesCount: phenotypes.length,
    maxCadd: maxCadd ?? curatedFallback?.caddPhred ?? null,
    gnomadAf: gnomadAf ?? curatedFallback?.gnomadAf ?? null,
    geneSymbol: geneSymbol || curatedFallback?.geneSymbol || 'Intergenic / Unmapped',
    consequences: [...consequences],
  };
}

export function classifyGeneEpistemic({ mygeneHit, ensemblGene, clinvarCounts, curatedFallback }) {
  const symbol = mygeneHit?.symbol || ensemblGene?.display_name || curatedFallback?.symbol || '';
  const summary = String(mygeneHit?.summary || curatedFallback?.verifiedSummary?.mechanism || '');
  const keggPathways = mygeneHit?.pathway?.kegg;
  const hasKegg = Array.isArray(keggPathways) ? keggPathways.length > 0 : Boolean(keggPathways);
  const hasFallbackPathways = Array.isArray(curatedFallback?.pathways) && curatedFallback.pathways.length > 0;
  const hasPathway = hasKegg || hasFallbackPathways;

  const isOrphanName = /^(C\d+orf\d+|TMEM\d+|FAM\d+|KIAA\d+|LOC\d+)/i.test(symbol);
  const totalClinvar =
    (clinvarCounts?.pathogenic || 0) +
    (clinvarCounts?.benign || 0) +
    (clinvarCounts?.conflicting || 0) +
    (clinvarCounts?.vus || 0);

  let tier = 'verified';
  let epistemicSummary = '';
  let epistemicSummaryIntuition = '';

  if (curatedFallback?.tier === 'unknown' || (isOrphanName && !summary && !hasPathway && totalClinvar < 15)) {
    tier = 'unknown';
    epistemicSummary =
      'Sequenced and annotated as an open reading frame, yet biological function, metabolic pathways, and disease causality remain largely uncharacterized ("Unknome").';
    epistemicSummaryIntuition =
      'We know the exact DNA spelling of this gene and cells actively copy it — yet scientists still do not know what job this protein performs in the human body.';
  } else if (curatedFallback?.tier === 'correlated') {
    tier = 'correlated';
    epistemicSummary =
      'Strong evolutionary and developmental associations exist, though full downstream neural/regulatory circuitry remains actively investigated.';
    epistemicSummaryIntuition =
      'Real studies connect this gene to brain and vocal-muscle wiring, though headlines exaggerate it — scientists are still mapping the exact step-by-step circuit.';
  } else if (!summary && !hasPathway) {
    tier = 'debated';
    epistemicSummary =
      'Annotated in human reference assemblies, yet lacking comprehensive NCBI/RefSeq functional characterization or pathway assignment.';
    epistemicSummaryIntuition =
      'This gene is mapped on human chromosomes, though fewer experiments confirm its full medical role.';
  } else {
    tier = 'verified';
    const vusCount = clinvarCounts?.vus || 0;
    const pathCount = clinvarCounts?.pathogenic || 0;
    if (vusCount > pathCount && vusCount > 50) {
      epistemicSummary =
        `Core molecular mechanism of ${symbol} is verified—yet ClinVar simultaneously records ${vusCount.toLocaleString()} Variants of Uncertain Significance (VUS) outnumbering confirmed pathogenic alleles (${pathCount.toLocaleString()}).`;
      epistemicSummaryIntuition =
        `Scientists have proven ${symbol}'s main job inside cells — yet medical tests still find ${vusCount.toLocaleString()} rare spelling differences labeled "Uncertain" (VUS) alongside ${pathCount.toLocaleString()} proven harmful ones.`;
    } else {
      epistemicSummary =
        `Core protein function of ${symbol} is experimentally verified, while uncharacterized rare patient variants and tissue-specific regulators remain open.`;
      epistemicSummaryIntuition =
        `How ${symbol} works inside healthy cells is proven — while rare patient spelling changes and tissue controls continue to be studied.`;
    }
  }

  return {
    tier,
    epistemicSummary,
    epistemicSummaryIntuition,
    hasPathway,
    isOrphanName,
  };
}
