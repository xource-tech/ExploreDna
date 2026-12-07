// Bespoke vector micro-diagrams accompanying each visual step in ExpeditionView
// Palette matches the archival monograph + mineral-teal/emerald/cerulean/amber/terracotta system (zero purple/violet).

export default function StepDiagramSvg({ diagramId }) {
  const wrap = (label, children) => (
    <div className="step-diagram-card">
      <svg
        viewBox="0 0 320 96"
        className="step-diagram-svg"
        role="img"
        aria-label={label}
      >
        <rect x="0" y="0" width="320" height="96" rx="8" fill="#0F1C23" />
        {children}
      </svg>
    </div>
  );

  switch (diagramId) {
    case 'library-cells':
      return wrap('Identical 6.1 Gb DNA book inside Eye, Heart, and Brain cells', (
        <>
          <rect x="18" y="22" width="66" height="52" rx="6" fill="#172A33" stroke="#22B58B" strokeWidth="1.5" />
          <text x="51" y="45" textAnchor="middle" fill="#F5F2EA" fontSize="9.5" fontFamily="JetBrains Mono">6.1B DNA</text>
          <text x="51" y="60" textAnchor="middle" fill="#22B58B" fontSize="8" fontFamily="JetBrains Mono">100% SAME</text>
          <path d="M90 48 L120 26 M90 48 L120 48 M90 48 L120 70" stroke="#6E8591" strokeWidth="1.5" />
          {[
            { y: 18, name: 'EYE CELL · RHO ON', col: '#22B58B' },
            { y: 40, name: 'HEART · MYH7 ON', col: '#4599E8' },
            { y: 62, name: 'NEURON · DRD2 ON', col: '#E59A38' },
          ].map((c) => (
            <g key={c.name}>
              <rect x="124" y={c.y} width="176" height="18" rx="4" fill="#172A33" stroke={c.col} strokeWidth="1.2" />
              <circle cx="136" cy={c.y + 9} r="4" fill={c.col} />
              <text x="146" y={c.y + 12} fill="#F5F2EA" fontSize="8.5" fontFamily="JetBrains Mono">{c.name}</text>
            </g>
          ))}
        </>
      ));

    case 'epigenetic-switch':
      return wrap('Open euchromatin vs locked methylated heterochromatin', (
        <>
          <text x="18" y="22" fill="#22B58B" fontSize="8.5" fontFamily="JetBrains Mono">OPEN EUCHROMATIN (READ)</text>
          <line x1="18" y1="36" x2="146" y2="36" stroke="#22B58B" strokeWidth="2.5" />
          <circle cx="52" cy="36" r="8" fill="#1C3942" stroke="#22B58B" strokeWidth="1.5" />
          <circle cx="112" cy="36" r="8" fill="#1C3942" stroke="#22B58B" strokeWidth="1.5" />
          <text x="82" y="54" textAnchor="middle" fill="#F5F2EA" fontSize="8" fontFamily="JetBrains Mono">RNA Pol II Active</text>

          <line x1="160" y1="14" x2="160" y2="82" stroke="#3B6273" strokeWidth="1" strokeDasharray="3 3" />

          <text x="174" y="22" fill="#E06346" fontSize="8.5" fontFamily="JetBrains Mono">LOCKED HETEROCHROMATIN</text>
          <line x1="178" y1="42" x2="300" y2="42" stroke="#E06346" strokeWidth="2.5" />
          {[196, 222, 248, 274].map((x) => (
            <g key={x}>
              <circle cx={x} cy="42" r="9" fill="#3A221D" stroke="#E06346" strokeWidth="1.4" />
              <circle cx={x} cy="29" r="3.5" fill="#E06346" />
            </g>
          ))}
          <text x="238" y="66" textAnchor="middle" fill="#E06346" fontSize="8" fontFamily="JetBrains Mono">CH3 Methyl Locks · OFF</text>
        </>
      ));

    case 'scale-coil':
      return wrap('Packing 2 meters of DNA into a 10 micrometer nucleus', (
        <>
          <text x="20" y="22" fill="#F5F2EA" fontSize="8.5" fontFamily="JetBrains Mono">2 METERS LINEAR DNA ➔ 10 µm NUCLEUS</text>
          <path d="M20 56 Q34 40 48 56 T76 56" fill="none" stroke="#22B58B" strokeWidth="2.4" />
          <text x="48" y="78" textAnchor="middle" fill="#9BB5C0" fontSize="7.5" fontFamily="JetBrains Mono">2 nm Helix</text>
          <path d="M84 56 L102 56" stroke="#6E8591" strokeWidth="1.5" />
          {[118, 138, 158].map((x) => (
            <circle key={x} cx={x} cy="56" r="7" fill="#4599E8" stroke="#F5F2EA" strokeWidth="1" />
          ))}
          <text x="138" y="78" textAnchor="middle" fill="#9BB5C0" fontSize="7.5" fontFamily="JetBrains Mono">Nucleosomes</text>
          <path d="M172 56 L190 56" stroke="#6E8591" strokeWidth="1.5" />
          <path d="M198 44 C214 28, 228 72, 244 48" fill="none" stroke="#E59A38" strokeWidth="3.5" />
          <text x="220" y="78" textAnchor="middle" fill="#9BB5C0" fontSize="7.5" fontFamily="JetBrains Mono">3D Loops</text>
          <path d="M252 56 L268 56" stroke="#6E8591" strokeWidth="1.5" />
          <rect x="274" y="34" width="12" height="40" rx="5" fill="#22B58B" />
          <rect x="288" y="34" width="12" height="40" rx="5" fill="#4599E8" />
          <text x="287" y="84" textAnchor="middle" fill="#F5F2EA" fontSize="7.5" fontFamily="JetBrains Mono">Chr</text>
        </>
      ));

    case 'unknome-question':
      return wrap('2,500+ Unknome human protein genes with unknown function', (
        <>
          <rect x="18" y="20" width="128" height="56" rx="6" fill="#172A33" stroke="#22B58B" strokeWidth="1.4" />
          <text x="82" y="42" textAnchor="middle" fill="#22B58B" fontSize="9.5" fontFamily="JetBrains Mono">~17,500 GENES</text>
          <text x="82" y="58" textAnchor="middle" fill="#F5F2EA" fontSize="8" fontFamily="JetBrains Mono">Verified / Partial Role</text>
          <rect x="164" y="20" width="138" height="56" rx="6" fill="#2B1915" stroke="#E06346" strokeWidth="1.6" />
          <text x="233" y="42" textAnchor="middle" fill="#E06346" fontSize="9.5" fontFamily="JetBrains Mono">~2,500+ UNKNOME</text>
          <text x="233" y="58" textAnchor="middle" fill="#F5F2EA" fontSize="8" fontFamily="JetBrains Mono">C11orf96 · TMEM254 (?)</text>
        </>
      ));

    case 'telomere-to-tail':
      return wrap('Chromosome anatomy from TTAGGG telomeres to T2T dark heterochromatin', (
        <>
          <rect x="20" y="34" width="38" height="24" rx="8" fill="#E59A38" />
          <rect x="60" y="34" width="84" height="24" rx="4" fill="#22B58B" />
          <rect x="146" y="38" width="22" height="16" rx="4" fill="#4599E8" />
          <rect x="170" y="34" width="60" height="24" rx="4" fill="#22B58B" />
          <rect x="232" y="34" width="68" height="24" rx="8" fill="#E06346" />
          <text x="39" y="24" textAnchor="middle" fill="#E59A38" fontSize="7.5" fontFamily="JetBrains Mono">Telomere</text>
          <text x="157" y="24" textAnchor="middle" fill="#4599E8" fontSize="7.5" fontFamily="JetBrains Mono">Centromere</text>
          <text x="266" y="24" textAnchor="middle" fill="#E06346" fontSize="7.5" fontFamily="JetBrains Mono">T2T Dark Arm</text>
          <text x="160" y="78" textAnchor="middle" fill="#F5F2EA" fontSize="8.2" fontFamily="JetBrains Mono">2022–23 T2T closed final ~8% (~238 Mb) gaps</text>
        </>
      ));

    case 'transposon-sea':
      return wrap('Proportions of human DNA: 1.5% coding, 1.7% proven switches, 65% debated repeats', (
        <>
          <text x="18" y="24" fill="#F5F2EA" fontSize="8.5" fontFamily="JetBrains Mono">WHERE DO 3.055B BASE PAIRS SIT?</text>
          <rect x="18" y="36" width="12" height="22" fill="#22B58B" />
          <rect x="30" y="36" width="34" height="22" fill="#4599E8" />
          <rect x="64" y="36" width="182" height="22" fill="#E59A38" />
          <rect x="246" y="36" width="56" height="22" fill="#E06346" />
          <text x="24" y="75" fill="#22B58B" fontSize="7.5" fontFamily="JetBrains Mono">3.2%</text>
          <text x="64" y="75" fill="#4599E8" fontSize="7.5" fontFamily="JetBrains Mono">11.8%</text>
          <text x="148" y="75" textAnchor="middle" fill="#E59A38" fontSize="7.5" fontFamily="JetBrains Mono">65% Debated Repeats</text>
          <text x="274" y="75" textAnchor="middle" fill="#E06346" fontSize="7.5" fontFamily="JetBrains Mono">20% Unk</text>
        </>
      ));

    case 'nucleosome-wrap':
      return wrap('147 base pairs wrapping 1.65 turns around an 8-histone octamer spool', (
        <>
          <ellipse cx="95" cy="48" rx="34" ry="24" fill="#253E49" stroke="#F5F2EA" strokeWidth="1.5" />
          <path d="M22 48 L64 36 C95 26, 130 62, 130 48 L178 48" fill="none" stroke="#22B58B" strokeWidth="3.2" />
          <text x="245" y="42" textAnchor="middle" fill="#F5F2EA" fontSize="9.5" fontFamily="JetBrains Mono">147 bp DNA</text>
          <text x="245" y="57" textAnchor="middle" fill="#22B58B" fontSize="8.5" fontFamily="JetBrains Mono">1.65 turns / spool</text>
        </>
      ));

    case 'cohesin-loop':
      return wrap('Cohesin motor reeling 1 million bp into a 3D TAD loop', (
        <>
          <path d="M30 72 L120 72 C100 18, 220 18, 200 72 L290 72" fill="none" stroke="#4599E8" strokeWidth="3" />
          <ellipse cx="160" cy="70" rx="22" ry="9" fill="none" stroke="#E59A38" strokeWidth="3.5" />
          <circle cx="144" cy="34" r="9" fill="#22B58B" />
          <circle cx="176" cy="34" r="9" fill="#F5F2EA" />
          <text x="160" y="18" textAnchor="middle" fill="#22B58B" fontSize="8" fontFamily="JetBrains Mono">Enhancer ↔ Promoter (1 Mb apart)</text>
          <text x="160" y="88" textAnchor="middle" fill="#E59A38" fontSize="7.5" fontFamily="JetBrains Mono">Cohesin + CTCF Loop Anchor</text>
        </>
      ));

    case 'lactase-switch':
      return wrap('MCM6 Intron 13 rs4988235 C to T switch turning LCT ON in adults', (
        <>
          <rect x="20" y="34" width="90" height="24" rx="4" fill="#172A33" stroke="#E59A38" strokeWidth="1.4" />
          <text x="65" y="49" textAnchor="middle" fill="#E59A38" fontSize="8" fontFamily="JetBrains Mono">MCM6 -13910*T</text>
          <path d="M110 46 C150 18, 175 18, 205 46" fill="none" stroke="#22B58B" strokeWidth="2.2" strokeDasharray="4 3" />
          <rect x="206" y="34" width="94" height="24" rx="4" fill="#172A33" stroke="#22B58B" strokeWidth="1.5" />
          <text x="253" y="49" textAnchor="middle" fill="#22B58B" fontSize="8" fontFamily="JetBrains Mono">LCT Gene · ON</text>
          <text x="160" y="78" textAnchor="middle" fill="#F5F2EA" fontSize="8" fontFamily="JetBrains Mono">Binds OCT-1 · Zero LCT amino acids change!</text>
        </>
      ));

    case 'pol2-unzip':
      return wrap('RNA Polymerase II copying coding DNA into pre-mRNA', (
        <>
          <path d="M20 48 L80 48 C100 28, 140 28, 160 48 L295 48" fill="none" stroke="#4599E8" strokeWidth="2.5" />
          <path d="M20 52 L80 52 C100 72, 140 72, 160 52 L295 52" fill="none" stroke="#4599E8" strokeWidth="2.5" />
          <ellipse cx="120" cy="50" rx="26" ry="18" fill="#22B58B" opacity="0.88" />
          <path d="M124 52 C156 72, 200 76, 260 76" fill="none" stroke="#E59A38" strokeWidth="2.6" />
          <text x="120" y="22" textAnchor="middle" fill="#22B58B" fontSize="8" fontFamily="JetBrains Mono">RNA Pol II</text>
          <text x="225" y="70" fill="#E59A38" fontSize="8" fontFamily="JetBrains Mono">pre-mRNA (T→U)</text>
        </>
      ));

    case 'splice-lariat':
      return wrap('Spliceosome recognizing GT and AG borders to excise an intron lariat', (
        <>
          <rect x="20" y="44" width="76" height="20" rx="4" fill="#22B58B" />
          <text x="58" y="57" textAnchor="middle" fill="#0C161C" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">EXON 1</text>
          <path d="M96 54 C110 14, 210 14, 224 54" fill="none" stroke="#E06346" strokeWidth="2.8" strokeDasharray="4 3" />
          <text x="110" y="34" fill="#E59A38" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">GT</text>
          <text x="200" y="34" fill="#E59A38" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">AG</text>
          <text x="160" y="20" textAnchor="middle" fill="#E06346" fontSize="8" fontFamily="JetBrains Mono">Intron Lariat Excised</text>
          <rect x="224" y="44" width="76" height="20" rx="4" fill="#22B58B" />
          <text x="262" y="57" textAnchor="middle" fill="#0C161C" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">EXON 2</text>
        </>
      ));

    case 'ribosome-triplet':
      return wrap('Ribosome translating 3-letter mRNA codons into amino acid chain', (
        <>
          <line x1="20" y1="62" x2="300" y2="62" stroke="#4599E8" strokeWidth="3" />
          {[
            { x: 40, cod: 'AUG', aa: 'Met', col: '#22B58B' },
            { x: 110, cod: 'GUG', aa: 'Val', col: '#4599E8' },
            { x: 180, cod: 'GAG', aa: 'Glu', col: '#E59A38' },
            { x: 250, cod: 'AAG', aa: 'Lys', col: '#22B58B' },
          ].map((c) => (
            <g key={c.x}>
              <rect x={c.x - 16} y="50" width="44" height="16" rx="3" fill="#172A33" stroke="#4599E8" strokeWidth="1" />
              <text x={c.x + 6} y="61" textAnchor="middle" fill="#F5F2EA" fontSize="8.5" fontFamily="JetBrains Mono">{c.cod}</text>
              <circle cx={c.x + 6} cy="28" r="10" fill={c.col} />
              <text x={c.x + 6} y="31" textAnchor="middle" fill="#0C161C" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">{c.aa}</text>
            </g>
          ))}
        </>
      ));

    case 'sickle-polymer':
      return wrap('Single A>T swap GAG to GTG causes Glu6Val hemoglobin polymerization', (
        <>
          <rect x="16" y="22" width="84" height="52" rx="6" fill="#2B1915" stroke="#E06346" strokeWidth="1.4" />
          <text x="58" y="43" textAnchor="middle" fill="#E06346" fontSize="9" fontFamily="JetBrains Mono">GAG → GTG</text>
          <text x="58" y="59" textAnchor="middle" fill="#F5F2EA" fontSize="8" fontFamily="JetBrains Mono">Glu → Val</text>
          <path d="M104 48 L124 48" stroke="#E59A38" strokeWidth="2" />
          <rect x="128" y="22" width="86" height="52" rx="6" fill="#172A33" stroke="#E59A38" strokeWidth="1.4" />
          <text x="171" y="43" textAnchor="middle" fill="#E59A38" fontSize="8.5" fontFamily="JetBrains Mono">Sticky Val</text>
          <text x="171" y="59" textAnchor="middle" fill="#F5F2EA" fontSize="8" fontFamily="JetBrains Mono">Rigid Fiber</text>
          <path d="M218 48 L236 48" stroke="#E06346" strokeWidth="2" />
          <rect x="240" y="22" width="66" height="52" rx="6" fill="#2B1915" stroke="#E06346" strokeWidth="1.4" />
          <text x="273" y="44" textAnchor="middle" fill="#F5F2EA" fontSize="8.5" fontFamily="JetBrains Mono">Sickled</text>
          <text x="273" y="59" textAnchor="middle" fill="#E06346" fontSize="8" fontFamily="JetBrains Mono">Red Cell</text>
        </>
      ));

    case 'vus-cliff':
    default:
      return wrap('ClinVar 3.0M+ variants: 47% Verified, 6% Conflicting, 47% Uncertain VUS', (
        <>
          <text x="18" y="24" fill="#F5F2EA" fontSize="8.5" fontFamily="JetBrains Mono">CLINVAR HUMAN VARIANT REALITY (3.0M+)</text>
          <rect x="18" y="34" width="132" height="22" fill="#22B58B" />
          <rect x="150" y="34" width="18" height="22" fill="#E59A38" />
          <rect x="168" y="34" width="134" height="22" fill="#E06346" />
          <text x="84" y="49" textAnchor="middle" fill="#0C161C" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">47% VERIFIED</text>
          <text x="235" y="49" textAnchor="middle" fill="#0C161C" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">47% UNKNOWN VUS</text>
          <text x="160" y="77" textAnchor="middle" fill="#E06346" fontSize="8" fontFamily="JetBrains Mono">In BRCA1 alone: &gt;4,800 variants remain VUS</text>
        </>
      ));
  }
}
