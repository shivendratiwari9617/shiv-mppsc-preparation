import fs from 'fs';
import path from 'path';
import { prisma } from '../db';

const CONTENT_DIR = process.env.CONTENT_DIR || '/content';
const REVISION_ROOT = path.join(CONTENT_DIR, 'mppsc-syllabus', '2027-notes');
const UNIT_DIR_RE = /^unit-(\d+)-(.+)$/;
const HEADING_RE = /^#{1,6}\s+(.+)$/;
const TITLE_SUFFIX_RE = /\s*(—\s*)?(\(\s*)?रिवीज़न नोट.*$/;

// 2027 notes follow the "must-cover topics" unit numbering, not the
// prelims-notes unit numbering, so the names live here rather than being shared.
const UNIT_NAMES: Record<string, string> = {
  '02': 'मध्यप्रदेश का इतिहास, संस्कृति एवं साहित्य',
  '04': 'मध्यप्रदेश का भूगोल',
  '10': 'मध्यप्रदेश की जनजातीय विरासत एवं लोक-संस्कृति',
};

function humanizeSlug(slug: string): string {
  return slug
    .split('-')
    .map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : w))
    .join(' ');
}

function leadingNumber(name: string): number {
  return Number(name.match(/^(\d+)/)?.[1] ?? '0');
}

function extractTitle(content: string, fallback: string): string {
  for (const rawLine of content.split(/\r?\n/)) {
    const m = rawLine.trim().match(HEADING_RE);
    if (m) return m[1].trim().replace(TITLE_SUFFIX_RE, '') || fallback;
  }
  return fallback;
}

export interface RevisionNotesImportResult {
  unitsFound: number;
  notesFound: number;
  errors: string[];
}

export async function runRevisionNotesImport(): Promise<RevisionNotesImportResult> {
  const errors: string[] = [];
  let notesFound = 0;
  let unitsFound = 0;

  if (!fs.existsSync(REVISION_ROOT)) {
    return { unitsFound: 0, notesFound: 0, errors: [`2027 notes directory not found: ${REVISION_ROOT}`] };
  }

  const unitDirs = fs
    .readdirSync(REVISION_ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && UNIT_DIR_RE.test(d.name))
    .map((d) => {
      const m = d.name.match(UNIT_DIR_RE)!;
      return { code: m[1], slug: m[2], fullPath: path.join(REVISION_ROOT, d.name) };
    })
    .sort((a, b) => Number(a.code) - Number(b.code));

  const seenSources: string[] = [];

  for (const u of unitDirs) {
    const mdFiles = fs
      .readdirSync(u.fullPath, { withFileTypes: true })
      .filter((f) => f.isFile() && f.name.toLowerCase().endsWith('.md'))
      .map((f) => f.name)
      .sort((a, b) => leadingNumber(a) - leadingNumber(b) || a.localeCompare(b));

    // Unit folders that exist but have no notes yet are skipped, not shown empty.
    if (mdFiles.length === 0) continue;

    const unit = await prisma.revisionUnit.upsert({
      where: { code: u.code },
      update: { name: UNIT_NAMES[u.code] || humanizeSlug(u.slug), orderIndex: Number(u.code) },
      create: { code: u.code, name: UNIT_NAMES[u.code] || humanizeSlug(u.slug), orderIndex: Number(u.code) },
    });
    unitsFound++;

    let orderIndex = 0;
    for (const fileName of mdFiles) {
      const fullPath = path.join(u.fullPath, fileName);
      const relPath = path.relative(CONTENT_DIR, fullPath).split(path.sep).join('/');
      try {
        const content = fs.readFileSync(fullPath, 'utf-8');
        const title = extractTitle(content, fileName.replace(/\.md$/i, ''));
        await prisma.revisionNote.upsert({
          where: { sourceFile: relPath },
          update: { title, content, orderIndex, unitId: unit.id },
          create: { unitId: unit.id, title, content, orderIndex, sourceFile: relPath },
        });
        seenSources.push(relPath);
        notesFound++;
        orderIndex++;
      } catch (e: any) {
        errors.push(`Failed to import ${relPath}: ${e?.message || e}`);
      }
    }
  }

  // Drop notes whose source file was removed or renamed since the last import.
  await prisma.revisionNote.deleteMany({ where: { sourceFile: { notIn: seenSources } } });

  return { unitsFound, notesFound, errors };
}
