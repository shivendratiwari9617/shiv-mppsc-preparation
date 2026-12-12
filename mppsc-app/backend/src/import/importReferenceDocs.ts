import fs from 'fs';
import path from 'path';
import { prisma } from '../db';

const CONTENT_DIR = process.env.CONTENT_DIR || '/content';

interface GroupSpec {
  code: string;
  name: string;
  // Folders (relative to CONTENT_DIR) whose direct .md/.pdf files belong to this group.
  dirs: string[];
}

const GROUPS: GroupSpec[] = [
  { code: '01', name: 'मुख्य परीक्षा पाठ्यक्रम (Mains Syllabus)', dirs: ['mppsc-syllabus/mains'] },
  { code: '02', name: 'MPPSC 2027 — पाठ्यक्रम एवं टॉप-रैंक टॉपिक्स', dirs: ['mppsc-syllabus/2027-top-rank-topics'] },
  { code: '03', name: 'पिछले वर्षों के प्रश्न-पत्र एवं PYQ विश्लेषण', dirs: ['previus_year_paper'] },
  { code: '04', name: '2027 Must-Cover टॉपिक्स (इकाई-वार)', dirs: ['previus_year_paper/files'] },
];

function leadingNumber(name: string): number {
  return Number(name.match(/(\d+)/)?.[1] ?? '0');
}

function extractTitle(content: string, fallback: string): string {
  const heading = content.split(/\r?\n/).find((l) => /^#{1,6}\s+/.test(l.trim()));
  return heading ? heading.trim().replace(/^#+\s*/, '') : fallback;
}

export interface ReferenceImportResult {
  groupsFound: number;
  docsFound: number;
  errors: string[];
}

export async function runReferenceDocsImport(): Promise<ReferenceImportResult> {
  const errors: string[] = [];
  const seenSources: string[] = [];
  let groupsFound = 0;
  let docsFound = 0;

  for (const [gi, spec] of GROUPS.entries()) {
    const files: { fullPath: string; name: string }[] = [];
    for (const dir of spec.dirs) {
      const abs = path.join(CONTENT_DIR, dir);
      if (!fs.existsSync(abs)) {
        errors.push(`Reference directory not found: ${abs}`);
        continue;
      }
      for (const f of fs.readdirSync(abs, { withFileTypes: true })) {
        const lower = f.name.toLowerCase();
        if (f.isFile() && (lower.endsWith('.md') || lower.endsWith('.pdf'))) {
          files.push({ fullPath: path.join(abs, f.name), name: f.name });
        }
      }
    }
    if (files.length === 0) continue;

    // Markdown first (analysis/topic lists), then PDFs; numeric prefix then name inside each.
    files.sort((a, b) => {
      const ap = a.name.toLowerCase().endsWith('.pdf') ? 1 : 0;
      const bp = b.name.toLowerCase().endsWith('.pdf') ? 1 : 0;
      return ap - bp || leadingNumber(a.name) - leadingNumber(b.name) || a.name.localeCompare(b.name);
    });

    const group = await prisma.referenceGroup.upsert({
      where: { code: spec.code },
      update: { name: spec.name, orderIndex: gi },
      create: { code: spec.code, name: spec.name, orderIndex: gi },
    });
    groupsFound++;

    let orderIndex = 0;
    for (const f of files) {
      const relPath = path.relative(CONTENT_DIR, f.fullPath).split(path.sep).join('/');
      const isPdf = f.name.toLowerCase().endsWith('.pdf');
      try {
        const baseName = f.name.replace(/\.(md|pdf)$/i, '');
        const content = isPdf ? '' : fs.readFileSync(f.fullPath, 'utf-8');
        const title = isPdf ? baseName.replace(/_/g, ' ') : extractTitle(content, baseName);
        const kind = isPdf ? 'pdf' : 'md';
        await prisma.referenceDoc.upsert({
          where: { sourceFile: relPath },
          update: { title, kind, content, orderIndex, groupId: group.id },
          create: { groupId: group.id, title, kind, content, orderIndex, sourceFile: relPath },
        });
        seenSources.push(relPath);
        docsFound++;
        orderIndex++;
      } catch (e: any) {
        errors.push(`Failed to import ${relPath}: ${e?.message || e}`);
      }
    }
  }

  await prisma.referenceDoc.deleteMany({ where: { sourceFile: { notIn: seenSources } } });
  return { groupsFound, docsFound, errors };
}
