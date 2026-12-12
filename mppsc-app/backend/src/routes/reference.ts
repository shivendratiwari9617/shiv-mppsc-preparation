import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import { prisma } from '../db';

const router = Router();
const CONTENT_DIR = process.env.CONTENT_DIR || '/content';

// GET /api/reference - reference groups with doc/read counts
router.get('/', async (_req, res) => {
  const groups = await prisma.referenceGroup.findMany({
    orderBy: { orderIndex: 'asc' },
    include: { _count: { select: { docs: true } } },
  });
  const results = await Promise.all(
    groups.map(async (g) => ({
      id: g.id,
      code: g.code,
      name: g.name,
      docCount: g._count.docs,
      readCount: await prisma.referenceDoc.count({ where: { groupId: g.id, isRead: true } }),
    }))
  );
  res.json(results);
});

// GET /api/reference/groups/:id - group detail with its docs
router.get('/groups/:id', async (req, res) => {
  const id = Number(req.params.id);
  const group = await prisma.referenceGroup.findUnique({ where: { id } });
  if (!group) return res.status(404).json({ error: 'Group not found' });
  const docs = await prisma.referenceDoc.findMany({
    where: { groupId: id },
    orderBy: { orderIndex: 'asc' },
    select: { id: true, title: true, kind: true, orderIndex: true, isRead: true },
  });
  res.json({ group: { id: group.id, code: group.code, name: group.name }, docs });
});

// GET /api/reference/docs/:id - doc content (markdown) or metadata (pdf), with prev/next in its group
router.get('/docs/:id', async (req, res) => {
  const id = Number(req.params.id);
  const doc = await prisma.referenceDoc.findUnique({
    where: { id },
    include: { group: { select: { id: true, name: true } } },
  });
  if (!doc) return res.status(404).json({ error: 'Document not found' });

  const [prev, next] = await Promise.all([
    prisma.referenceDoc.findFirst({
      where: { groupId: doc.groupId, orderIndex: { lt: doc.orderIndex } },
      orderBy: { orderIndex: 'desc' },
      select: { id: true, title: true },
    }),
    prisma.referenceDoc.findFirst({
      where: { groupId: doc.groupId, orderIndex: { gt: doc.orderIndex } },
      orderBy: { orderIndex: 'asc' },
      select: { id: true, title: true },
    }),
  ]);

  res.json({
    id: doc.id,
    title: doc.title,
    kind: doc.kind,
    content: doc.content,
    isRead: doc.isRead,
    group: doc.group,
    prev,
    next,
  });
});

// GET /api/reference/docs/:id/file - streams the original PDF from the mounted content folder
router.get('/docs/:id/file', async (req, res) => {
  const doc = await prisma.referenceDoc.findUnique({ where: { id: Number(req.params.id) } });
  if (!doc || doc.kind !== 'pdf') return res.status(404).json({ error: 'File not found' });

  const root = path.resolve(CONTENT_DIR);
  const full = path.resolve(root, doc.sourceFile);
  if (!full.startsWith(root + path.sep) || !fs.existsSync(full)) {
    return res.status(404).json({ error: 'File not found' });
  }
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename*=UTF-8''${encodeURIComponent(path.basename(full))}`);
  fs.createReadStream(full).pipe(res);
});

// PATCH /api/reference/docs/:id/read
router.patch('/docs/:id/read', async (req, res) => {
  const id = Number(req.params.id);
  const isRead = Boolean(req.body?.isRead);
  const doc = await prisma.referenceDoc.update({
    where: { id },
    data: { isRead, readAt: isRead ? new Date() : null },
  });
  res.json({ id: doc.id, isRead: doc.isRead });
});

export default router;
