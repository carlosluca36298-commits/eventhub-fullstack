import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { authApi } from '../services/api';
import { CheckCircle2, AlertCircle, RefreshCw, LogIn } from 'lucide-react';

export const VerifyEmailPage = () => {
  const { token } = useParams();
  const [status, setStatus] = useState('loading'); // 'loading' | 'success' | 'error'
  const [message, setMessage] = useState('');

  useEffect(() => {
    const activateAccount = async () => {
      if (!token) {
        setStatus('error');
        setMessage('Token de verificación no proporcionado.');
        return;
      }

      try {
        const res = await authApi.verifyEmail(token);
        setStatus('success');
        setMessage(res.message || '¡Tu cuenta ha sido activada con éxito!');
      } catch (err) {
        setStatus('error');
        setMessage(err.message || 'El enlace de verificación no es válido o ha expirado.');
      }
    };

    activateAccount();
  }, [token]);

  return (
    <div className="main-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="container" style={{ maxWidth: '480px' }}>
        <div className="card" style={{ padding: '2.5rem', textAlign: 'center' }}>
          {status === 'loading' && (
            <div>
              <RefreshCw
                size={48}
                color="var(--primary)"
                style={{ animation: 'spin 1s linear infinite', margin: '0 auto 1.5rem auto' }}
              />
              <h2 style={{ marginBottom: '0.5rem' }}>Verificando cuenta...</h2>
              <p style={{ color: 'var(--text-muted)' }}>Por favor espera un momento mientras validamos tu token.</p>
              <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
            </div>
          )}

          {status === 'success' && (
            <div>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: '#ecfdf5',
                color: 'var(--success)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem auto'
              }}>
                <CheckCircle2 size={36} />
              </div>
              <h2 style={{ marginBottom: '0.75rem', color: 'var(--dark)' }}>¡Cuenta Verificada!</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '2rem' }}>
                {message}
              </p>
              <Link to="/login" className="btn btn-primary" style={{ width: '100%' }}>
                <LogIn size={18} />
                Iniciar Sesión Ahora
              </Link>
            </div>
          )}

          {status === 'error' && (
            <div>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: '#fef2f2',
                color: 'var(--danger)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem auto'
              }}>
                <AlertCircle size={36} />
              </div>
              <h2 style={{ marginBottom: '0.75rem', color: 'var(--dark)' }}>Verificación Fallida</h2>
              <p style={{ color: 'var(--danger)', lineHeight: 1.6, marginBottom: '2rem' }}>
                {message}
              </p>
              <Link to="/login" className="btn btn-secondary" style={{ width: '100%' }}>
                Ir a Iniciar Sesión
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
