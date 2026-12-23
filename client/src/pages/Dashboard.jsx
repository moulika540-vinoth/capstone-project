import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
import SessionCard from './SessionCard';

export default function Dashboard() {
  const [sessions, setSessions] = useState([]);
  const [now, setNow] = useState(new Date());
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const load = () => api('/sessions').then(setSessions).catch(e => setError(e.message));
  useEffect(() => {
    load();
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  const two = n => String(n).padStart(2, '0');
  const today = `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
  const time = `${two(now.getHours())}:${two(now.getMinutes())}`;
  const day = s => s.studyDate.slice(0, 10);
  const todays = sessions.filter(s => day(s) === today);
  const done = todays.filter(s => s.status === 'Completed');
  const minutes = done.reduce((sum, s) => sum + s.duration, 0);

  const label = s => {
    if (s.status === 'Completed') return '';
    if (day(s) < today) return 'Overdue';
    return day(s) === today && s.reminderTime <= time ? 'Due Now' : '';
  };
  const act = async (path, method, body) => {
    try { await api(path, method, body); load(); } catch (e) { setError(e.message); }
  };
  const list = (title, items) => (
    <section>
      <h2>{title}</h2>
      {items.length === 0 && <p>No sessions here.</p>}
      {items.map(s => <SessionCard key={s._id} session={s} label={label(s)} act={act} />)}
    </section>
  );

  return (
    <main>
      <h1>Hi, {localStorage.getItem('name')}</h1>
      <nav>
        <Link to="/add">Add session</Link>
        <button onClick={() => { localStorage.clear(); navigate('/login'); }}>Log out</button>
      </nav>
      {error && <p className="error">{error}</p>}
      <div className="progress">
        <p>{done.length} of {todays.length} sessions completed today, {minutes} minutes studied</p>
        <progress value={done.length} max={todays.length || 1} />
      </div>
      {list('Today', todays)}
      {list('Overdue', sessions.filter(s => day(s) < today && s.status === 'Pending'))}
      {list('Upcoming', sessions.filter(s => day(s) > today))}
      {list('Past completed', sessions.filter(s => day(s) < today && s.status === 'Completed'))}
    </main>
  );
}
