import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { eventsApi } from '../services/api';
import { PlusCircle, Calendar, Edit, Trash2, MapPin, Eye, AlertCircle } from 'lucide-react';
import { Modal } from '../components/Modal';

export const MyEventsPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [eventToDelete, setEventToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchMyEvents = async () => {
    try {
      setLoading(true);
      const res = await eventsApi.getMyEvents();
      if (res.success && res.data) {
        setEvents(res.data);
      }
    } catch (err) {
      setError(err.message || 'Error al cargar tus eventos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyEvents();
  }, []);

  const openDeleteModal = (event) => {
    setEventToDelete(event);
    setIsDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!eventToDelete) return;
    setDeleting(true);
    try {
      await eventsApi.delete(eventToDelete._id);
      setIsDeleteModalOpen(false);
      setEventToDelete(null);
      fetchMyEvents();
    } catch (err) {
      alert(`Error al eliminar: ${err.message}`);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="main-content">
      <div className="container">
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div>
            <h1>Mis Eventos Organizados</h1>
            <p style={{ color: 'var(--text-muted)' }}>
              Gestiona, actualiza o revisa el estado de todos tus eventos creados.
            </p>
          </div>

          <Link to="/events/new" className="btn btn-primary">
            <PlusCircle size={18} />
            Crear Evento
          </Link>
        </div>

        {error && (
          <div className="alert alert-error">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <p style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
            Cargando tus eventos...
          </p>
        ) : events.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '4rem 1rem',
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border)'
          }}>
            <Calendar size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
            <h3>Aún no has creado ningún evento</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Publica tu primer evento y compártelo con la comunidad.
            </p>
            <Link to="/events/new" className="btn btn-primary">
              Publicar un Evento Ahora
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {events.map((event) => {
              const formattedDate = new Date(event.date).toLocaleDateString('es-ES', {
                weekday: 'short',
                day: 'numeric',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              });

              return (
                <div
                  key={event._id}
                  className="card"
                  style={{
                    padding: '1.25rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', minWidth: '280px', flex: 1 }}>
                    <div style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: 'var(--radius)',
                      backgroundColor: event.category?.color || '#3b82f6',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                      flexShrink: 0
                    }}>
                      <Calendar size={28} />
                    </div>

                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                        {event.category && (
                          <span className="badge" style={{ backgroundColor: `${event.category.color}22`, color: event.category.color }}>
                            {event.category.name}
                          </span>
                        )}
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {formattedDate}
                        </span>
                      </div>
                      <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{event.title}</h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                        <MapPin size={13} />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Link
                      to={`/events/${event._id}`}
                      className="btn btn-secondary btn-sm"
                      title="Ver vista pública"
                    >
                      <Eye size={16} />
                      Ver
                    </Link>
                    <Link
                      to={`/events/${event._id}/edit`}
                      className="btn btn-secondary btn-sm"
                      title="Editar evento"
                    >
                      <Edit size={16} />
                      Editar
                    </Link>
                    <button
                      onClick={() => openDeleteModal(event)}
                      className="btn btn-danger btn-sm"
                      title="Eliminar evento"
                    >
                      <Trash2 size={16} />
                      Eliminar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => !deleting && setIsDeleteModalOpen(false)}
        title="Eliminar Evento"
      >
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          ¿Estás seguro de que deseas eliminar permanentemente el evento <strong>"{eventToDelete?.title}"</strong>?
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
            {deleting ? 'Eliminando...' : 'Sí, eliminar'}
          </button>
        </div>
      </Modal>
    </div>
  );
};
