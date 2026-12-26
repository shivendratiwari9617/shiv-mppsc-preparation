import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { api, RevisionUnitDetail } from '../api/client';
import { ErrorState, Loading } from '../components/Feedback';
import ProgressBar from '../components/ProgressBar';

export default function RevisionUnitPage() {
  const { id } = useParams();
  const unitId = Number(id);

  const unitQ = useQuery({
    queryKey: ['revision-notes', 'unit', unitId],
    queryFn: async () => (await api.get<RevisionUnitDetail>(`/revision-notes/units/${unitId}`)).data,
    enabled: Number.isFinite(unitId),
  });

  if (unitQ.isLoading) return <Loading label="Loading unit…" />;
  if (unitQ.isError || !unitQ.data) return <ErrorState message="Could not load this unit." />;

  const { unit, notes } = unitQ.data;
  const readCount = notes.filter((n) => n.isRead).length;

  return (
    <div className="space-y-6">
      <div>
        <Link to="/revision-notes" className="text-sm text-brand-600 dark:text-brand-400 hover:underline">
          ← All 2027 units
        </Link>
        <div className="mt-1">
          <div className="text-xs font-semibold text-brand-600 dark:text-brand-400">इकाई {Number(unit.code)}</div>
          <h1 className="text-2xl font-extrabold">{unit.name}</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">{notes.length} notes</p>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex justify-between text-sm mb-1">
          <span>
            Read {readCount}/{notes.length}
          </span>
          <span>{notes.length > 0 ? Math.round((readCount / notes.length) * 100) : 0}%</span>
        </div>
        <ProgressBar value={readCount} max={notes.length} />
      </div>

      <div className="space-y-2">
        {notes.map((n) => (
          <Link key={n.id} to={`/revision-notes/notes/${n.id}`} className="card p-4 flex items-center justify-between gap-3 hover:border-brand-400 transition">
            <div className="min-w-0 font-medium">{n.title}</div>
            <span className={n.isRead ? 'badge bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 shrink-0' : 'badge-low shrink-0'}>
              {n.isRead ? '✓ Read' : 'Unread'}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
