import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { eventsApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Modal } from '../components/Modal';
import {
  Calendar,
  MapPin,
  Users,
  DollarSign,
  Tag,
  ArrowLeft,
  Edit,
  Trash2,
  Clock,
  User,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';

export const EventDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin } = useAuth();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await eventsApi.getById(id);
        if (res.success && res.data) {
          setEvent(res.data);
        }
      } catch (err) {
        setError(err.message || 'Error al cargar los detalles del evento');
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await eventsApi.delete(id);
      setIsDeleteModalOpen(false);
      navigate('/', { replace: true });
    } catch (err) {
      alert(`Error al eliminar el evento: ${err.message}`);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="main-content">
        <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
          <p style={{ color: 'var(--text-muted)' }}>Cargando evento...</p>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="main-content">
        <div className="container" style={{ maxWidth: '600px', textAlign: 'center', padding: '4rem 1rem' }}>
          <AlertCircle size={48} color="var(--danger)" style={{ marginBottom: '1rem' }} />
          <h2>Evento no encontrado</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{error || 'El evento no existe o fue eliminado.'}</p>
          <Link to="/" className="btn btn-primary">Volver al inicio</Link>
        </div>
      </div>
    );
  }

  const isOwner = user && event.organizer && (user.id === event.organizer._id || user._id === event.organizer._id);
  const canModify = isAuthenticated && (isOwner || isAdmin);

  const eventDate = new Date(event.date);
  const dateStr = eventDate.toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  const timeStr = eventDate.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit'
  });

  const categoryColor = event.category?.color || '#3b82f6';

  return (
    <div className="main-content">
      <div className="container" style={{ maxWidth: '900px' }}>
        {/* Botón Volver */}
        <div style={{ marginBottom: '1.5rem' }}>
          <button
            onClick={() => navigate(-1)}
            className="btn btn-secondary btn-sm"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem' }}
          >
            <ArrowLeft size={16} />
            <span>Volver</span>
          </button>
        </div>

        {/* Portada / Banner */}
        <div style={{
          height: '320px',
          backgroundColor: '#f1f5f9',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          position: 'relative',
          marginBottom: '2rem',
          boxShadow: 'var(--shadow)'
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
            background: `linear-gradient(135deg, ${categoryColor}44 0%, ${categoryColor}99 100%)`,
            color: '#ffffff'
          }}>
            <Calendar size={64} />
          </div>

          {/* Badges Flotantes */}
          {event.category && (
            <span
              className="badge"
              style={{
                position: 'absolute',
                top: '16px',
                left: '16px',
                backgroundColor: categoryColor,
                color: '#ffffff',
                fontSize: '0.875rem',
                padding: '0.375rem 0.875rem'
              }}
            >
              <Tag size={14} />
              {event.category.name}
            </span>
          )}

          <span
            className="badge"
            style={{
              position: 'absolute',
              bottom: '16px',
              right: '16px',
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              color: '#ffffff',
              fontSize: '1rem',
              padding: '0.5rem 1rem'
            }}
          >
            {event.price === 0 ? 'Entrada Gratuita' : `Valor: $${Number(event.price).toFixed(2)}`}
          </span>
        </div>

        {/* Título y Acciones de Autor */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1.5rem'
        }}>
          <h1 style={{ flex: 1, minWidth: '280px' }}>{event.title}</h1>

          {canModify && (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Link to={`/events/${id}/edit`} className="btn btn-secondary btn-sm">
                <Edit size={16} />
                Editar
              </Link>
              <button
                onClick={() => setIsDeleteModalOpen(true)}
                className="btn btn-danger btn-sm"
              >
                <Trash2 size={16} />
                Eliminar
              </button>
            </div>
          )}
        </div>

        {/* Grid de Información Clave */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div className="card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ padding: '0.5rem', borderRadius: 'var(--radius)', backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
              <Calendar size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Fecha</div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', textTransform: 'capitalize' }}>{dateStr}</div>
            </div>
          </div>

          <div className="card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ padding: '0.5rem', borderRadius: 'var(--radius)', backgroundColor: '#ecfdf5', color: '#10b981' }}>
              <Clock size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Hora</div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{timeStr} hs</div>
            </div>
          </div>

          <div className="card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ padding: '0.5rem', borderRadius: 'var(--radius)', backgroundColor: '#fef3c7', color: '#d97706' }}>
              <MapPin size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Ubicación</div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{event.location}</div>
            </div>
          </div>

          <div className="card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ padding: '0.5rem', borderRadius: 'var(--radius)', backgroundColor: '#f3e8ff', color: '#8b5cf6' }}>
              <Users size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Capacidad Total</div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{event.capacity} asistentes</div>
            </div>
          </div>
        </div>

        {/* Descripción Detallada */}
        <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Acerca de este evento</h2>
          <div style={{
            lineHeight: 1.8,
            color: 'var(--text-main)',
            whiteSpace: 'pre-line',
            fontSize: '1rem'
          }}>
            {event.description}
          </div>
        </div>

        {/* Organizador */}
        {event.organizer && (
          <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '1.25rem'
            }}>
              {event.organizer.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Organizado por</div>
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>{event.organizer.name}</div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{event.organizer.email}</div>
            </div>
          </div>
        )}
      </div>

      {/* Modal de Confirmación de Eliminación */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => !deleting && setIsDeleteModalOpen(false)}
        title="Confirmar eliminación"
      >
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          ¿Estás seguro de que deseas eliminar permanentemente el evento <strong>"{event.title}"</strong>? Esta acción no se puede deshacer.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button
            onClick={() => setIsDeleteModalOpen(false)}
            disabled={deleting}
            className="btn btn-secondary"
          >
            Cancelar
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="btn btn-danger-solid"
          >
            {deleting ? 'Eliminando...' : 'Sí, eliminar evento'}
          </button>
        </div>
      </Modal>
    </div>
  );
};
