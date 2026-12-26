import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { api, ReferenceGroupSummary } from '../api/client';
import { ErrorState, Loading } from '../components/Feedback';
import ProgressBar from '../components/ProgressBar';

export default function ReferencePage() {
  const queryClient = useQueryClient();
  const groupsQ = useQuery({
    queryKey: ['reference', 'groups'],
    queryFn: async () => (await api.get<ReferenceGroupSummary[]>('/reference')).data,
  });

  const refresh = useMutation({
    mutationFn: async () => (await api.post('/admin/import/reference')).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['reference'] }),
  });

  if (groupsQ.isLoading) return <Loading label="Loading reference documents…" />;
  if (groupsQ.isError) return <ErrorState message="Could not load the reference documents." />;

  const groups = groupsQ.data!;
  const total = groups.reduce((s, g) => s + g.docCount, 0);
  const read = groups.reduce((s, g) => s + g.readCount, 0);

  return (
    <div className="space-y-6">
      <section className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-2xl font-extrabold mb-1">Reference & PYQ 📚</h1>
          <p className="text-slate-500 dark:text-slate-400">
            Mains syllabus, 2027 topic lists, previous-year papers and analysis — {total} documents, {read} read so far.
          </p>
        </div>
        <button className="btn-secondary" disabled={refresh.isPending} onClick={() => refresh.mutate()}>
          {refresh.isPending ? 'Refreshing…' : 'Refresh documents'}
        </button>
      </section>
      {refresh.isError && <ErrorState message={(refresh.error as any)?.message || 'Refresh failed'} />}

      {groups.length === 0 && (
        <div className="card p-8 text-center space-y-2">
          <div className="text-3xl">📥</div>
          <h2 className="text-lg font-bold">No reference documents imported yet</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Click "Refresh documents" to load them.</p>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {groups.map((g) => (
          <Link key={g.id} to={`/reference/groups/${g.id}`} className="card p-5 flex flex-col gap-3 hover:border-brand-400 transition">
            <div>
              <div className="font-bold">{g.name}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{g.docCount} documents</div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>
                  Read {g.readCount}/{g.docCount}
                </span>
                <span>{g.docCount > 0 ? Math.round((g.readCount / g.docCount) * 100) : 0}%</span>
              </div>
              <ProgressBar value={g.readCount} max={g.docCount} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
