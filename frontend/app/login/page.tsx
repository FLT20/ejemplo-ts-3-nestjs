'use client';
import { useState } from 'react';

export default function LoginPage() {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');

  const login = () => {
    if (user === 'usuario' && pass === '12345') {
      localStorage.setItem('token', 'JWT_FLT_DEMO');
      alert('Bienvenido a Tienda FLT');
      window.location.href = '/';
    } else {
      alert('Error en credenciales');
    }
  };

  return (
    <div style={{ padding: '50px', display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px', margin: 'auto' }}>
      <h2>Tienda FLT - Login</h2>
      <input placeholder="usuario" onChange={e => setUser(e.target.value)} />
      <input type="password" placeholder="12345" onChange={e => setPass(e.target.value)} />
      <button onClick={login} style={{ background: '#003893', color: 'white', padding: '10px' }}>Entrar</button>
    </div>
  );
}
