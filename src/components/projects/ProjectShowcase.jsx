import { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { sound } from '../../utils/audio';
import { TIMING, EASING, SPRING, panelVariants } from '../../utils/motion';

/**
 * 1. CareOS Saathi: Real UI Showcase + Illustrative Rule Eligibility Simulation
 */
function CareOSShowcase({ project, compact = false }) {
  const reduced = useReducedMotion();
  const [mode, setMode] = useState('screens');
  const [shotIdx, setShotIdx] = useState(0);
  const [profileKey, setProfileKey] = useState('eligible');

  const gallery = project.gallery || [];
  const activeShot = gallery[shotIdx];

  const profiles = {
    eligible: {
      label: 'Meera Devi · Age 68 · BPL',
      status: 'ELIGIBLE_INDICATIVE',
      matched: ['Age >= 60 years (68)', 'State residency verified', 'Income below threshold'],
      missingDocs: [],
    },
    incomplete: {
      label: 'Ramesh Rao · Age 62 · Missing Doc',
      status: 'NEEDS_INFORMATION',
      matched: ['Age >= 60 years (62)', 'State residency verified'],
      missingDocs: ['Annual Income Certificate (OCR pending)'],
    },
  };
  const evalResult = profiles[profileKey];

  return (
    <div className="h-full flex flex-col justify-between gap-3 p-4 sm:p-5 bg-transparent">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-dim)]">
          {mode === 'screens' ? 'Verified UI Showcase' : 'Illustrative Rule Trace (eligibility_service.py)'}
        </span>
        <div className="inline-flex rounded-full border border-[var(--fg-line)] bg-[rgba(8,13,20,0.55)] p-0.5 font-mono text-[10px]">
          <button
            type="button"
            aria-pressed={mode === 'screens'}
            onClick={() => {
              sound.playClick();
              setMode('screens');
            }}
            className={`px-2.5 py-0.5 rounded-full transition-colors ${
              mode === 'screens'
                ? 'bg-[var(--fg)] text-[var(--bg)] font-medium'
                : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
            }`}
          >
            UI Screens
          </button>
          <button
            type="button"
            aria-pressed={mode === 'eligibility'}
            onClick={() => {
              sound.playClick();
              setMode('eligibility');
            }}
            className={`px-2.5 py-0.5 rounded-full transition-colors ${
              mode === 'eligibility'
                ? 'bg-[var(--fg)] text-[var(--bg)] font-medium'
                : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
            }`}
          >
            Rule Trace
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'screens' && activeShot ? (
          <motion.div
            key={`shot-${shotIdx}`}
            variants={panelVariants(reduced, 6)}
            initial="initial"
            animate="animate"
            exit="exit"
            className="space-y-2.5"
          >
            <div className={`overflow-hidden rounded-xl border border-[var(--fg-line)] bg-[var(--bg)] ${compact ? 'aspect-[16/9]' : 'h-52 sm:h-60'}`}>
              <img
                src={activeShot.src}
                alt={`CareOS Saathi — ${activeShot.label}`}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {gallery.map((g, i) => (
                <button
                  key={g.label}
                  type="button"
                  onClick={() => {
                    sound.playHover();
                    setShotIdx(i);
                  }}
                  className={`px-2.5 py-1 rounded-full font-mono text-[10px] border transition-colors ${
                    shotIdx === i
                      ? 'border-[var(--accent-cyan)]/60 bg-[var(--accent-cyan-soft)] text-[var(--fg)] font-medium'
                      : 'border-[var(--fg-line)] bg-[rgba(8,13,20,0.4)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`elig-${profileKey}`}
            variants={panelVariants(reduced, 6)}
            initial="initial"
            animate="animate"
            exit="exit"
            className="space-y-2.5 rounded-xl bg-[rgba(8,13,20,0.48)] border border-[var(--fg-line)] p-3 font-mono text-[11px]"
          >
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(profiles).map(([k, p]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setProfileKey(k);
                  }}
                  className={`px-2 py-1 rounded-md border text-[10px] transition-colors ${
                    profileKey === k
                      ? 'border-[var(--accent-secondary)] bg-[var(--accent-soft)] text-[var(--fg)]'
                      : 'border-[var(--fg-line)] text-[var(--fg-muted)]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between pt-1 border-t border-[var(--fg-line)]">
              <span className="text-[var(--fg-dim)]">result_status</span>
              <span className={evalResult.missingDocs.length ? 'text-[var(--accent-cyan)]' : 'text-[var(--status-active)]'}>
                {evalResult.status}
              </span>
            </div>
            <div className="space-y-1 text-[10px]">
              {evalResult.matched.map((r) => (
                <div key={r} className="text-[var(--status-active)]">+ matched: {r}</div>
              ))}
              {evalResult.missingDocs.map((d) => (
                <div key={d} className="text-[var(--accent-cyan)]">? missing_doc: {d}</div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * 2. Spastata: Interactive Quote-Span & Trust Verifier
 */
const SPASTATA_SAMPLE_TEXT =
  'Build a modern 5-page clinic website ASAP. Our team will supply all photos. Needs appointment booking.';

const SPASTATA_CLAIMS = [
  {
    id: 'pages',
    status: 'Confirmed',
    label: 'Site scope: 5-page clinic website',
    quote: '5-page clinic website',
    reason: 'Exact substring verified in client text (span 15..36).',
  },
  {
    id: 'content',
    status: 'Confirmed',
    label: 'Content owner: Client supplies photos',
    quote: 'Our team will supply all photos',
    reason: 'Explicit responsibility clause verified verbatim.',
  },
  {
    id: 'style',
    status: 'Unclear',
    label: 'Ambiguous design term: "modern"',
    quote: 'modern',
    reason: 'Subjective aesthetic adjective; requires visual references.',
  },
  {
    id: 'timeline',
    status: 'Unclear',
    label: 'Ambiguous urgency: "ASAP"',
    quote: 'ASAP',
    reason: 'No calendar date or milestone deadline specified.',
  },
  {
    id: 'done',
    status: 'Missing',
    label: 'Definition of done & launch owner',
    quote: null,
    reason: 'Not stated → marked "To be confirmed" + client question queued.',
  },
];

function SpastataShowcase() {
  const reduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState('pages');
  const active = SPASTATA_CLAIMS.find((c) => c.id === selectedId) || SPASTATA_CLAIMS[0];

  const highlightedText = useMemo(() => {
    if (!active.quote) return <span>{SPASTATA_SAMPLE_TEXT}</span>;
    const idx = SPASTATA_SAMPLE_TEXT.indexOf(active.quote);
    if (idx === -1) return <span>{SPASTATA_SAMPLE_TEXT}</span>;
    const before = SPASTATA_SAMPLE_TEXT.slice(0, idx);
    const match = SPASTATA_SAMPLE_TEXT.slice(idx, idx + active.quote.length);
    const after = SPASTATA_SAMPLE_TEXT.slice(idx + active.quote.length);
    return (
      <>
        <span>{before}</span>
        <mark className="rounded px-1.5 py-0.5 bg-[var(--accent-cyan-soft)] text-[var(--fg)] border border-[var(--accent-cyan)]/60">
          {match}
        </mark>
        <span>{after}</span>
      </>
    );
  }, [active]);

  return (
    <div className="h-full flex flex-col justify-between gap-3 p-4 sm:p-5 bg-transparent">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-dim)]">
          Quote-Span Verifier (quoteVerifier.ts)
        </span>
        <span className="font-mono text-[10px] text-[var(--accent-cyan)]">Interactive Check</span>
      </div>

      <div className="rounded-xl bg-[rgba(8,13,20,0.48)] border border-[var(--fg-line)] p-3.5 font-sans text-xs text-[var(--fg-muted)] leading-relaxed">
        <span className="block font-mono text-[9px] uppercase text-[var(--fg-dim)] mb-1">
          Original Client Request
        </span>
        {highlightedText}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {SPASTATA_CLAIMS.map((claim) => {
          const isActive = claim.id === selectedId;
          return (
            <button
              key={claim.id}
              type="button"
              onClick={() => {
                sound.playHover();
                setSelectedId(claim.id);
              }}
              className={`px-2 py-1 rounded-md font-mono text-[10px] border transition-colors ${
                isActive
                  ? 'border-[var(--accent-cyan)] bg-[var(--accent-cyan-soft)] text-[var(--fg)] font-semibold'
                  : 'border-[var(--fg-line)] bg-[var(--glass-01-bg)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              [{claim.status}] {claim.id}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
          transition={{ duration: reduced ? 0.01 : TIMING.micro }}
          className="rounded-lg glass-01 p-2.5 font-mono text-[11px] space-y-1"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[var(--fg)] font-medium truncate">{active.label}</span>
            <span
              className={
                active.status === 'Confirmed'
                  ? 'text-[var(--status-active)]'
                  : active.status === 'Unclear'
                    ? 'text-[var(--accent-secondary)]'
                    : 'text-[var(--accent-cyan)]'
              }
            >
              {active.status}
            </span>
          </div>
          <p className="text-[10px] text-[var(--fg-muted)]">{active.reason}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/**
 * 3. MiniLang: Compiler Pipeline & Authentic Output Renders
 */
const MINILANG_STAGES = [
  {
    id: 'source',
    label: 'Source (.ml)',
    output: `fn fact(n) {\n  if n <= 1 { return 1 }\n  return n * fact(n - 1)\n}\nprint fact(5)`,
  },
  {
    id: 'ast',
    label: 'AST Nodes',
    output: `FunctionDeclaration(name="fact", params=[n])\n └─ If(Binary(<=, Var(n), Literal(1)))\n     └─ Return(Literal(1))\n └─ Return(Binary(*, Var(n), Call(fact, n-1)))`,
  },
  {
    id: 'bytecode',
    label: 'Bytecode',
    output: `00: LOAD_LOCAL 0   // n\n01: PUSH_CONST 1\n02: LE\n03: JUMP_IF_FALSE 06\n04: PUSH_CONST 1\n05: RETURN\n... HALT`,
  },
  {
    id: 'vm',
    label: 'Stack VM',
    output: `CallFrame[fact(5)] -> fact(4) -> ... -> fact(1)\nOperand Stack unwind: 1 * 2 * 3 * 4 * 5\nstdout: 120   (depth <= MAX_CALL_STACK_DEPTH=1000)`,
  },
];

function MiniLangShowcase({ project, compact = false }) {
  const reduced = useReducedMotion();
  const [mode, setMode] = useState('pipeline');
  const [stageIdx, setStageIdx] = useState(0);
  const [imgIdx, setImgIdx] = useState(0);

  const gallery = project.gallery || [];
  const activeStage = MINILANG_STAGES[stageIdx];
  const activeImg = gallery[imgIdx];

  return (
    <div className="h-full flex flex-col justify-between gap-3 p-4 sm:p-5 bg-transparent">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-dim)]">
          {mode === 'pipeline' ? 'Compiler & Stack VM Stages' : 'Generated PNG Outputs'}
        </span>
        <div className="inline-flex rounded-full border border-[var(--fg-line)] bg-[rgba(8,13,20,0.55)] p-0.5 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setMode('pipeline');
            }}
            className={`px-2.5 py-0.5 rounded-full transition-colors ${
              mode === 'pipeline'
                ? 'bg-[var(--fg)] text-[var(--bg)] font-medium'
                : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
            }`}
          >
            VM Pipeline
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setMode('outputs');
            }}
            className={`px-2.5 py-0.5 rounded-full transition-colors ${
              mode === 'outputs'
                ? 'bg-[var(--fg)] text-[var(--bg)] font-medium'
                : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
            }`}
          >
            Plot/Turtle PNGs
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'pipeline' ? (
          <motion.div
            key={`ml-stage-${stageIdx}`}
            variants={panelVariants(reduced, 6)}
            initial="initial"
            animate="animate"
            exit="exit"
            className="space-y-2.5"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {MINILANG_STAGES.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    sound.playHover();
                    setStageIdx(idx);
                  }}
                  className={`py-1.5 px-1 rounded-md font-mono text-[10px] border transition-colors truncate ${
                    stageIdx === idx
                      ? 'border-[var(--accent-highlight)]/70 bg-[var(--accent-highlight-soft)] text-[var(--fg)] font-semibold'
                      : 'border-[var(--fg-line)] bg-[var(--glass-01-bg)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
            <pre className="rounded-lg glass-01 p-3 font-mono text-[11px] text-[var(--fg)] overflow-x-auto leading-relaxed">
              {activeStage.output}
            </pre>
          </motion.div>
        ) : (
          <motion.div
            key={`ml-img-${imgIdx}`}
            variants={panelVariants(reduced, 6)}
            initial="initial"
            animate="animate"
            exit="exit"
            className="space-y-2.5"
          >
            {activeImg && (
              <div className={`overflow-hidden rounded-lg border border-[var(--glass-border-strong)] bg-[var(--bg)] flex items-center justify-center p-2 ${compact ? 'aspect-[16/9]' : 'h-48 sm:h-56'}`}>
                <img
                  src={activeImg.src}
                  alt={activeImg.label}
                  loading="lazy"
                  className="max-h-full w-auto object-contain"
                />
              </div>
            )}
            <div className="flex flex-wrap gap-1.5">
              {gallery.map((g, i) => (
                <button
                  key={g.label}
                  type="button"
                  onClick={() => {
                    sound.playHover();
                    setImgIdx(i);
                  }}
                  className={`px-2 py-1 rounded-md font-mono text-[10px] border transition-colors ${
                    imgIdx === i
                      ? 'border-[var(--accent-highlight)]/70 bg-[var(--accent-highlight-soft)] text-[var(--fg)]'
                      : 'border-[var(--fg-line)] bg-[var(--glass-01-bg)] text-[var(--fg-muted)]'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * 4. KernelLab: Real CPU Scheduling Simulation (FCFS, SJF, Round Robin q=2)
 */
const SAMPLE_PROCESSES = [
  { id: 'P1', arrival: 0, burst: 5, tone: '#3A617A', textOnTone: '#F3F5F7' },
  { id: 'P2', arrival: 1, burst: 3, tone: 'var(--accent-cyan)', textOnTone: '#080D14' },
  { id: 'P3', arrival: 2, burst: 4, tone: 'var(--accent-highlight)', textOnTone: '#080D14' },
  { id: 'P4', arrival: 4, burst: 2, tone: 'var(--accent-secondary)', textOnTone: '#080D14' },
];

function computeSchedule(algo) {
  const procs = SAMPLE_PROCESSES.map((p) => ({ ...p, remaining: p.burst }));
  const blocks = [];
  const completion = {};
  let time = 0;

  if (algo === 'FCFS') {
    for (const p of [...procs].sort((a, b) => a.arrival - b.arrival)) {
      if (time < p.arrival) time = p.arrival;
      blocks.push({ id: p.id, start: time, end: time + p.burst, tone: p.tone, textOnTone: p.textOnTone });
      time += p.burst;
      completion[p.id] = time;
    }
  } else if (algo === 'SJF') {
    const remaining = [...procs];
    while (remaining.length > 0) {
      const avail = remaining.filter((p) => p.arrival <= time);
      if (avail.length === 0) {
        time = Math.min(...remaining.map((p) => p.arrival));
        continue;
      }
      avail.sort((a, b) => a.burst - b.burst || a.arrival - b.arrival);
      const chosen = avail[0];
      blocks.push({ id: chosen.id, start: time, end: time + chosen.burst, tone: chosen.tone, textOnTone: chosen.textOnTone });
      time += chosen.burst;
      completion[chosen.id] = time;
      remaining.splice(remaining.indexOf(chosen), 1);
    }
  } else {
    const q = 2;
    const queue = [];
    const enqueued = new Set();
    const sorted = [...procs].sort((a, b) => a.arrival - b.arrival);
    sorted.forEach((p) => {
      if (p.arrival <= time) {
        queue.push(p);
        enqueued.add(p.id);
      }
    });
    while (Object.keys(completion).length < procs.length) {
      if (queue.length === 0) {
        const next = sorted.find((p) => !enqueued.has(p.id));
        if (!next) break;
        time = next.arrival;
        queue.push(next);
        enqueued.add(next.id);
      }
      const cur = queue.shift();
      const run = Math.min(q, cur.remaining);
      blocks.push({ id: cur.id, start: time, end: time + run, tone: cur.tone, textOnTone: cur.textOnTone });
      time += run;
      cur.remaining -= run;
      sorted.forEach((p) => {
        if (p.arrival <= time && !enqueued.has(p.id)) {
          queue.push(p);
          enqueued.add(p.id);
        }
      });
      if (cur.remaining > 0) {
        queue.push(cur);
      } else {
        completion[cur.id] = time;
      }
    }
  }

  let totalWait = 0;
  let totalTurnaround = 0;
  for (const p of procs) {
    const tat = completion[p.id] - p.arrival;
    totalTurnaround += tat;
    totalWait += tat - p.burst;
  }
  return {
    blocks,
    totalTime: time,
    avgWait: (totalWait / procs.length).toFixed(2),
    avgTat: (totalTurnaround / procs.length).toFixed(2),
  };
}

function KernelLabShowcase() {
  const reduced = useReducedMotion();
  const [algo, setAlgo] = useState('RR');
  const result = useMemo(() => computeSchedule(algo), [algo]);

  return (
    <div className="h-full flex flex-col justify-between gap-3 p-4 sm:p-5 bg-transparent">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-dim)]">
          Live CPU Scheduler Simulation
        </span>
        <div className="inline-flex rounded-full border border-[var(--fg-line)] bg-[rgba(8,13,20,0.55)] p-0.5 font-mono text-[10px]">
          {[
            { id: 'FCFS', label: 'FCFS' },
            { id: 'SJF', label: 'SJF' },
            { id: 'RR', label: 'RR (q=2)' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                sound.playClick();
                setAlgo(opt.id);
              }}
              className={`px-2.5 py-0.5 rounded-full transition-colors ${
                algo === opt.id
                  ? 'bg-[var(--fg)] text-[var(--bg)] font-medium'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1.5 font-mono text-[10px]">
        {SAMPLE_PROCESSES.map((p) => (
          <div key={p.id} className="rounded-md glass-01 px-2 py-1.5">
            <span className="font-semibold text-[var(--fg)] block">{p.id}</span>
            <span className="text-[var(--fg-dim)]">A:{p.arrival} B:{p.burst}</span>
          </div>
        ))}
      </div>

      <div className="space-y-1.5 rounded-lg glass-01 p-3">
        <span className="font-mono text-[10px] text-[var(--fg-dim)] uppercase block">
          Gantt Execution Timeline (0 → {result.totalTime}t)
        </span>
        <div className="flex w-full h-9 rounded-md overflow-hidden border border-[var(--fg-line)]">
          {result.blocks.map((block, idx) => {
            const widthPct = ((block.end - block.start) / result.totalTime) * 100;
            return (
              <motion.div
                key={`${algo}-${block.id}-${block.start}`}
                initial={reduced ? { opacity: 1 } : { scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{
                  duration: reduced ? 0.01 : TIMING.ui,
                  delay: reduced ? 0 : idx * 0.045,
                  ease: EASING.editorial,
                }}
                style={{
                  width: `${widthPct}%`,
                  backgroundColor: block.tone,
                  color: block.textOnTone,
                  originX: 0,
                }}
                className="flex flex-col items-center justify-center border-r last:border-r-0 border-black/20 font-mono text-[10px] font-semibold"
                title={`${block.id}: t=${block.start}–${block.end}`}
              >
                <span>{block.id}</span>
                <span className="hidden sm:inline text-[8px] opacity-85">{block.start}–{block.end}</span>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
        <div className="rounded-lg glass-01 px-3 py-2 flex items-center justify-between">
          <span className="text-[var(--fg-dim)] text-[10px]">Avg Wait</span>
          <span className="text-[var(--accent-cyan)] font-semibold">{result.avgWait} u</span>
        </div>
        <div className="rounded-lg glass-01 px-3 py-2 flex items-center justify-between">
          <span className="text-[var(--fg-dim)] text-[10px]">Avg Turnaround</span>
          <span className="text-[var(--fg)] font-semibold">{result.avgTat} u</span>
        </div>
      </div>
    </div>
  );
}

/**
 * 5. PRISM: Evidence Integrity & Multi-Signal Verification Trace
 */
const PRISM_STAGES = [
  {
    id: 'hash',
    title: '01. Cryptographic Fingerprint',
    detail: 'SHA-256 + perceptual hash computed on upload; checks duplicate evidence across cases.',
    tag: 'Integrity Check',
  },
  {
    id: 'meta',
    title: '02. Temporal & EXIF Bounds',
    detail: 'Validates capture timestamp against project work-order window without conflating missing EXIF with fraud.',
    tag: 'Quality vs Anomaly',
  },
  {
    id: 'gis',
    title: '03. Geospatial GIS Boundary',
    detail: 'Compares submission coordinates against registered public-works site polygons.',
    tag: 'Spatial Signal',
  },
  {
    id: 'fusion',
    title: '04. Fusion & Audit Ledger',
    detail: 'Combines explainable signals into a Review Case; every human verdict writes an immutable AuditLog entry.',
    tag: 'Explainable Review',
  },
];

function PrismShowcase() {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const current = PRISM_STAGES[step];

  return (
    <div className="h-full flex flex-col justify-between gap-3 p-4 sm:p-5 bg-transparent">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-dim)]">
          Illustrative Verification Pipeline
        </span>
        <span className="font-mono text-[10px] text-[var(--accent-secondary)]">Team / Fork Addition</span>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        {PRISM_STAGES.map((st, idx) => (
          <button
            key={st.id}
            type="button"
            onClick={() => {
              sound.playHover();
              setStep(idx);
            }}
            className={`text-left px-2.5 py-2 rounded-md border font-mono text-[10px] transition-colors ${
              step === idx
                ? 'border-[var(--accent-secondary)] bg-[var(--accent-soft)] text-[var(--fg)] font-semibold'
                : 'border-[var(--fg-line)] bg-[var(--glass-01-bg)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
            }`}
          >
            {st.title}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
          transition={{ duration: reduced ? 0.01 : TIMING.micro }}
          className="rounded-lg glass-01 p-3 font-mono text-[11px] space-y-1.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-[var(--fg)] font-semibold">{current.title}</span>
            <span className="text-[10px] text-[var(--status-active)]">{current.tag}</span>
          </div>
          <p className="font-sans text-xs text-[var(--fg-muted)] leading-relaxed">{current.detail}</p>
        </motion.div>
      </AnimatePresence>

      <div className="h-1.5 w-full rounded-full bg-[var(--bg)]/80 overflow-hidden border border-[var(--fg-line)]">
        <motion.div
          className="h-full"
          style={{
            background: 'linear-gradient(90deg, var(--accent), var(--accent-cyan))',
          }}
          animate={{ width: `${((step + 1) / PRISM_STAGES.length) * 100}%` }}
          transition={SPRING.layout}
        />
      </div>
    </div>
  );
}

export default function ProjectShowcase({ project, compact = false }) {
  switch (project.id) {
    case 'careos-saathi':
      return <CareOSShowcase project={project} compact={compact} />;
    case 'spastata':
      return <SpastataShowcase />;
    case 'minilang':
      return <MiniLangShowcase project={project} compact={compact} />;
    case 'kernel-lab':
      return <KernelLabShowcase />;
    case 'prism':
      return <PrismShowcase />;
    default:
      return null;
  }
}
