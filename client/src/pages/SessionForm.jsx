import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { api } from '../api';

const empty = { subject: '', topic: '', studyDate: '', duration: '', reminderTime: '', status: 'Pending' };
const fields = [['subject', 'Subject', 'text'], ['topic', 'Topic', 'text'], ['studyDate', 'Study date', 'date'],
  ['duration', 'Duration (minutes)', 'number'], ['reminderTime', 'Reminder time', 'time']];

export default function SessionForm() {
  const { id } = useParams();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return setForm(empty);
    api(`/sessions/${id}`).then(s => setForm({ ...s, studyDate: s.studyDate.slice(0, 10) })).catch(e => setError(e.message));
  }, [id]);

  async function submit(e) {
    e.preventDefault();
    if (!form.subject.trim() || !form.topic.trim()) return setError('Subject and topic cannot be blank');
    if (Number(form.duration) <= 0) return setError('Duration must be greater than 0');
    try {
      await api(id ? `/sessions/${id}` : '/sessions', id ? 'PUT' : 'POST', form);
      navigate('/');
    } catch (err) { setError(err.message); }
  }

  return (
    <main>
      <h1>{id ? 'Edit session' : 'Add session'}</h1>
      <form onSubmit={submit}>
        {fields.map(([key, label, type]) => (
          <label key={key}>{label}
            <input type={type} required min={type === 'number' ? 1 : undefined}
              value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} />
          </label>
        ))}
        {error && <p className="error">{error}</p>}
        <button>Save session</button>
        <Link to="/">Cancel</Link>
      </form>
    </main>
  );
}
