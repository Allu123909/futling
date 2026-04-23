import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import type { RuleChange } from '../../types';

// ── Single change card ────────────────────────────────────────

function ChangeCard({ change }: { change: RuleChange }) {
  const [expanded, setExpanded] = useState(false);

  const config = {
    added:    { emoji: '✅', label: 'Lisätty',   border: 'border-green-400 dark:border-green-600',  bg: 'bg-green-50 dark:bg-green-950/30',  badge: 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' },
    modified: { emoji: '✏️', label: 'Muutettu',  border: 'border-amber-400 dark:border-amber-600',  bg: 'bg-amber-50 dark:bg-amber-950/30',  badge: 'bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300' },
    removed:  { emoji: '🗑️', label: 'Poistettu', border: 'border-red-400 dark:border-red-600',      bg: 'bg-red-50 dark:bg-red-950/20',      badge: 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300' },
  }[change.type];

  const hasDetail = !!(change.oldText || change.newText);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border-2 ${config.border} ${config.bg} overflow-hidden`}
    >
      {/* Header row */}
      <button
        onClick={() => hasDetail && setExpanded(e => !e)}
        className="w-full flex items-start gap-3 p-4 text-left"
      >
        <span className="text-xl flex-shrink-0">{config.emoji}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className={`text-xs font-black px-2 py-0.5 rounded-full ${config.badge}`}>
              {config.label}
            </span>
          </div>
          <h3 className="text-sm font-bold text-gray-900 dark:text-white leading-snug">
            {change.heading}
          </h3>
        </div>
        {hasDetail && (
          <span className={`text-gray-400 transition-transform flex-shrink-0 mt-0.5 ${expanded ? 'rotate-90' : ''}`}>›</span>
        )}
      </button>

      {/* Expandable detail */}
      <AnimatePresence>
        {expanded && hasDetail && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-3">
              {change.oldText && (
                <div>
                  <p className="text-xs font-bold text-red-600 dark:text-red-400 mb-1">Aikaisemmin:</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed bg-white/60 dark:bg-gray-800/60 rounded-xl p-3 line-clamp-6">
                    {change.oldText.slice(0, 400)}{change.oldText.length > 400 ? '…' : ''}
                  </p>
                </div>
              )}
              {change.newText && (
                <div>
                  <p className="text-xs font-bold text-green-600 dark:text-green-400 mb-1">Nyt:</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed bg-white/60 dark:bg-gray-800/60 rounded-xl p-3 line-clamp-6">
                    {change.newText.slice(0, 400)}{change.newText.length > 400 ? '…' : ''}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Main page ─────────────────────────────────────────────────

export default function ChangesPage() {
  const navigate = useNavigate();
  const { contentVersion } = useStore();

  const changes = contentVersion?.detectedChanges ?? [];
  const added    = changes.filter(c => c.type === 'added');
  const modified = changes.filter(c => c.type === 'modified');
  const removed  = changes.filter(c => c.type === 'removed');

  return (
    <div className="max-w-lg mx-auto px-4 py-6 pb-28 space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white">🆕 Sääntömuutokset</h1>
        {contentVersion ? (
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Versio <strong className="text-gray-700 dark:text-gray-300">{contentVersion.version}</strong>
            {' '}– ladattu {new Date(contentVersion.uploadedAt).toLocaleDateString('fi-FI')}
          </p>
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Ei aktiivista sääntökirjaa
          </p>
        )}
      </div>

      {/* Practice CTA */}
      <motion.button
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={() => navigate('/lesson/l18-1')}
        className="w-full card p-4 text-left border-2 border-purple-300 dark:border-purple-700
                   hover:bg-purple-50 dark:hover:bg-purple-950/30 transition-all"
      >
        <div className="flex items-center gap-4">
          <span className="text-3xl">📋</span>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-purple-600 dark:text-purple-400 font-bold uppercase tracking-wide">
              Harjoittele
            </p>
            <h3 className="font-black text-gray-900 dark:text-white">Sääntömuutoskysymykset</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">IFAB 2024–25 • 12 kysymystä</p>
          </div>
          <span className="text-purple-600 dark:text-purple-400 text-xl">→</span>
        </div>
      </motion.button>

      {/* No content version */}
      {!contentVersion && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card p-6 text-center"
        >
          <div className="text-4xl mb-3">📄</div>
          <h3 className="font-black text-gray-900 dark:text-white mb-1">Ei sääntökirjaa ladattu</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Lataa IFAB:n sääntökirja admin-paneelissa. Sovellus vertaa automaattisesti uuden version edelliseen ja listaa muutokset tähän.
          </p>
          <button
            onClick={() => navigate('/admin')}
            className="btn-primary"
          >
            Siirry admin-paneeliin →
          </button>
        </motion.div>
      )}

      {/* Has content version but no changes (first upload) */}
      {contentVersion && changes.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card p-5 text-center"
        >
          <div className="text-3xl mb-2">🔍</div>
          <h3 className="font-bold text-gray-900 dark:text-white mb-1">Ei tunnistettuja muutoksia</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {contentVersion.rawSections?.length
              ? 'Sääntöjä vertaillaan seuraavaa versiota ladattaessa. Muutokset näkyvät tässä automaattisesti.'
              : 'Tämä oli ensimmäinen ladattu versio – ei aikaisempaa versiota vertailua varten.'
            }
          </p>
        </motion.div>
      )}

      {/* Changes list */}
      {changes.length > 0 && (
        <div className="space-y-4">
          {/* Summary */}
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: 'Lisätty',   count: added.length,    emoji: '✅', color: 'text-green-600 dark:text-green-400' },
              { label: 'Muutettu',  count: modified.length, emoji: '✏️', color: 'text-amber-600 dark:text-amber-400' },
              { label: 'Poistettu', count: removed.length,  emoji: '🗑️', color: 'text-red-600 dark:text-red-400' },
            ].map(({ label, count, emoji, color }) => (
              <div key={label} className="card p-3">
                <div className="text-xl mb-0.5">{emoji}</div>
                <div className={`font-black text-xl ${color}`}>{count}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{label}</div>
              </div>
            ))}
          </div>

          {/* Modified first (most important) */}
          {modified.length > 0 && (
            <div>
              <h2 className="font-black text-gray-700 dark:text-gray-300 text-sm uppercase tracking-wide mb-2">
                ✏️ Muutetut säännöt ({modified.length})
              </h2>
              <div className="space-y-2">
                {modified.map(c => <ChangeCard key={c.id} change={c} />)}
              </div>
            </div>
          )}

          {added.length > 0 && (
            <div>
              <h2 className="font-black text-gray-700 dark:text-gray-300 text-sm uppercase tracking-wide mb-2">
                ✅ Lisätyt säännöt ({added.length})
              </h2>
              <div className="space-y-2">
                {added.map(c => <ChangeCard key={c.id} change={c} />)}
              </div>
            </div>
          )}

          {removed.length > 0 && (
            <div>
              <h2 className="font-black text-gray-700 dark:text-gray-300 text-sm uppercase tracking-wide mb-2">
                🗑️ Poistetut säännöt ({removed.length})
              </h2>
              <div className="space-y-2">
                {removed.map(c => <ChangeCard key={c.id} change={c} />)}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
