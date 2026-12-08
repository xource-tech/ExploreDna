import { CURATED_GENE_PROFILES, CURATED_VARIANT_PROFILES } from '../data/curatedInspectorPresets.js';
import { classifyGeneEpistemic, classifyVariantEvidence } from '../utils/epistemicClassifier.js';

const CACHE = new Map();

const IS_BROWSER_DEV =
  typeof window !== 'undefined' &&
  typeof import.meta !== 'undefined' &&
  Boolean(import.meta.env?.DEV);

const BASES = IS_BROWSER_DEV
  ? {
      mygene: '/api/mygene',
      ensembl: '/api/ensembl',
      myvariant: '/api/myvariant',
    }
  : {
      mygene: 'https://mygene.info',
      ensembl: 'https://rest.ensembl.org',
      myvariant: 'https://myvariant.info',
    };

async function fetchJsonWithTimeout(url, timeoutMs = 2500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function findCuratedGene(rawQuery) {
  const clean = String(rawQuery || '').trim().toUpperCase();
  for (const [key, val] of Object.entries(CURATED_GENE_PROFILES)) {
    if (key.toUpperCase() === clean) return val;
  }
  return null;
}

function findCuratedVariant(rawRsid) {
  const clean = String(rawRsid || '').trim().toLowerCase();
  return CURATED_VARIANT_PROFILES[clean] || null;
}

export function getInstantCuratedPreview(mode, rawQuery) {
  const query = String(rawQuery || '').trim();
  if (!query) return null;

  if (mode === 'variant') {
    const curated = findCuratedVariant(query);
    if (!curated) return null;
    const classified = classifyVariantEvidence({
      ensemblVar: null,
      myvariantData: null,
      curatedFallback: curated,
    });
    return {
      kind: 'variant',
      rsid: curated.rsid,
      chromosome: curated.chromosome,
      positionGrch38: curated.positionGrch38,
      alleles: curated.alleles,
      geneSymbol: curated.geneSymbol,
      consequence: curated.consequence,
      allConsequences: [curated.consequence],
      tier: classified.tier,
      rationale: classified.rationale,
      reviewStars: curated.reviewStars,
      reviewStatusLabel: curated.reviewStatusLabel,
      clinvarEntries: [],
      clinvarSignificances: curated.clinicalSignificance,
      gnomadAf: curated.gnomadAf,
      maxCadd: curated.caddPhred,
      gwasPhenotypes: curated.phenotypes,
      allPhenotypesCount: curated.phenotypes.length,
      curatedFallback: curated,
      liveSources: [],
      isLive: false,
      isSyncingLive: true,
      warnings: [],
    };
  }

  const curated = findCuratedGene(query);
  if (!curated) return null;
  const counts = curated.fallbackClinvarCounts || {
    pathogenic: 0,
    benign: 0,
    conflicting: 0,
    vus: 0,
  };
  const classification = classifyGeneEpistemic({
    mygeneHit: { symbol: curated.symbol, summary: curated.verifiedSummary?.mechanism },
    ensemblGene: { display_name: curated.symbol },
    clinvarCounts: counts,
    curatedFallback: curated,
  });

  return {
    kind: 'gene',
    symbol: curated.symbol,
    name: curated.name,
    ensemblId: curated.ensemblId,
    chromosome: curated.chromosome,
    start: curated.start,
    end: curated.end,
    strand: curated.strand,
    biotype: curated.biotype,
    summary: curated.verifiedSummary?.intuition || null,
    pathways: curated.pathways || [],
    transcriptCount: curated.transcriptCount || 1,
    canonicalLengthBp: null,
    canonicalExons: curated.canonicalExons || [],
    clinvarCounts: counts,
    tier: classification.tier,
    epistemicSummary: classification.epistemicSummary,
    epistemicSummaryIntuition: classification.epistemicSummaryIntuition,
    curatedFallback: curated,
    liveSources: [],
    isLive: false,
    isSyncingLive: true,
    warnings: [],
  };
}

export async function lookupGeneLive(rawQuery) {
  const query = String(rawQuery || '').trim();
  if (!query) throw new Error('Enter a human gene symbol (e.g., BRCA1, HBB, FOXP2, C11orf96).');

  const cacheKey = `gene:${query.toLowerCase()}`;
  if (CACHE.has(cacheKey)) return CACHE.get(cacheKey);

  const curatedInitial = findCuratedGene(query);
  const symbolGuess = curatedInitial?.symbol || query.toUpperCase();

  // Launch MyGene, Ensembl, and MyVariant ClinVar count queries ALL IN PARALLEL with crisp 2.5s timeout
  const mygenePromise = fetchJsonWithTimeout(
    `${BASES.mygene}/v3/query?q=${encodeURIComponent(
      query
    )}&species=human&fields=symbol,name,summary,genomic_pos,type_of_gene,pathway.kegg,MIM,ensembl.gene&size=5`,
    2500
  );
  const ensemblPromise = fetchJsonWithTimeout(
    `${BASES.ensembl}/lookup/symbol/homo_sapiens/${encodeURIComponent(
      symbolGuess
    )}?expand=1;content-type=application/json`,
    2500
  );
  const mvBase = `${BASES.myvariant}/v1/query?q=`;
  const countQueries = [
    `clinvar.gene.symbol:${encodeURIComponent(symbolGuess)}%20AND%20clinvar.rcv.clinical_significance:%22Uncertain%20significance%22&size=0`,
    `clinvar.gene.symbol:${encodeURIComponent(symbolGuess)}%20AND%20clinvar.rcv.clinical_significance:Pathogenic&size=0`,
    `clinvar.gene.symbol:${encodeURIComponent(symbolGuess)}%20AND%20clinvar.rcv.clinical_significance:Benign&size=0`,
    `clinvar.gene.symbol:${encodeURIComponent(symbolGuess)}%20AND%20clinvar.rcv.clinical_significance:Conflicting&size=0`,
  ];
  const clinvarPromise = Promise.all(
    countQueries.map((q) => fetchJsonWithTimeout(mvBase + q, 2500))
  );

  const [mgRes, ensRes, cvRes] = await Promise.allSettled([
    mygenePromise,
    ensemblPromise,
    clinvarPromise,
  ]);

  let mygeneHit = null;
  let ensemblGene = null;
  let clinvarCounts = null;
  const liveSources = [];
  const warnings = [];

  if (mgRes.status === 'fulfilled' && Array.isArray(mgRes.value?.hits) && mgRes.value.hits.length > 0) {
    const exact = mgRes.value.hits.find(
      (h) => String(h.symbol || '').toLowerCase() === query.toLowerCase()
    );
    mygeneHit = exact || mgRes.value.hits[0];
    liveSources.push('MyGene.info (NCBI RefSeq)');
  }

  const resolvedSymbol = mygeneHit?.symbol || symbolGuess;
  const curatedFallback = findCuratedGene(resolvedSymbol) || curatedInitial;

  if (ensRes.status === 'fulfilled' && ensRes.value?.id) {
    ensemblGene = ensRes.value;
    liveSources.push('Ensembl GRCh38');
  } else if (mygeneHit?.symbol && mygeneHit.symbol.toUpperCase() !== symbolGuess.toUpperCase()) {
    try {
      const retryEns = await fetchJsonWithTimeout(
        `${BASES.ensembl}/lookup/symbol/homo_sapiens/${encodeURIComponent(
          mygeneHit.symbol
        )}?expand=1;content-type=application/json`,
        2200
      );
      if (retryEns?.id) {
        ensemblGene = retryEns;
        liveSources.push('Ensembl GRCh38');
      }
    } catch {
      warnings.push('Ensembl live lookup unavailable.');
    }
  }

  if (cvRes.status === 'fulfilled' && Array.isArray(cvRes.value)) {
    const [vusRes, pathRes, benRes, confRes] = cvRes.value;
    clinvarCounts = {
      vus: vusRes?.total || 0,
      pathogenic: pathRes?.total || 0,
      benign: benRes?.total || 0,
      conflicting: confRes?.total || 0,
    };
    liveSources.push('NCBI ClinVar (live counts)');
  } else if (curatedFallback?.fallbackClinvarCounts) {
    clinvarCounts = curatedFallback.fallbackClinvarCounts;
    warnings.push('Showing verified snapshot (live ClinVar unreachable).');
  }

  if (!mygeneHit && !ensemblGene && !curatedFallback) {
    throw new Error(
      `No human gene found matching "${query}". Try BRCA1, HBB, FOXP2, TP53, C11orf96, or TMEM254.`
    );
  }

  let canonicalExons = curatedFallback?.canonicalExons || [];
  let transcriptCount = curatedFallback?.transcriptCount || 0;
  let canonicalLengthBp = null;
  if (Array.isArray(ensemblGene?.Transcript)) {
    transcriptCount = ensemblGene.Transcript.length;
    const canonicalId = String(ensemblGene.canonical_transcript || '').split('.')[0];
    const canonicalTx =
      ensemblGene.Transcript.find((t) => t.id === canonicalId || t.is_canonical === 1) ||
      ensemblGene.Transcript[0];
    if (canonicalTx && Array.isArray(canonicalTx.Exon)) {
      canonicalExons = canonicalTx.Exon.map((ex, i) => ({
        id: ex.id,
        rank: i + 1,
        start: ex.start,
        end: ex.end,
        length: ex.end - ex.start + 1,
      }));
      canonicalLengthBp = canonicalTx.length || null;
    }
  }

  const finalCounts = clinvarCounts || curatedFallback?.fallbackClinvarCounts || {
    pathogenic: 0,
    benign: 0,
    conflicting: 0,
    vus: 0,
  };

  const classification = classifyGeneEpistemic({
    mygeneHit,
    ensemblGene,
    clinvarCounts: finalCounts,
    curatedFallback,
  });

  const genomicPos = Array.isArray(mygeneHit?.genomic_pos)
    ? mygeneHit.genomic_pos[0]
    : mygeneHit?.genomic_pos;

  const pathwaysRaw = mygeneHit?.pathway?.kegg;
  const pathways = Array.isArray(pathwaysRaw)
    ? pathwaysRaw.slice(0, 6).map((p) => p.name).filter(Boolean)
    : pathwaysRaw?.name
    ? [pathwaysRaw.name]
    : curatedFallback?.pathways || [];

  const result = {
    kind: 'gene',
    symbol: ensemblGene?.display_name || mygeneHit?.symbol || curatedFallback?.symbol || resolvedSymbol,
    name: mygeneHit?.name || ensemblGene?.description || curatedFallback?.name || 'Human locus',
    ensemblId: ensemblGene?.id || curatedFallback?.ensemblId || null,
    chromosome: ensemblGene?.seq_region_name || genomicPos?.chr || curatedFallback?.chromosome || '?',
    start: ensemblGene?.start || genomicPos?.start || curatedFallback?.start || null,
    end: ensemblGene?.end || genomicPos?.end || curatedFallback?.end || null,
    strand: ensemblGene?.strand ?? genomicPos?.strand ?? curatedFallback?.strand ?? 1,
    biotype: ensemblGene?.biotype || mygeneHit?.type_of_gene || curatedFallback?.biotype || 'unknown',
    summary: mygeneHit?.summary || null,
    pathways,
    transcriptCount,
    canonicalLengthBp,
    canonicalExons,
    clinvarCounts: finalCounts,
    tier: classification.tier,
    epistemicSummary: classification.epistemicSummary,
    epistemicSummaryIntuition: classification.epistemicSummaryIntuition,
    curatedFallback,
    liveSources,
    isLive: liveSources.length > 0,
    isSyncingLive: false,
    warnings,
  };

  CACHE.set(cacheKey, result);
  return result;
}

export async function lookupVariantLive(rawRsid) {
  const cleanRsid = String(rawRsid || '').trim().toLowerCase();
  if (!/^rs\d+$/.test(cleanRsid)) {
    throw new Error('Enter a valid variant ID starting with "rs" (e.g., rs334, rs4988235, rs1333049, rs587781623).');
  }

  const cacheKey = `variant:${cleanRsid}`;
  if (CACHE.has(cacheKey)) return CACHE.get(cacheKey);

  const curatedFallback = findCuratedVariant(cleanRsid);
  let ensemblVar = null;
  let myvariantData = null;
  const liveSources = [];
  const warnings = [];

  const [ensRes, mvRes] = await Promise.allSettled([
    fetchJsonWithTimeout(
      `${BASES.ensembl}/variation/human/${encodeURIComponent(
        cleanRsid
      )}?phenotypes=1;content-type=application/json`,
      2500
    ),
    fetchJsonWithTimeout(
      `${BASES.myvariant}/v1/query?q=dbsnp.rsid:${encodeURIComponent(
        cleanRsid
      )}&fields=clinvar.rcv,dbsnp.rsid,dbsnp.gene,cadd.phred,cadd.consequence,gnomad_exome.af.af,gwascatalog&size=10`,
      2500
    ),
  ]);

  if (ensRes.status === 'fulfilled' && ensRes.value?.name) {
    ensemblVar = ensRes.value;
    liveSources.push('Ensembl Variation + GWAS');
  } else {
    warnings.push('Ensembl live endpoint unavailable.');
  }

  if (mvRes.status === 'fulfilled' && Array.isArray(mvRes.value?.hits)) {
    myvariantData = mvRes.value;
    if (mvRes.value.hits.length > 0) {
      liveSources.push('NCBI ClinVar & gnomAD');
    }
  } else {
    warnings.push('MyVariant live endpoint unavailable.');
  }

  if (!ensemblVar && (!myvariantData || myvariantData.hits?.length === 0) && !curatedFallback) {
    throw new Error(
      `No variant records returned for "${cleanRsid}". Verify the rsID or try rs334, rs4988235, rs1333049, rs587781737, or rs587781623.`
    );
  }

  const classified = classifyVariantEvidence({ ensemblVar, myvariantData, curatedFallback });
  const primaryMapping = Array.isArray(ensemblVar?.mappings) ? ensemblVar.mappings[0] : null;

  const result = {
    kind: 'variant',
    rsid: ensemblVar?.name || cleanRsid,
    chromosome: primaryMapping?.seq_region_name || curatedFallback?.chromosome || '?',
    positionGrch38: primaryMapping?.start || curatedFallback?.positionGrch38 || null,
    alleles: primaryMapping?.allele_string || curatedFallback?.alleles || 'N/A',
    geneSymbol: classified.geneSymbol,
    consequence: classified.consequences[0] || curatedFallback?.consequence || 'unclassified_variant',
    allConsequences: classified.consequences,
    tier: classified.tier,
    rationale: classified.rationale,
    reviewStars: classified.reviewStars || curatedFallback?.reviewStars || 0,
    reviewStatusLabel:
      classified.entries[0]?.reviewStatus ||
      curatedFallback?.reviewStatusLabel ||
      'No ClinVar assertion criteria',
    clinvarEntries: classified.entries,
    clinvarSignificances:
      classified.clinvarSignificances.length > 0
        ? classified.clinvarSignificances
        : curatedFallback?.clinicalSignificance || [],
    gnomadAf: classified.gnomadAf,
    maxCadd: classified.maxCadd,
    gwasPhenotypes:
      classified.gwasPhenotypes.length > 0
        ? classified.gwasPhenotypes
        : curatedFallback?.phenotypes || [],
    allPhenotypesCount: classified.allPhenotypesCount || curatedFallback?.phenotypes?.length || 0,
    curatedFallback,
    liveSources,
    isLive: liveSources.length > 0,
    isSyncingLive: false,
    warnings,
  };

  CACHE.set(cacheKey, result);
  return result;
}
