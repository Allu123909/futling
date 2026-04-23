import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { parsePdfFile } from '../../utils/pdfParser';
import { compareRuleSections } from '../../utils/ruleComparison';
import Badge from '../../components/ui/Badge';
import { LAWS, LESSONS } from '../../data/laws';
import { QUESTIONS } from '../../data/questions';
import type { ParsedPdfContent } from '../../types';

type UploadState = 'idle' | 'parsing' | 'success' | 'error';

export default function AdminPage() {
  const { contentVersion, setContentVersion, userProgress } = useStore();
  const fileRef = useRef<HTMLInputElement>(null);

  const [uploadState, setUploadState] = useState<UploadState>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [parsedContent, setParsedContent] = useState<ParsedPdfContent | null>(null);
  const [fileName, setFileName] = useState('');
  const [versionName, setVersionName] = useState('2025-IFAB');

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setErrorMsg('Vain PDF-tiedostot ovat tuettuja.');
      setUploadState('error');
      return;
    }

    setFileName(file.name);
    setUploadState('parsing');
    setErrorMsg('');

    try {
      const content = await parsePdfFile(file);
      setParsedContent(content);
      setUploadState('success');
    } catch (err) {
      console.error(err);
      setErrorMsg('PDF:n parsiminen epäonnistui. Tarkista tiedosto.');
      setUploadState('error');
    }

    // Reset the input so the same file can be re-uploaded
    e.target.value = '';
  };

  const handleConfirmVersion = () => {
    if (!parsedContent) return;
    const oldSections = contentVersion?.rawSections ?? [];
    const isFirstUpload = oldSections.length === 0;
    const detectedChanges = isFirstUpload
      ? []
      : compareRuleSections(oldSections, parsedContent.sections);

    setContentVersion({
      version: versionName,
      uploadedAt: new Date().toISOString(),
      source: fileName,
      lawCount: parsedContent.sections.length,
      lessonCount: LESSONS.length,
      questionCount: QUESTIONS.length,
      rawSections: parsedContent.sections,
      detectedChanges,
    });
    setUploadState('idle');
    setParsedContent(null);
  };

  const completedLessons = Object.values(userProgress.lessonProgress).filter(l => l.completed).length;

  return (
    <div className="max-w-lg mx-auto px-4 py-6 pb-28 space-y-5">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h1 className="text-2xl font-black text-gray-900 dark:text-white">Admin</h1>
          <Badge variant="danger">Vain ylläpitäjä</Badge>
        </div>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Hallinnoi sovelluksen sisältöä ja versioita.
        </p>
      </div>

      {/* Current content stats */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-5"
      >
        <h2 className="font-black text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <FileText size={18} /> Nykyinen sisältö
        </h2>
        <div className="grid grid-cols-3 gap-3 text-center mb-4">
          {[
            { label: 'Lakeja', value: LAWS.length, emoji: '📜' },
            { label: 'Oppitunteja', value: LESSONS.length, emoji: '📚' },
            { label: 'Kysymyksiä', value: QUESTIONS.length, emoji: '❓' },
          ].map(({ label, value, emoji }) => (
            <div key={label} className="bg-gray-50 dark:bg-gray-700 rounded-xl p-3">
              <div className="text-xl mb-1">{emoji}</div>
              <div className="font-black text-lg text-gray-900 dark:text-white">{value}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{label}</div>
            </div>
          ))}
        </div>

        {contentVersion && (
          <div className="p-3 bg-primary-50 dark:bg-primary-950 rounded-xl">
            <p className="text-sm font-bold text-primary-700 dark:text-primary-300">
              ✅ Versio: {contentVersion.version}
            </p>
            <p className="text-xs text-primary-500 mt-0.5">
              Ladattu {new Date(contentVersion.uploadedAt).toLocaleDateString('fi-FI')} –
              Lähde: {contentVersion.source}
            </p>
          </div>
        )}
      </motion.div>

      {/* PDF Upload */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card p-5"
      >
        <h2 className="font-black text-gray-900 dark:text-white mb-2 flex items-center gap-2">
          <Upload size={18} /> Lataa uusi sääntödokumentti
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Lataa IFAB:n virallinen säännöt PDF-muodossa. Sovellus parsii sisällön automaattisesti.
        </p>

        {/* Version name input */}
        <div className="mb-3">
          <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 block mb-1">
            Versionimi
          </label>
          <input
            type="text"
            value={versionName}
            onChange={e => setVersionName(e.target.value)}
            placeholder="esim. 2025-IFAB"
            className="w-full border-2 border-gray-200 dark:border-gray-600 rounded-xl px-3 py-2
                       bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                       focus:border-primary-400 focus:outline-none transition-colors"
          />
        </div>

        {/* Drop zone / button */}
        <button
          onClick={() => fileRef.current?.click()}
          disabled={uploadState === 'parsing'}
          className={`w-full border-2 border-dashed rounded-2xl p-8 flex flex-col items-center gap-3
            transition-all
            ${uploadState === 'parsing'
              ? 'border-primary-400 bg-primary-50 dark:bg-primary-950 cursor-wait'
              : 'border-gray-300 dark:border-gray-600 hover:border-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer'
            }`}
        >
          {uploadState === 'parsing' ? (
            <>
              <RefreshCw size={32} className="text-primary-500 animate-spin" />
              <p className="font-semibold text-primary-600 dark:text-primary-400">Parsitaan PDF...</p>
            </>
          ) : (
            <>
              <Upload size={32} className="text-gray-400" />
              <div className="text-center">
                <p className="font-bold text-gray-700 dark:text-gray-300">Klikkaa ladataksesi PDF</p>
                <p className="text-sm text-gray-400">IFAB Laws of the Game (PDF)</p>
              </div>
            </>
          )}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Status messages */}
        <AnimatePresence>
          {uploadState === 'success' && parsedContent && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 p-4 bg-primary-50 dark:bg-primary-950 rounded-2xl space-y-3"
            >
              <div className="flex items-center gap-2 text-primary-700 dark:text-primary-300 font-bold">
                <CheckCircle size={18} />
                PDF parsittu onnistuneesti!
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <p>📄 Tiedosto: <strong>{fileName}</strong></p>
                <p>🔍 Tunnistettu {parsedContent.sections.length} osiota</p>
                <p>📝 Tekstiä yhteensä: {parsedContent.rawText.length.toLocaleString('fi')} merkkiä</p>
              </div>

              {/* Section preview */}
              <div>
                <p className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Tunnistetut osiot:</p>
                <div className="max-h-40 overflow-y-auto space-y-1">
                  {parsedContent.sections.slice(0, 10).map((s, i) => (
                    <div key={i} className="text-xs p-2 bg-white dark:bg-gray-800 rounded-lg">
                      <span className="font-bold text-primary-600 dark:text-primary-400">
                        {s.heading}
                      </span>
                      {s.body && (
                        <span className="text-gray-500 ml-2 line-clamp-1">
                          – {s.body.substring(0, 80)}…
                        </span>
                      )}
                    </div>
                  ))}
                  {parsedContent.sections.length > 10 && (
                    <p className="text-xs text-gray-400 pl-2">
                      + {parsedContent.sections.length - 10} osiota lisää
                    </p>
                  )}
                </div>
              </div>

              <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                <p className="text-xs text-amber-700 dark:text-amber-300 font-semibold">
                  ⚠️ Uusi versio nollaa kaikki oppitunnit ({completedLessons} suoritettu)
                </p>
                <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">
                  Tämä on tarkoituksellista – sääntömuutokset vaativat uudelleenoppimista. Käyttäjälle näytetään ilmoitus.
                </p>
                {contentVersion?.rawSections && contentVersion.rawSections.length > 0 && (
                  <p className="text-xs text-blue-600 dark:text-blue-400 mt-2">
                    🔍 Sääntövertailu edelliseen versioon ({contentVersion.version}) suoritetaan automaattisesti.
                  </p>
                )}
              </div>

              <button
                onClick={handleConfirmVersion}
                className="btn-primary w-full"
              >
                ✅ Vahvista versio "{versionName}"
              </button>
              <button
                onClick={() => { setUploadState('idle'); setParsedContent(null); }}
                className="btn-secondary w-full text-sm py-3"
              >
                Peruuta
              </button>
            </motion.div>
          )}

          {uploadState === 'error' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 p-4 bg-red-50 dark:bg-red-950/30 rounded-2xl flex items-start gap-3"
            >
              <AlertCircle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-red-700 dark:text-red-400">Virhe</p>
                <p className="text-sm text-red-600 dark:text-red-300">{errorMsg}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Version history */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card p-5"
      >
        <h2 className="font-black text-gray-900 dark:text-white mb-3">Versiohistoria</h2>
        {contentVersion ? (
          <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
            <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center text-xl">
              📄
            </div>
            <div>
              <p className="font-bold text-gray-900 dark:text-white">{contentVersion.version}</p>
              <p className="text-xs text-gray-500">
                {new Date(contentVersion.uploadedAt).toLocaleDateString('fi-FI')} –
                {contentVersion.questionCount} kysymystä
              </p>
            </div>
            <Badge variant="primary" size="sm">Aktiivinen</Badge>
          </div>
        ) : (
          <p className="text-sm text-gray-400 italic">
            Ei ladattuja versioita – käytetään oletussisältöä.
          </p>
        )}
      </motion.div>

      {/* Instructions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="card p-5"
      >
        <h2 className="font-black text-gray-900 dark:text-white mb-3">📋 Ohjeet</h2>
        <ol className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
          <li className="flex gap-2"><span className="font-bold text-primary-600">1.</span> Lataa uusin IFAB Laws of the Game -dokumentti PDF:nä</li>
          <li className="flex gap-2"><span className="font-bold text-primary-600">2.</span> Anna versiolle nimi (esim. vuosiluku)</li>
          <li className="flex gap-2"><span className="font-bold text-primary-600">3.</span> Sovellus parsii ja tunnistaa lait automaattisesti</li>
          <li className="flex gap-2"><span className="font-bold text-primary-600">4.</span> Vahvista versio – oppitunnit nollataan sääntömuutosten vuoksi</li>
          <li className="flex gap-2"><span className="font-bold text-primary-600">5.</span> Uusi sisältö on heti käytettävissä</li>
        </ol>
      </motion.div>
    </div>
  );
}
