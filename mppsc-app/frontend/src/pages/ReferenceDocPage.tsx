import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import ReactMarkdown from 'react-markdown';
import { Link, useNavigate, useParams } from 'react-router-dom';
import remarkGfm from 'remark-gfm';
import { api, ReferenceDocDetail } from '../api/client';
import { ErrorState, Loading } from '../components/Feedback';

export default function ReferenceDocPage() {
  const { id } = useParams();
  const docId = Number(id);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const docQ = useQuery({
    queryKey: ['reference', 'doc', docId],
    queryFn: async () => (await api.get<ReferenceDocDetail>(`/reference/docs/${docId}`)).data,
    enabled: Number.isFinite(docId),
  });

  const toggleRead = useMutation({
    mutationFn: async (isRead: boolean) => (await api.patch(`/reference/docs/${docId}/read`, { isRead })).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['reference'] }),
  });

  if (docQ.isLoading) return <Loading label="Loading document…" />;
  if (docQ.isError || !docQ.data) return <ErrorState message="Could not load this document." />;

  const doc = docQ.data;
  const fileUrl = `/api/reference/docs/${doc.id}/file`;

  return (
    <div className="space-y-4">
      <div>
        <Link to={`/reference/groups/${doc.group.id}`} className="text-sm text-brand-600 dark:text-brand-400 hover:underline">
          ← {doc.group.name}
        </Link>
      </div>

      <div className="card p-4 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex gap-2">
          <button className="btn-secondary" disabled={!doc.prev} onClick={() => doc.prev && navigate(`/reference/docs/${doc.prev.id}`)}>
            ← Prev
          </button>
          <button className="btn-secondary" disabled={!doc.next} onClick={() => doc.next && navigate(`/reference/docs/${doc.next.id}`)}>
            Next →
          </button>
        </div>
        <div className="flex gap-2">
          {doc.kind === 'pdf' && (
            <a className="btn-secondary" href={fileUrl} target="_blank" rel="noreferrer">
              Open in new tab
            </a>
          )}
          <button
            className={doc.isRead ? 'btn-secondary' : 'btn-primary'}
            disabled={toggleRead.isPending}
            onClick={() => toggleRead.mutate(!doc.isRead)}
          >
            {doc.isRead ? '✓ Marked as read' : 'Mark as read'}
          </button>
        </div>
      </div>

      {doc.kind === 'pdf' ? (
        <div className="card p-2">
          <iframe title={doc.title} src={fileUrl} className="w-full rounded" style={{ height: '80vh' }} />
        </div>
      ) : (
        <div className="card p-6">
          <div className="md-content">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{doc.content}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
}
