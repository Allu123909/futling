// ── PDF Parser using pdf.js ────────────────────────────────────
// Position-aware parser: reconstructs logical lines from glyph
// coordinates, detects headings by font size + known patterns,
// and preserves paragraph structure with \n\n separators.

import type { ParsedPdfContent } from '../types';

/** Load pdf.js worker lazily */
async function getPdfJs() {
  const pdfjsLib = await import('pdfjs-dist');
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
  ).toString();
  return pdfjsLib;
}

// ── Internal types ────────────────────────────────────────────

interface RawItem {
  str: string;
  x: number;
  y: number;
  fontSize: number;
  page: number;
}

interface LogicalLine {
  text: string;
  fontSize: number;
  y: number;
  page: number;
  blank: boolean;
}

// ── Main entry point ──────────────────────────────────────────

export async function parsePdfFile(file: File): Promise<ParsedPdfContent> {
  const arrayBuffer = await file.arrayBuffer();
  const pdfjsLib = await getPdfJs();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  const rawItems: RawItem[] = [];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();

    for (const item of content.items as Array<{
      str: string;
      transform: number[];
      height: number;
    }>) {
      const str = cleanText(item.str);
      if (!str) continue;

      // Font size: prefer height, fall back to transform scale
      const fontSize =
        item.height > 0
          ? item.height
          : Math.sqrt(item.transform[0] ** 2 + item.transform[1] ** 2);

      rawItems.push({
        str,
        x: item.transform[4],
        y: item.transform[5],
        fontSize: Math.round(fontSize * 10) / 10,
        page: pageNum,
      });
    }
  }

  const lines = buildLogicalLines(rawItems);
  const sections = buildSections(lines);
  const rawText = lines
    .filter(l => !l.blank)
    .map(l => l.text)
    .join('\n');

  return { rawText, sections };
}

// ── Line reconstruction ────────────────────────────────────────

function buildLogicalLines(items: RawItem[]): LogicalLine[] {
  if (items.length === 0) return [];

  // Group by page
  const byPage = new Map<number, RawItem[]>();
  for (const item of items) {
    if (!byPage.has(item.page)) byPage.set(item.page, []);
    byPage.get(item.page)!.push(item);
  }

  const result: LogicalLine[] = [];
  const sortedPages = Array.from(byPage.keys()).sort((a, b) => a - b);

  for (const page of sortedPages) {
    const pageItems = byPage.get(page)!;

    // Group by y-position (snap to 3pt grid to merge nearby glyphs)
    const byY = new Map<number, RawItem[]>();
    for (const item of pageItems) {
      const yKey = Math.round(item.y / 3) * 3;
      if (!byY.has(yKey)) byY.set(yKey, []);
      byY.get(yKey)!.push(item);
    }

    // PDF y-axis is bottom-up → sort descending = visual top-to-bottom
    const sortedYs = Array.from(byY.keys()).sort((a, b) => b - a);

    let prevY: number | null = null;
    let prevFontSize = 10;

    for (const yKey of sortedYs) {
      const lineItems = byY.get(yKey)!.sort((a, b) => a.x - b.x);
      const text = lineItems.map(i => i.str).join('').trim();
      if (!text) continue;

      const fontSize = Math.max(...lineItems.map(i => i.fontSize));

      // Detect visual paragraph gap between lines
      if (prevY !== null) {
        const gap = prevY - yKey; // positive = moving down
        const typicalLineHeight = Math.max(prevFontSize, fontSize) * 1.35;
        if (gap > typicalLineHeight * 1.6) {
          // Insert blank line = paragraph separator
          if (result.length > 0 && !result[result.length - 1].blank) {
            result.push({ text: '', fontSize: 0, y: yKey, page, blank: true });
          }
        }
      }

      result.push({ text, fontSize, y: yKey, page, blank: false });
      prevY = yKey;
      prevFontSize = fontSize;
    }

    // Page break acts as paragraph separator
    if (result.length > 0 && !result[result.length - 1].blank) {
      result.push({ text: '', fontSize: 0, y: 0, page, blank: true });
    }
  }

  return result;
}

// ── Section building ──────────────────────────────────────────

function buildSections(lines: LogicalLine[]): { heading: string; body: string }[] {
  if (lines.length === 0) return [];

  // Derive median body font size
  const sizes = lines
    .filter(l => !l.blank && l.fontSize > 0)
    .map(l => l.fontSize)
    .sort((a, b) => a - b);
  const median = sizes[Math.floor(sizes.length / 2)] ?? 10;
  // Lines >= 130% of median are treated as headings
  const headingThreshold = median * 1.3;

  const sections: { heading: string; body: string }[] = [];
  let heading = '';
  let bodyLines: string[] = [];

  const flush = () => {
    const body = bodyLines
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    if (heading || body) {
      sections.push({ heading: heading || '—', body });
    }
    heading = '';
    bodyLines = [];
  };

  for (const line of lines) {
    if (line.blank) {
      // Keep paragraph break marker; avoid duplicates
      if (bodyLines.length > 0 && bodyLines[bodyLines.length - 1] !== '') {
        bodyLines.push('');
      }
      continue;
    }

    const isHeading =
      (line.fontSize >= headingThreshold && line.text.length < 160) ||
      isKnownHeading(line.text);

    if (isHeading) {
      flush();
      heading = line.text;
    } else {
      bodyLines.push(line.text);
    }
  }

  flush();

  // Drop pure-boilerplate sections with no real body
  return sections.filter(s => s.heading !== '—' || s.body.length > 80);
}

/** Pattern-based heading detection (language-agnostic) */
function isKnownHeading(text: string): boolean {
  const t = text.trim();
  // "LAW 1", "LAKI 1", "Law 1 –"
  if (/^(LAW|LAKI|RÈGLE|REGLA|GESETZ|ПРАВИЛО)\s+\d+/i.test(t)) return true;
  // "§ 1" or "§1"
  if (/^§\s*\d+/.test(t)) return true;
  // "1. Something" where Something starts uppercase and is short
  if (/^\d+\.\s+[A-ZÄÖÅ]/.test(t) && t.length < 80) return true;
  // ALL-CAPS line of at least 5 chars (chapter titles)
  if (/^[A-ZÄÖÅ\s\-–]{5,}$/.test(t) && t.length < 100) return true;
  return false;
}

/** Clean ligatures and normalise whitespace */
export function cleanText(text: string): string {
  return text
    .replace(/ﬁ/g, 'fi')
    .replace(/ﬂ/g, 'fl')
    .replace(/ﬀ/g, 'ff')
    .replace(/ﬃ/g, 'ffi')
    .replace(/ﬄ/g, 'ffl')
    .replace(/\s{2,}/g, ' ')
    .trim();
}
