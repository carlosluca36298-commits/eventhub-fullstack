import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventsApi, categoriesApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Save, ArrowLeft, AlertCircle } from 'lucide-react';

export const EditEventPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    date: '',
    location: '',
    capacity: 50,
    price: 0,
    imageUrl: '',
    description: '',
    status: 'published'
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [catRes, eventRes] = await Promise.all([
          categoriesApi.getAll(),
          eventsApi.getById(id)
        ]);

        if (catRes.success && catRes.data) {
          setCategories(catRes.data);
        }

        if (eventRes.success && eventRes.data) {
          const ev = eventRes.data;

          // Validar permisos
          const isOwner = user && ev.organizer && (user.id === ev.organizer._id || user._id === ev.organizer._id);
          if (!isOwner && !isAdmin) {
            navigate(`/events/${id}`, { replace: true });
            return;
          }

          // Formatear fecha para datetime-local (YYYY-MM-DDTHH:mm)
          const dateObj = new Date(ev.date);
          const formattedDate = new Date(dateObj.getTime() - dateObj.getTimezoneOffset() * 60000)
            .toISOString()
            .slice(0, 16);

          setFormData({
            title: ev.title || '',
            category: ev.category?._id || ev.category || '',
            date: formattedDate,
            location: ev.location || '',
            capacity: ev.capacity || 50,
            price: ev.price || 0,
            imageUrl: ev.imageUrl || '',
            description: ev.description || '',
            status: ev.status || 'published'
          });
        }
      } catch (err) {
        setError(err.message || 'Error al cargar los datos del evento');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id, user, isAdmin, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const payload = {
        ...formData,
        capacity: Number(formData.capacity),
        price: Number(formData.price),
        date: new Date(formData.date).toISOString()
      };

      await eventsApi.update(id, payload);
      navigate(`/events/${id}`);
    } catch (err) {
      setError(err.message || 'Error al actualizar el evento');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="main-content">
        <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
          <p style={{ color: 'var(--text-muted)' }}>Cargando datos del evento...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="container" style={{ maxWidth: '720px' }}>
        <div style={{ marginBottom: '2rem' }}>
          <button
            onClick={() => navigate(-1)}
            className="btn btn-secondary btn-sm"
            style={{ marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.375rem' }}
          >
            <ArrowLeft size={16} />
            <span>Volver</span>
          </button>
          <h1>Editar Evento</h1>
          <p style={{ color: 'var(--text-muted)' }}>Modifica los campos del evento.</p>
        </div>

        {error && (
          <div className="alert alert-error">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        <div className="card" style={{ padding: '2rem' }}>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="title">Título del evento *</label>
              <input
                id="title"
                name="title"
                type="text"
                required
                minLength={3}
                maxLength={100}
                className="form-input"
                value={formData.title}
                onChange={handleChange}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="category">Categoría *</label>
                <select
                  id="category"
                  name="category"
                  required
                  className="form-select"
                  value={formData.category}
                  onChange={handleChange}
                >
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="date">Fecha y Hora *</label>
                <input
                  id="date"
                  name="date"
                  type="datetime-local"
                  required
                  className="form-input"
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="location">Ubicación / Dirección *</label>
              <input
                id="location"
                name="location"
                type="text"
                required
                className="form-input"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="capacity">Capacidad máxima *</label>
                <input
                  id="capacity"
                  name="capacity"
                  type="number"
                  min="1"
                  required
                  className="form-input"
                  value={formData.capacity}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="price">Precio (USD) *</label>
                <input
                  id="price"
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  className="form-input"
                  value={formData.price}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="imageUrl">URL de la Imagen de Portada</label>
              <input
                id="imageUrl"
                name="imageUrl"
                type="url"
                className="form-input"
                value={formData.imageUrl}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="status">Estado del Evento</label>
              <select
                id="status"
                name="status"
                className="form-select"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="published">Publicado</option>
                <option value="draft">Borrador</option>
                <option value="cancelled">Cancelado</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="description">Descripción completa *</label>
              <textarea
                id="description"
                name="description"
                required
                minLength={10}
                className="form-textarea"
                rows={5}
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="btn btn-secondary"
                disabled={submitting}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
              >
                <Save size={18} />
                {submitting ? 'Guardando...' : 'Guardar Cambios'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
