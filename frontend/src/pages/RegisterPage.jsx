import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, User, Mail, Lock, AlertCircle, CheckCircle2, Inbox } from 'lucide-react';

export const RegisterPage = () => {
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [registeredSuccess, setRegisteredSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await register(name, email, password);
      setRegisteredSuccess(true);
    } catch (err) {
      setError(err.message || 'Error al registrar usuario');
    } finally {
      setLoading(false);
    }
  };

  if (registeredSuccess) {
    return (
      <div className="main-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="container" style={{ maxWidth: '480px' }}>
          <div className="card" style={{ padding: '2.5rem', textAlign: 'center' }}>
            <div style={{
              width: '64px',
              height: '64px',
              backgroundColor: '#ecfdf5',
              color: 'var(--success)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto'
            }}>
              <Inbox size={32} />
            </div>

            <h1 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>¡Revisa tu correo electrónico!</h1>
            
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              Hemos enviado un enlace de activación a <strong>{email}</strong>. Por favor, haz clic en el enlace para verificar tu cuenta antes de iniciar sesión.
            </p>

            <div className="alert alert-info" style={{ textAlign: 'left', fontSize: '0.8125rem', marginBottom: '1.5rem' }}>
              <span>
                💡 <strong>Nota para desarrollo:</strong> Si no utilizaste un servicio SMTP real, el enlace de verificación se imprimió directamente en la consola del servidor backend (o en el preview de Ethereal).
              </span>
            </div>

            <Link to="/login" className="btn btn-primary" style={{ width: '100%' }}>
              Ir a Iniciar Sesión
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="container" style={{ maxWidth: '440px' }}>
        <div className="card" style={{ padding: '2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
            <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Crear Cuenta</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              Regístrate para organizar tus propios eventos
            </p>
          </div>

          {error && (
            <div className="alert alert-error">
              <AlertCircle size={20} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="name">Nombre Completo</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={50}
                  className="form-input"
                  style={{ paddingLeft: '2.5rem' }}
                  placeholder="Tu Nombre"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <User size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '10px', top: '11px' }} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">Correo Electrónico</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="email"
                  type="email"
                  required
                  className="form-input"
                  style={{ paddingLeft: '2.5rem' }}
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Mail size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '10px', top: '11px' }} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Contraseña (Mínimo 6 caracteres)</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="password"
                  type="password"
                  required
                  minLength={6}
                  className="form-input"
                  style={{ paddingLeft: '2.5rem' }}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Lock size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '10px', top: '11px' }} />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '0.5rem' }}
            >
              <UserPlus size={18} />
              {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            ¿Ya tienes una cuenta?{' '}
            <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>
              Inicia sesión
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
