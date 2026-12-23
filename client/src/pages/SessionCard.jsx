import { Link } from 'react-router-dom';

export default function SessionCard({ session: s, label, act }) {
  const completed = s.status === 'Completed';
  return (
    <article className={label === 'Overdue' ? 'late' : label ? 'due' : ''}>
      <h3>{s.subject}: {s.topic} {label && <span>{label}</span>}</h3>
      <p>{s.studyDate.slice(0, 10)} at {s.reminderTime}, {s.duration} min, {s.status}</p>
      <button onClick={() => act(`/sessions/${s._id}`, 'PUT', { status: completed ? 'Pending' : 'Completed' })}>
        Mark {completed ? 'pending' : 'completed'}
      </button>
      <Link to={`/edit/${s._id}`}>Edit</Link>
      <button onClick={() => window.confirm('Delete this session?') && act(`/sessions/${s._id}`, 'DELETE')}>Delete</button>
    </article>
  );
}
