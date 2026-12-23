import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FiExternalLink } from 'react-icons/fi';
import { heroArchitectures } from '../../data/projects';
import { sound } from '../../utils/audio';
import { panelVariants, SPRING, TIMING, EASING } from '../../utils/motion';

const TAB_KEYS = ['careos', 'spastata', 'kernel', 'minilang'];

export default function ArchitectureInspector() {
  const reduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState('careos');
  const [activeStage, setActiveStage] = useState(0);
  const [autoTrace, setAutoTrace] = useState(true);
  const tabRefs = useRef([]);

  const currentDemo = heroArchitectures[activeTab];
  const stageCount = currentDemo.pipeline.length;

  const handleSelectTab = (key) => {
    sound.playClick();
    setActiveTab(key);
    setActiveStage(0);
  };

  const handleTabKeyDown = (e, index) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIdx =
      e.key === 'ArrowRight'
        ? (index + 1) % TAB_KEYS.length
        : (index - 1 + TAB_KEYS.length) % TAB_KEYS.length;
    const nextKey = TAB_KEYS[nextIdx];
    handleSelectTab(nextKey);
    tabRefs.current[nextIdx]?.focus();
  };

  useEffect(() => {
    if (!autoTrace || reduced) return;
    const id = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % stageCount);
    }, 2600);
    return () => window.clearInterval(id);
  }, [autoTrace, reduced, stageCount, activeTab]);

  const selectedNode = currentDemo.pipeline[activeStage] || currentDemo.pipeline[0];

  return (
    <div className="relative pt-4 border-t border-[rgba(226,236,245,0.12)]">
      {/* Localized edge-feathered atmospheric scrim (no rectangular container or hard border) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -inset-y-3 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 96% 92% at 52% 58%, rgba(8, 13, 20, 0.56) 0%, rgba(8, 13, 20, 0.28) 65%, transparent 100%)',
        }}
      />

      {/* Quiet Instrumentation Header + Trace Toggle */}
      <div className="flex items-center justify-between gap-3 mb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#6EC4D8] shrink-0"
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8BA0B2] truncate">
            Architecture Trace
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            sound.playClick();
            setAutoTrace((prev) => !prev);
          }}
          aria-pressed={autoTrace && !reduced}
          title={autoTrace ? 'Pause stage trace' : 'Resume stage trace'}
          className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[#8BA0B2] hover:text-[#F3F5F7] transition-colors rounded px-1 py-0.5 shrink-0"
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              autoTrace && !reduced ? 'bg-[#6EC4D8]' : 'bg-[#7B8FA1]/50'
            }`}
          />
          <span>{autoTrace && !reduced ? 'Tracing' : 'Paused'}</span>
        </button>
      </div>

      {/* Minimal Typographic Project Navigation (no boxed tabs or pills) */}
      <div
        role="tablist"
        aria-label="Verified system architectures"
        className="flex flex-wrap items-center gap-y-1 pb-2.5 mb-3 border-b border-[rgba(226,236,245,0.12)] font-mono text-[11px]"
      >
        {TAB_KEYS.map((key, idx) => {
          const item = heroArchitectures[key];
          const isActive = activeTab === key;
          return (
            <div key={key} className="inline-flex items-center">
              {idx > 0 && (
                <span aria-hidden="true" className="mx-2 text-[rgba(226,236,245,0.2)] select-none">
                  /
                </span>
              )}
              <button
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`arch-tab-${key}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`arch-panel-${key}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => handleSelectTab(key)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative pb-1 transition-colors rounded-sm ${
                  isActive
                    ? 'text-[#F3F5F7] font-medium'
                    : 'text-[#8BA0B2] hover:text-[#D8E4EE]'
                }`}
              >
                <span>{item.tabLabel}</span>
                {isActive && (
                  <motion.span
                    layoutId="hero-inspector-underline"
                    transition={SPRING.layout}
                    className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#6EC4D8]"
                  />
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Active Architecture Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          id={`arch-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`arch-tab-${activeTab}`}
          variants={panelVariants(reduced, 4)}
          initial="initial"
          animate="animate"
          exit="exit"
          className="space-y-3"
        >
          {/* Unboxed Title & Quiet Status Line */}
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h2 className="font-sans text-[15px] sm:text-base font-light tracking-[-0.01em] text-[#F3F5F7] min-w-0">
                {currentDemo.title}
              </h2>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#B4C2CE] shrink-0">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#6EC4D8]" />
                <span>{currentDemo.status}</span>
              </span>
            </div>
            <p className="font-mono text-[10.5px] text-[#8BA0B2] truncate">
              {currentDemo.badge}
            </p>
          </div>

          {/* Unboxed Vertical Pipeline Timeline */}
          <div className="relative pl-5 space-y-0.5">
            <div className="flex items-center justify-between mb-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#8BA0B2]">
              <span>Pipeline Sequence</span>
              <span className="text-[#D8E4EE] tabular-nums">
                0{activeStage + 1} / 0{stageCount}
              </span>
            </div>

            {/* Thin vertical connector rail */}
            <div className="relative">
              <div
                className="absolute -left-[14px] top-2.5 bottom-2.5 w-[1px] bg-[rgba(226,236,245,0.14)]"
                aria-hidden="true"
              >
                <motion.div
                  className="w-full origin-top"
                  style={{
                    background: 'linear-gradient(180deg, #4E7A96 0%, #6EC4D8 100%)',
                  }}
                  initial={false}
                  animate={{
                    height: `${((activeStage + 1) / stageCount) * 100}%`,
                  }}
                  transition={reduced ? { duration: 0.01 } : { duration: TIMING.ui, ease: EASING.editorial }}
                />
              </div>

              <div className="space-y-0.5">
                {currentDemo.pipeline.map((item, idx) => {
                  const isStageActive = idx === activeStage;
                  const isCompleted = idx < activeStage;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      aria-pressed={isStageActive}
                      onClick={() => {
                        sound.playHover();
                        setAutoTrace(false);
                        setActiveStage(idx);
                      }}
                      className={`relative w-full text-left flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-3 py-1.5 px-2 -mx-1 rounded transition-colors font-mono ${
                        isStageActive
                          ? 'bg-gradient-to-r from-[rgba(78,122,150,0.18)] via-[rgba(78,122,150,0.06)] to-transparent'
                          : 'hover:bg-[rgba(226,236,245,0.03)]'
                      }`}
                    >
                      {/* Stage node indicator: completed (#4E7A96), active (#6EC4D8), pending (hollow) */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[13.5px] top-3 sm:top-1/2 sm:-translate-y-1/2 h-[7px] w-[7px] rounded-full transition-all ${
                          isStageActive
                            ? 'bg-[#6EC4D8] ring-[3px] ring-[rgba(110,196,216,0.18)]'
                            : isCompleted
                              ? 'bg-[#4E7A96]'
                              : 'bg-[#080D14] border border-[rgba(226,236,245,0.32)]'
                        }`}
                      />

                      <span
                        className={`text-[11px] shrink-0 transition-colors ${
                          isStageActive
                            ? 'text-[#6EC4D8] font-medium'
                            : isCompleted
                              ? 'text-[#B4C2CE]'
                              : 'text-[#8BA0B2]'
                        }`}
                      >
                        {item.step}
                      </span>

                      <span
                        className={`text-[10.5px] sm:text-right sm:truncate transition-colors ${
                          isStageActive
                            ? 'text-[#F3F5F7]'
                            : isCompleted
                              ? 'text-[#B4C2CE]'
                              : 'text-[#8BA0B2]'
                        }`}
                      >
                        {item.detail}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Unboxed Active Stage Telemetry Readout */}
          <div className="pt-2.5 border-t border-[rgba(226,236,245,0.12)] font-mono text-[10.5px] space-y-1">
            <motion.div
              key={`${activeTab}-${activeStage}`}
              initial={reduced ? { opacity: 1 } : { opacity: 0.45, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0.01 : TIMING.micro }}
              className="space-y-1"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[9.5px] uppercase tracking-[0.12em] text-[#8BA0B2] shrink-0">
                  module
                </span>
                <span className="text-[#D8E4EE] truncate">{selectedNode.file}</span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[9.5px] uppercase tracking-[0.12em] text-[#8BA0B2] shrink-0">
                  contract
                </span>
                <span className="text-[#B4C2CE] truncate">{selectedNode.contract}</span>
              </div>
            </motion.div>
          </div>

          {/* Quiet Technical Metadata & Links Footer */}
          <div className="pt-2.5 border-t border-[rgba(226,236,245,0.12)] flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px]">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 min-w-0 text-[#8BA0B2]">
              {currentDemo.metrics.slice(0, 2).map((m, idx) => (
                <span key={m.label} className="inline-flex items-center gap-1 truncate">
                  {idx > 0 && <span aria-hidden="true" className="text-[rgba(226,236,245,0.22)] mr-1">·</span>}
                  <span>{m.label}:</span>
                  <span className="text-[#B4C2CE]">{m.value}</span>
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {currentDemo.demoUrl && (
                <a
                  href={currentDemo.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sound.playClick()}
                  className="text-[#B4C2CE] hover:text-[#6EC4D8] inline-flex items-center gap-1 transition-colors"
                >
                  <span>Live</span>
                  <FiExternalLink size={10} />
                </a>
              )}
              <a
                href={currentDemo.repoUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick()}
                className="text-[#D8E4EE] hover:text-[#6EC4D8] inline-flex items-center gap-1 transition-colors"
              >
                <span>Source ↗</span>
              </a>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
