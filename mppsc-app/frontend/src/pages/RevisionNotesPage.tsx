import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { api, RevisionUnitSummary } from '../api/client';
import { ErrorState, Loading } from '../components/Feedback';
import ProgressBar from '../components/ProgressBar';

export default function RevisionNotesPage() {
  const queryClient = useQueryClient();
  const unitsQ = useQuery({
    queryKey: ['revision-notes', 'units'],
    queryFn: async () => (await api.get<RevisionUnitSummary[]>('/revision-notes')).data,
  });

  // Quick re-import of just these notes, so new files show up without the full multi-minute import.
  const refresh = useMutation({
    mutationFn: async () => (await api.post('/admin/import/revision-notes')).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['revision-notes'] }),
  });

  if (unitsQ.isLoading) return <Loading label="Loading 2027 notes…" />;
  if (unitsQ.isError) return <ErrorState message="Could not load the 2027 revision notes." />;

  const units = unitsQ.data!;
  const totalNotes = units.reduce((s, u) => s + u.noteCount, 0);
  const totalRead = units.reduce((s, u) => s + u.readCount, 0);

  return (
    <div className="space-y-6">
      <section className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-2xl font-extrabold mb-1">2027 Revision Notes 🎯</h1>
          <p className="text-slate-500 dark:text-slate-400">
            PYQ-driven, trap-focused notes for MPPSC 2027 Prelims — {totalNotes} notes, {totalRead} read so far.
          </p>
        </div>
        <button className="btn-secondary" disabled={refresh.isPending} onClick={() => refresh.mutate()}>
          {refresh.isPending ? 'Refreshing…' : 'Refresh notes'}
        </button>
      </section>
      {refresh.isError && <ErrorState message={(refresh.error as any)?.message || 'Refresh failed'} />}

      {units.length === 0 && (
        <div className="card p-8 text-center space-y-2">
          <div className="text-3xl">📥</div>
          <h2 className="text-lg font-bold">No 2027 notes imported yet</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Click "Refresh notes" to load them from <code>mppsc-syllabus/2027-notes/</code>.
          </p>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {units.map((u) => (
          <Link key={u.id} to={`/revision-notes/units/${u.id}`} className="card p-5 flex flex-col gap-3 hover:border-brand-400 transition">
            <div>
              <div className="text-xs font-semibold text-brand-600 dark:text-brand-400">इकाई {Number(u.code)}</div>
              <div className="font-bold">{u.name}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{u.noteCount} notes</div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>
                  Read {u.readCount}/{u.noteCount}
                </span>
                <span>{u.noteCount > 0 ? Math.round((u.readCount / u.noteCount) * 100) : 0}%</span>
              </div>
              <ProgressBar value={u.readCount} max={u.noteCount} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
