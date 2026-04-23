import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ChevronDown, BookOpen, List } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { LAWS, LESSONS } from '../../data/laws';

// ── Types ─────────────────────────────────────────────────────

interface BookSection {
  id: string;
  heading: string;
  body: string;
  lawNumber?: number;
  emoji?: string;
  groupLabel?: string; // e.g. "Sääntö 1"
}

type BodySegment =
  | { kind: 'h2'; text: string }
  | { kind: 'p'; text: string }
  | { kind: 'li'; text: string }
  | { kind: 'gap' };

// ── Body parser ───────────────────────────────────────────────

function parseBody(body: string): BodySegment[] {
  const result: BodySegment[] = [];
  // Split on double (or more) newlines = paragraph break
  const paragraphs = body.split(/\n\n+/);

  for (let pi = 0; pi < paragraphs.length; pi++) {
    const para = paragraphs[pi];
    if (!para.trim()) continue;

    const lines = para.split('\n').map(l => l.trim()).filter(Boolean);

    for (const line of lines) {
      if (/^§\s+/.test(line)) {
        result.push({ kind: 'h2', text: line.replace(/^§\s+/, '') });
      } else if (/^[•\-–]\s/.test(line)) {
        result.push({ kind: 'li', text: line.replace(/^[•\-–]\s+/, '') });
      } else {
        result.push({ kind: 'p', text: line });
      }
    }

    // Add visual gap between paragraphs (not after last one)
    if (pi < paragraphs.length - 1) {
      result.push({ kind: 'gap' });
    }
  }

  return result;
}

// ── Text highlighter ──────────────────────────────────────────

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query) return <>{text}</>;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <mark
            key={i}
            className="bg-yellow-300 dark:bg-yellow-500/70 text-gray-900 rounded-sm px-0.5"
          >
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </>
  );
}

// ── Section body renderer ─────────────────────────────────────

function SectionBody({ body, query }: { body: string; query: string }) {
  const segments = useMemo(() => parseBody(body), [body]);

  return (
    <div className="px-5 pb-6 pt-4 border-t border-gray-100 dark:border-gray-800">
      {segments.map((seg, i) => {
        if (seg.kind === 'gap') {
          return <div key={i} className="h-3" />;
        }
        if (seg.kind === 'h2') {
          return (
            <div
              key={i}
              className="flex items-start gap-2 mt-5 mb-2 first:mt-0"
            >
              <div className="w-1 flex-shrink-0 self-stretch bg-primary-500 rounded-full mt-0.5" />
              <h4 className="text-sm font-black text-gray-800 dark:text-gray-100 leading-snug">
                <Highlight text={seg.text} query={query} />
              </h4>
            </div>
          );
        }
        if (seg.kind === 'li') {
          return (
            <div key={i} className="flex items-start gap-2 mb-1.5 ml-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-400 flex-shrink-0" />
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                <Highlight text={seg.text} query={query} />
              </p>
            </div>
          );
        }
        // 'p'
        return (
          <p
            key={i}
            className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-1.5"
          >
            <Highlight text={seg.text} query={query} />
          </p>
        );
      })}
    </div>
  );
}

// ── Section card ──────────────────────────────────────────────

interface SectionCardProps {
  section: BookSection;
  query: string;
  isOpen: boolean;
  onToggle: () => void;
  cardRef: (el: HTMLDivElement | null) => void;
}

