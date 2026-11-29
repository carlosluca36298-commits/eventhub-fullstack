import React from 'react';
import { Calendar, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#ffffff',
      borderTop: '1px solid var(--border)',
      padding: '2.5rem 0',
      marginTop: 'auto'
    }}>
      <div className="container" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.25rem',
        textAlign: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--primary)' }}>
          <Calendar size={20} />
          <span>EventHub</span>
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', maxWidth: '600px' }}>
          Trabajo Integrador Final Full-Stack (React + Express + MongoDB). Arquitectura en 4 capas estrictas, autenticación JWT Bearer y verificación por correo electrónico.
        </p>

        <div style={{ color: 'var(--text-muted)', fontSize: '0.8125rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <span>Desarrollado con</span>
          <Heart size={14} color="#ef4444" fill="#ef4444" />
          <span>para la evaluación técnica final</span>
        </div>
      </div>
    </footer>
  );
};
