import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { eventsApi, categoriesApi } from '../services/api';
import { PlusCircle, Calendar, AlertCircle } from 'lucide-react';

export const CreateEventPage = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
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
    description: ''
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await categoriesApi.getAll();
        if (res.success && res.data) {
          setCategories(res.data);
          if (res.data.length > 0) {
            setFormData((prev) => ({ ...prev, category: res.data[0]._id }));
          }
        }
      } catch (err) {
        setError('Error al cargar las categorías');
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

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

      const res = await eventsApi.create(payload);
      if (res.success && res.data) {
        navigate(`/events/${res.data._id}`);
      }
    } catch (err) {
      setError(err.message || 'Error al crear el evento');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="main-content">
      <div className="container" style={{ maxWidth: '720px' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1>Crear Nuevo Evento</h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Completa la información para publicar un nuevo evento en la plataforma.
          </p>
        </div>

        {error && (
          <div className="alert alert-error">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        <div className="card" style={{ padding: '2rem' }}>
          <form onSubmit={handleSubmit}>
            {/* Título */}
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
                placeholder="Ej: Conferencia Anual de Inteligencia Artificial"
                value={formData.title}
                onChange={handleChange}
              />
            </div>

            {/* Categoría y Fecha */}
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
                  disabled={loadingCategories}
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

            {/* Ubicación */}
            <div className="form-group">
              <label className="form-label" htmlFor="location">Ubicación / Dirección *</label>
              <input
                id="location"
                name="location"
                type="text"
                required
                className="form-input"
                placeholder="Ej: Av. Libertador 1234 o Enlace de Zoom"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            {/* Capacidad y Precio */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="capacity">Capacidad máxima (asistentes) *</label>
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
                <label className="form-label" htmlFor="price">Precio de entrada (USD) *</label>
                <input
                  id="price"
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  className="form-input"
                  placeholder="0 para evento gratuito"
                  value={formData.price}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* URL de Imagen */}
            <div className="form-group">
              <label className="form-label" htmlFor="imageUrl">URL de la Imagen de Portada (Opcional)</label>
              <input
                id="imageUrl"
                name="imageUrl"
                type="url"
                className="form-input"
                placeholder="https://images.unsplash.com/..."
                value={formData.imageUrl}
                onChange={handleChange}
              />
            </div>

            {/* Descripción */}
            <div className="form-group">
              <label className="form-label" htmlFor="description">Descripción completa *</label>
              <textarea
                id="description"
                name="description"
                required
                minLength={10}
                className="form-textarea"
                rows={5}
                placeholder="Describe el programa, expositores, requisitos y cronograma del evento..."
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            {/* Botones de acción */}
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
                <PlusCircle size={18} />
                {submitting ? 'Publicando...' : 'Publicar Evento'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
