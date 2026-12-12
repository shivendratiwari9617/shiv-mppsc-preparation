import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { api, ReferenceGroupDetail } from '../api/client';
import { ErrorState, Loading } from '../components/Feedback';
import ProgressBar from '../components/ProgressBar';

export default function ReferenceGroupPage() {
  const { id } = useParams();
  const groupId = Number(id);

  const groupQ = useQuery({
    queryKey: ['reference', 'group', groupId],
    queryFn: async () => (await api.get<ReferenceGroupDetail>(`/reference/groups/${groupId}`)).data,
    enabled: Number.isFinite(groupId),
  });

  if (groupQ.isLoading) return <Loading label="Loading documents…" />;
  if (groupQ.isError || !groupQ.data) return <ErrorState message="Could not load this group." />;

  const { group, docs } = groupQ.data;
  const readCount = docs.filter((d) => d.isRead).length;

  return (
    <div className="space-y-6">
      <div>
        <Link to="/reference" className="text-sm text-brand-600 dark:text-brand-400 hover:underline">
          ← All reference groups
        </Link>
        <h1 className="text-2xl font-extrabold mt-1">{group.name}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{docs.length} documents</p>
      </div>

      <div className="card p-4">
        <div className="flex justify-between text-sm mb-1">
          <span>
            Read {readCount}/{docs.length}
          </span>
          <span>{docs.length > 0 ? Math.round((readCount / docs.length) * 100) : 0}%</span>
        </div>
        <ProgressBar value={readCount} max={docs.length} />
      </div>

      <div className="space-y-2">
        {docs.map((d) => (
          <Link key={d.id} to={`/reference/docs/${d.id}`} className="card p-4 flex items-center justify-between gap-3 hover:border-brand-400 transition">
            <div className="min-w-0 font-medium">
              {d.kind === 'pdf' ? '📄 ' : '📝 '}
              {d.title}
            </div>
            <span className={d.isRead ? 'badge bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 shrink-0' : 'badge-low shrink-0'}>
              {d.isRead ? '✓ Read' : 'Unread'}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
