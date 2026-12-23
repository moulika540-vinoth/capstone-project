import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function AuthPage({ register }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const field = (key, label, type = 'text') => (
    <label>{label}
      <input type={type} required minLength={key === 'password' ? 6 : undefined}
        value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} />
    </label>
  );

  async function submit(e) {
    e.preventDefault();
    try {
      const data = await api(register ? '/auth/register' : '/auth/login', 'POST', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('name', data.name);
      navigate('/');
    } catch (err) { setError(err.message); }
  }

  return (
    <main>
      <h1>Smart Study Planner</h1>
      <form onSubmit={submit}>
        <h2>{register ? 'Create account' : 'Log in'}</h2>
        {register && field('name', 'Name')}
        {field('email', 'Email', 'email')}
        {field('password', 'Password', 'password')}
        {error && <p className="error">{error}</p>}
        <button>{register ? 'Register' : 'Log in'}</button>
        <Link to={register ? '/login' : '/register'}>{register ? 'I already have an account' : 'Create an account'}</Link>
      </form>
    </main>
  );
}
