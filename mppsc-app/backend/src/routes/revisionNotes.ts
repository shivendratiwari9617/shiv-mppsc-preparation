import { Router } from 'express';
import { prisma } from '../db';

const router = Router();

// GET /api/revision-notes - 2027 revision-note units with note/read counts
router.get('/', async (_req, res) => {
  const units = await prisma.revisionUnit.findMany({
    orderBy: { orderIndex: 'asc' },
    include: { _count: { select: { notes: true } } },
  });

  const results = await Promise.all(
    units.map(async (u) => {
      const readCount = await prisma.revisionNote.count({ where: { unitId: u.id, isRead: true } });
      return { id: u.id, code: u.code, name: u.name, noteCount: u._count.notes, readCount };
    })
  );

  res.json(results);
});

// GET /api/revision-notes/units/:id - unit detail with its note list
router.get('/units/:id', async (req, res) => {
  const id = Number(req.params.id);
  const unit = await prisma.revisionUnit.findUnique({ where: { id } });
  if (!unit) return res.status(404).json({ error: 'Revision-notes unit not found' });

  const notes = await prisma.revisionNote.findMany({
    where: { unitId: id },
    orderBy: { orderIndex: 'asc' },
    select: { id: true, title: true, orderIndex: true, isRead: true },
  });

  res.json({ unit: { id: unit.id, code: unit.code, name: unit.name }, notes });
});

// GET /api/revision-notes/notes/:id - full markdown content with prev/next inside the unit
router.get('/notes/:id', async (req, res) => {
  const id = Number(req.params.id);
  const note = await prisma.revisionNote.findUnique({
    where: { id },
    include: { unit: { select: { id: true, name: true } } },
  });
  if (!note) return res.status(404).json({ error: 'Note not found' });

  const [prev, next] = await Promise.all([
    prisma.revisionNote.findFirst({
      where: { unitId: note.unitId, orderIndex: { lt: note.orderIndex } },
      orderBy: { orderIndex: 'desc' },
      select: { id: true, title: true },
    }),
    prisma.revisionNote.findFirst({
      where: { unitId: note.unitId, orderIndex: { gt: note.orderIndex } },
      orderBy: { orderIndex: 'asc' },
      select: { id: true, title: true },
    }),
  ]);

  res.json({
    id: note.id,
    title: note.title,
    content: note.content,
    isRead: note.isRead,
    unit: note.unit,
    prev,
    next,
  });
});

// PATCH /api/revision-notes/notes/:id/read - mark a note as read/unread
router.patch('/notes/:id/read', async (req, res) => {
  const id = Number(req.params.id);
  const isRead = Boolean(req.body?.isRead);
  const note = await prisma.revisionNote.update({
    where: { id },
    data: { isRead, readAt: isRead ? new Date() : null },
  });
  res.json({ id: note.id, isRead: note.isRead });
});

export default router;
