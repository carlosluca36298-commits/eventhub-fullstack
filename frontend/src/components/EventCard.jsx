import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, DollarSign, Tag, ArrowRight } from 'lucide-react';

export const EventCard = ({ event }) => {
  const formattedDate = new Date(event.date).toLocaleDateString('es-ES', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const categoryColor = event.category?.color || '#3b82f6';

  return (
    <div className="card card-hover" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Imagen o portada */}
      <div style={{
        height: '180px',
        backgroundColor: '#f1f5f9',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {event.imageUrl ? (
          <img
            src={event.imageUrl}
            alt={event.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div style={{
          display: event.imageUrl ? 'none' : 'flex',
          width: '100%',
          height: '100%',
          alignItems: 'center',
          justifyContent: 'center',
          background: `linear-gradient(135deg, ${categoryColor}22 0%, ${categoryColor}66 100%)`,
          color: categoryColor
        }}>
          <Calendar size={48} />
        </div>

        {/* Badge de Categoría */}
        {event.category && (
          <span
            className="badge"
            style={{
              position: 'absolute',
              top: '12px',
              left: '12px',
              backgroundColor: categoryColor,
              color: '#ffffff',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <Tag size={12} />
            {event.category.name}
          </span>
        )}

        {/* Badge de Precio */}
        <span
          className="badge"
          style={{
            position: 'absolute',
            bottom: '12px',
            right: '12px',
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            color: '#ffffff',
            backdropFilter: 'blur(4px)'
          }}
        >
          {event.price === 0 ? 'Gratis' : `$${Number(event.price).toFixed(2)}`}
        </span>
      </div>

      {/* Contenido del evento */}
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.375rem',
          fontSize: '0.8125rem',
          color: 'var(--primary)',
          fontWeight: 600,
          marginBottom: '0.5rem'
        }}>
          <Calendar size={14} />
          <span>{formattedDate}</span>
        </div>

        <h3 style={{
          fontSize: '1.125rem',
          marginBottom: '0.5rem',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {event.title}
        </h3>

        <p style={{
          color: 'var(--text-muted)',
          fontSize: '0.875rem',
          marginBottom: '1rem',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          flex: 1
        }}>
          {event.description}
        </p>

        {/* Meta información */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.375rem',
          paddingTop: '0.875rem',
          borderTop: '1px solid var(--border)',
          fontSize: '0.8125rem',
          color: 'var(--text-muted)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
            <MapPin size={14} />
            <span style={{
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}>
              {event.location}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
            <Users size={14} />
            <span>Capacidad: {event.capacity} asistentes</span>
          </div>
        </div>

        {/* Botón de acción */}
        <div style={{ marginTop: '1.25rem' }}>
          <Link
            to={`/events/${event._id}`}
            className="btn btn-secondary"
            style={{ width: '100%', justifyContent: 'space-between' }}
          >
            <span>Ver detalles</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};
