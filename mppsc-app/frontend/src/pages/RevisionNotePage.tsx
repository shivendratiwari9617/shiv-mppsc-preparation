import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import ReactMarkdown from 'react-markdown';
import { Link, useNavigate, useParams } from 'react-router-dom';
import remarkGfm from 'remark-gfm';
import { api, RevisionNoteDetail } from '../api/client';
import { ErrorState, Loading } from '../components/Feedback';

export default function RevisionNotePage() {
  const { id } = useParams();
  const noteId = Number(id);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const noteQ = useQuery({
    queryKey: ['revision-notes', 'note', noteId],
    queryFn: async () => (await api.get<RevisionNoteDetail>(`/revision-notes/notes/${noteId}`)).data,
    enabled: Number.isFinite(noteId),
  });

  const toggleRead = useMutation({
    mutationFn: async (isRead: boolean) => (await api.patch(`/revision-notes/notes/${noteId}/read`, { isRead })).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['revision-notes'] });
    },
  });

  if (noteQ.isLoading) return <Loading label="Loading note…" />;
  if (noteQ.isError || !noteQ.data) return <ErrorState message="Could not load this note." />;

  const note = noteQ.data;

  return (
    <div className="space-y-4">
      <div>
        <Link to={`/revision-notes/units/${note.unit.id}`} className="text-sm text-brand-600 dark:text-brand-400 hover:underline">
          ← {note.unit.name}
        </Link>
      </div>

      <div className="card p-4 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex gap-2">
          <button className="btn-secondary" disabled={!note.prev} onClick={() => note.prev && navigate(`/revision-notes/notes/${note.prev.id}`)}>
            ← Prev
          </button>
          <button className="btn-secondary" disabled={!note.next} onClick={() => note.next && navigate(`/revision-notes/notes/${note.next.id}`)}>
            Next →
          </button>
        </div>
        <button
          className={note.isRead ? 'btn-secondary' : 'btn-primary'}
          disabled={toggleRead.isPending}
          onClick={() => toggleRead.mutate(!note.isRead)}
        >
          {note.isRead ? '✓ Marked as read' : 'Mark as read'}
        </button>
      </div>

      <div className="card p-6">
        <div className="md-content">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{note.content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
