import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../services/api';
import { LogIn, Mail, Lock, AlertCircle, CheckCircle2, Send } from 'lucide-react';

export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [resendStatus, setResendStatus] = useState(null);
  const [resending, setResending] = useState(false);

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResendStatus(null);

    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!email) {
      setError('Ingresa tu correo para reenviar la activación');
      return;
    }
    setResending(true);
    setError(null);
    try {
      const res = await authApi.resendVerification(email);
      setResendStatus(res.message || 'Correo reenviado. Revisa tu bandeja de entrada.');
    } catch (err) {
      setError(err.message || 'No se pudo reenviar la activación.');
    } finally {
      setResending(false);
    }
  };

  const fillCredentials = (demoEmail) => {
    setEmail(demoEmail);
    setPassword('Password123!');
  };

  return (
    <div className="main-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="container" style={{ maxWidth: '440px' }}>
        <div className="card" style={{ padding: '2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
            <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Iniciar Sesión</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              Accede a tu cuenta para crear y gestionar eventos
            </p>
          </div>

          {error && (
            <div className="alert alert-error">
              <AlertCircle size={20} style={{ flexShrink: 0 }} />
              <div>
                <span>{error}</span>
                {error.includes('verificada') && (
                  <button
                    type="button"
                    onClick={handleResendVerification}
                    disabled={resending}
                    className="btn btn-sm btn-secondary"
                    style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                  >
                    <Send size={12} />
                    {resending ? 'Reenviando...' : 'Reenviar enlace de activación'}
                  </button>
                )}
              </div>
            </div>
          )}

          {resendStatus && (
            <div className="alert alert-success">
              <CheckCircle2 size={20} />
              <span>{resendStatus}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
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
              <label className="form-label" htmlFor="password">Contraseña</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="password"
                  type="password"
                  required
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
              <LogIn size={18} />
              {loading ? 'Ingresando...' : 'Entrar'}
            </button>
          </form>

          {/* Cuentas de demostración rápida */}
          <div style={{
            marginTop: '1.5rem',
            padding: '1rem',
            backgroundColor: 'var(--bg-main)',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--border)',
            fontSize: '0.8125rem'
          }}>
            <div style={{ fontWeight: 600, marginBottom: '0.5rem', color: 'var(--dark)' }}>
              ⚡ Cuentas de Demostración (Evaluación):
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => fillCredentials('admin@eventhub.com')}
                className="btn btn-secondary btn-sm"
              >
                Admin
              </button>
              <button
                type="button"
                onClick={() => fillCredentials('organizador@eventhub.com')}
                className="btn btn-secondary btn-sm"
              >
                Organizador
              </button>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            ¿No tienes una cuenta?{' '}
            <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>
              Regístrate aquí
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
