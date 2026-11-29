import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="main-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="container" style={{ maxWidth: '440px', textAlign: 'center', padding: '3rem 1rem' }}>
        <HelpCircle size={64} color="var(--primary)" style={{ margin: '0 auto 1.5rem auto' }} />
        <h1 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>404 - Página no encontrada</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.75rem' }}>
          La página o ruta que intentas visitar no existe o fue movida.
        </p>
        <Link to="/" className="btn btn-primary">
          Volver a la Página Principal
        </Link>
      </div>
    </div>
  );
};