function SectionCard({ section, query, isOpen, onToggle, cardRef }: SectionCardProps) {
  return (
    <div
      ref={cardRef}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm
                 border border-gray-100 dark:border-gray-700 overflow-hidden
                 scroll-mt-44"
    >
      {/* Header button */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-gray-50
                   dark:hover:bg-gray-750 transition-colors"
      >
        {/* Law number badge */}
        {section.lawNumber !== undefined ? (
          <span
            className="flex-shrink-0 w-9 h-9 rounded-xl
                       bg-primary-100 dark:bg-primary-900/60
                       flex items-center justify-center
                       text-sm font-black text-primary-700 dark:text-primary-300"
          >
            {section.lawNumber}
          </span>
        ) : section.emoji ? (
          <span className="flex-shrink-0 text-2xl leading-none">{section.emoji}</span>
        ) : (
          <span
            className="flex-shrink-0 w-9 h-9 rounded-xl bg-gray-100 dark:bg-gray-700
                       flex items-center justify-center"
          >
            <BookOpen size={16} className="text-gray-400" />
          </span>
        )}

        {/* Title */}
        <div className="flex-1 min-w-0">
          {section.groupLabel && (
            <p className="text-[10px] font-bold text-primary-500 dark:text-primary-400 uppercase tracking-wide mb-0.5">
              {section.groupLabel}
            </p>
          )}
          <h3 className="font-bold text-gray-900 dark:text-white text-sm leading-snug">
            <Highlight text={section.heading} query={query} />
          </h3>
        </div>

        {/* Chevron */}
        <ChevronDown
          size={18}
          className={`text-gray-400 flex-shrink-0 transition-transform duration-200
                      ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Collapsible body */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            {section.body ? (
              <SectionBody body={section.body} query={query} />
            ) : (
              <div className="px-5 pb-5 pt-3 border-t border-gray-100 dark:border-gray-800">
                <p className="text-sm text-gray-400 italic">Ei sisältöä tässä osiossa.</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Table of Contents ─────────────────────────────────────────

function TableOfContents({
  sections,
  onSelect,
  onClose,
}: {
  sections: BookSection[];
  onSelect: (id: string) => void;
  onClose: () => void;
}) {
  return (
    <motion.div
      key="toc"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.18 }}
      className="mx-4 mb-2 bg-white dark:bg-gray-800 rounded-2xl shadow-lg
                 border border-gray-100 dark:border-gray-700 overflow-hidden"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b
                      border-gray-100 dark:border-gray-700">
        <span className="font-black text-sm text-gray-900 dark:text-white">
          Sisällysluettelo
        </span>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
          aria-label="Sulje sisällysluettelo"
        >
          <X size={16} />
        </button>
      </div>

      <div className="overflow-y-auto max-h-72 divide-y divide-gray-50 dark:divide-gray-700/50">
        {sections.map(s => (
          <button
            key={s.id}
            onClick={() => onSelect(s.id)}
            className="w-full text-left flex items-center gap-3 px-4 py-2.5
                       hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
          >
            {s.lawNumber !== undefined ? (
              <span
                className="flex-shrink-0 w-7 h-7 rounded-lg text-xs font-black
                           bg-primary-100 dark:bg-primary-900/60
                           text-primary-700 dark:text-primary-300
                           flex items-center justify-center"
              >
                {s.lawNumber}
              </span>
            ) : s.emoji ? (
              <span className="flex-shrink-0 text-base leading-none">{s.emoji}</span>
            ) : (
              <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-gray-100 dark:bg-gray-700
                               flex items-center justify-center">
                <BookOpen size={12} className="text-gray-400" />
              </span>
            )}
            <div className="min-w-0">
              {s.groupLabel && (
                <p className="text-[9px] font-bold text-primary-500 uppercase tracking-wide">
                  {s.groupLabel}
                </p>
              )}
              <p className="text-sm text-gray-800 dark:text-gray-200 leading-snug truncate">
                {s.heading}
              </p>
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  );
}

// ── Main page ─────────────────────────────────────────────────

export default function RulebookPage() {
  const { contentVersion } = useStore();

  const [query, setQuery] = useState('');
  const [openSections, setOpenSections] = useState<Set<string>>(new Set());
  const [showToc, setShowToc] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Build section list ──────────────────────────────────────
  const allSections = useMemo<BookSection[]>(() => {
    if (contentVersion?.rawSections?.length) {
      return contentVersion.rawSections.map((s, i) => ({
        id: `pdf-${i}`,
        heading: s.heading,
        body: s.body,
      }));
    }
    // Fallback: build from hardcoded lessons grouped by law
    return LAWS.filter(l => !l.hidden).flatMap(law => {
      const lessons = LESSONS.filter(l => l.lawId === law.id);
      return lessons.map(lesson => ({
        id: lesson.id,
        heading: lesson.title,
        body: lesson.ruleText,
        lawNumber: law.number,
        emoji: lesson.emoji,
        groupLabel: `Sääntö ${law.number}`,
      }));
    });
  }, [contentVersion]);

  // ── Filter by query ─────────────────────────────────────────
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allSections;
    return allSections.filter(
      s =>
        s.heading.toLowerCase().includes(q) ||
        s.body.toLowerCase().includes(q)
    );
  }, [allSections, query]);

  const hasQuery = query.trim().length > 0;

  // ── Auto-expand + scroll to first match on search ──────────
  useEffect(() => {
    if (!hasQuery) {
      setOpenSections(new Set());
      return;
    }

    // Open all matching sections
    setOpenSections(new Set(filtered.map(s => s.id)));

    // Scroll to the first match after the expand animation starts
    if (scrollTimer.current) clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => {
      const firstId = filtered[0]?.id;
      if (firstId && sectionRefs.current[firstId]) {
        sectionRefs.current[firstId]!.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }, 180);

    return () => {
      if (scrollTimer.current) clearTimeout(scrollTimer.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]); // intentionally only on query, not filtered

  // ── TOC navigation ──────────────────────────────────────────
  const scrollToSection = useCallback((id: string) => {
    setOpenSections(prev => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    setShowToc(false);

    setTimeout(() => {
      sectionRefs.current[id]?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 60);
  }, []);

  const toggleSection = useCallback((id: string) => {
    setOpenSections(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const clearQuery = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  // ── Render ──────────────────────────────────────────────────
  return (
    <div className="max-w-lg mx-auto pb-28">

      {/* ── Sticky header ── */}
      <div
        className="sticky top-0 z-20 bg-gray-50/95 dark:bg-gray-950/95
                   backdrop-blur-sm px-4 pt-5 pb-3 space-y-2.5"
      >
        {/* Title row */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-2">
            📖 Sääntökirja
          </h1>

          <div className="flex items-center gap-2">
            {contentVersion ? (
              <span
                className="text-xs text-primary-600 dark:text-primary-400 font-bold
                           bg-primary-50 dark:bg-primary-950 px-2 py-1 rounded-lg"
              >
                {contentVersion.version}
              </span>
            ) : (
              <span className="text-xs text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-lg">
                Perussisältö
              </span>
            )}

            {/* TOC toggle */}
            <button
              onClick={() => setShowToc(o => !o)}
              aria-label="Sisällysluettelo"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold
                          transition-colors
                          ${showToc
                            ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                          }`}
            >
              <List size={14} />
              Sisällys
            </button>
          </div>
        </div>

        {/* Search bar */}
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Hae sääntöä… esim. 'paitsio', 'käsipeli'"
            className="w-full pl-10 pr-10 py-2.5 rounded-2xl
                       border-2 border-gray-200 dark:border-gray-700
                       bg-white dark:bg-gray-800
                       text-sm text-gray-900 dark:text-white
                       placeholder:text-gray-400
                       focus:border-primary-400 focus:outline-none
                       transition-colors"
          />
          {hasQuery && (
            <button
              onClick={clearQuery}
              className="absolute right-3 top-1/2 -translate-y-1/2
                         text-gray-400 hover:text-gray-700 dark:hover:text-gray-200
                         transition-colors"
              aria-label="Tyhjennä haku"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Status row */}
        <div className="flex items-center justify-between text-xs text-gray-400 pb-0.5">
          {hasQuery ? (
            <span>
              {filtered.length === 0
                ? 'Ei tuloksia'
                : `${filtered.length} osio${filtered.length !== 1 ? 'ta' : ''} löytyi`}
            </span>
          ) : (
            <span>{allSections.length} osiota yhteensä</span>
          )}

          {!contentVersion?.rawSections?.length && (
            <span className="text-amber-500 font-semibold">
              Lataa PDF admin-paneelissa →
            </span>
          )}
        </div>
      </div>

      {/* ── Table of Contents (dropdown) ── */}
      <AnimatePresence>
        {showToc && !hasQuery && (
          <TableOfContents
            sections={allSections}
            onSelect={scrollToSection}
            onClose={() => setShowToc(false)}
          />
        )}
      </AnimatePresence>

      {/* ── Section list ── */}
      <div className="px-4 space-y-2 pt-1">

        {/* Empty search state */}
        {hasQuery && filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <p className="text-4xl mb-3">🔍</p>
            <p className="font-black text-gray-900 dark:text-white">
              Ei tuloksia haulle "{query}"
            </p>
            <p className="text-sm text-gray-400 mt-1">
              Kokeile eri hakusanaa tai tarkista kirjoitusasu
            </p>
            <button
              onClick={clearQuery}
              className="mt-4 text-sm text-primary-600 dark:text-primary-400 font-semibold
                         underline underline-offset-2"
            >
              Tyhjennä haku
            </button>
          </motion.div>
        )}

        {/* Section cards */}
        {filtered.map(section => (
          <SectionCard
            key={section.id}
            section={section}
            query={hasQuery ? query.trim() : ''}
            isOpen={openSections.has(section.id)}
            onToggle={() => toggleSection(section.id)}
            cardRef={el => { sectionRefs.current[section.id] = el; }}
          />
        ))}

        {/* "No PDF" call-to-action */}
        {!contentVersion?.rawSections?.length && !hasQuery && (
          <div className="mt-4 p-4 rounded-2xl bg-amber-50 dark:bg-amber-900/20
                          border border-amber-200 dark:border-amber-800">
            <p className="text-sm font-bold text-amber-800 dark:text-amber-300 mb-1">
              📎 Käytössä on perussisältö
            </p>
            <p className="text-xs text-amber-600 dark:text-amber-400">
              Lataa IFAB:n virallinen PDF admin-paneelissa saadaksesi täydellisen
              sääntökirjan ja automaattisen sääntövertailun.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
