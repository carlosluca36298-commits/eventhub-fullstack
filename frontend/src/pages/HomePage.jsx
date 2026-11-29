import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { eventsApi, categoriesApi } from '../services/api';
import { EventCard } from '../components/EventCard';
import { Search, Filter, Calendar, AlertCircle, RefreshCw } from 'lucide-react';

export const HomePage = () => {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get('category') || '';
  const searchQuery = searchParams.get('search') || '';
  const page = parseInt(searchParams.get('page') || '1', 10);

  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });

  // Cargar categorías disponibles
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await categoriesApi.getAll();
        if (res.success && res.data) {
          setCategories(res.data);
        }
      } catch (err) {
        console.error('Error al cargar categorías:', err.message);
      }
    };
    fetchCategories();
  }, []);

  // Cargar eventos según filtros
  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await eventsApi.getAll({
          category: selectedCategory,
          search: searchQuery,
          page,
          limit: 12
        });
        if (res.success && res.data) {
          setEvents(res.data);
          if (res.pagination) {
            setPagination(res.pagination);
          }
        }
      } catch (err) {
        setError(err.message || 'Error al conectar con el servidor');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [selectedCategory, searchQuery, page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const value = form.search.value.trim();
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set('search', value);
    } else {
      newParams.delete('search');
    }
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handleCategorySelect = (categoryId) => {
    const newParams = new URLSearchParams(searchParams);
    if (selectedCategory === categoryId) {
      newParams.delete('category');
    } else {
      newParams.set('category', categoryId);
    }
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handlePageChange = (newPage) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', newPage.toString());
    setSearchParams(newParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="main-content">
      <div className="container">
        {/* Banner de Bienvenida */}
        <div style={{
          background: 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)',
          borderRadius: 'var(--radius-lg)',
          padding: '2.5rem 1.5rem',
          color: '#ffffff',
          marginBottom: '2.5rem',
          textAlign: 'center',
          boxShadow: 'var(--shadow)'
        }}>
          <h1 style={{ color: '#ffffff', marginBottom: '0.75rem' }}>
            Descubre y Gestiona Eventos Únicos
          </h1>
          <p style={{
            fontSize: '1.05rem',
            opacity: 0.9,
            maxWidth: '650px',
            margin: '0 auto 1.75rem auto'
          }}>
            Conferencias, talleres, festivales y encuentros comunitarios. Conecta con organizadores y asegura tu lugar.
          </p>

          {/* Barra de Búsqueda */}
          <form
            onSubmit={handleSearchSubmit}
            style={{
              maxWidth: '560px',
              margin: '0 auto',
              display: 'flex',
              gap: '0.5rem',
              backgroundColor: '#ffffff',
              padding: '0.375rem',
              borderRadius: 'var(--radius)',
              boxShadow: 'var(--shadow-lg)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', paddingLeft: '0.75rem', color: 'var(--text-muted)' }}>
              <Search size={18} />
            </div>
            <input
              type="text"
              name="search"
              defaultValue={searchQuery}
              placeholder="Buscar por título, lugar o temática..."
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                fontSize: '0.9rem',
                color: 'var(--text-main)',
                padding: '0.5rem'
              }}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              Buscar
            </button>
          </form>
        </div>

        {/* Filtros por Categoría */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '0.75rem',
            fontWeight: 600,
            fontSize: '0.9rem',
            color: 'var(--text-muted)'
          }}>
            <Filter size={16} />
            <span>Filtrar por categoría:</span>
          </div>

          <div style={{
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={() => handleCategorySelect('')}
              className={`btn btn-sm ${!selectedCategory ? 'btn-primary' : 'btn-secondary'}`}
              style={{ borderRadius: 'var(--radius-full)' }}
            >
              Todas ({categories.length})
            </button>

            {categories.map((cat) => {
              const isSelected = selectedCategory === cat._id;
              return (
                <button
                  key={cat._id}
                  onClick={() => handleCategorySelect(cat._id)}
                  className="btn btn-sm"
                  style={{
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: isSelected ? cat.color : '#ffffff',
                    color: isSelected ? '#ffffff' : 'var(--text-main)',
                    borderColor: isSelected ? cat.color : 'var(--border)'
                  }}
                >
                  <span style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: isSelected ? '#ffffff' : cat.color,
                    display: 'inline-block'
                  }}></span>
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Estado de Carga */}
        {loading && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '4rem 0',
            color: 'var(--text-muted)'
          }}>
            <RefreshCw size={32} className="spin" style={{ marginBottom: '1rem', animation: 'spin 1s linear infinite' }} />
            <p>Cargando eventos...</p>
            <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
          </div>
        )}

        {/* Estado de Error */}
        {error && (
          <div className="alert alert-error">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {/* Listado de Eventos */}
        {!loading && !error && events.length > 0 && (
          <>
            <div style={{ marginBottom: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              Mostrando {events.length} de {pagination.total} eventos encontrados
            </div>

            <div className="grid-events">
              {events.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>

            {/* Paginación */}
            {pagination.totalPages > 1 && (
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '0.5rem',
                marginTop: '3rem'
              }}>
                <button
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page <= 1}
                  className="btn btn-secondary btn-sm"
                >
                  Anterior
                </button>

                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', padding: '0 0.5rem' }}>
                  Página {page} de {pagination.totalPages}
                </span>

                <button
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page >= pagination.totalPages}
                  className="btn btn-secondary btn-sm"
                >
                  Siguiente
                </button>
              </div>
            )}
          </>
        )}

        {/* Sin Resultados */}
        {!loading && !error && events.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '4rem 1rem',
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border)'
          }}>
            <Calendar size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ marginBottom: '0.5rem' }}>No se encontraron eventos</h3>
            <p style={{ color: 'var(--text-muted)', maxWidth: '400px', margin: '0 auto 1.5rem auto' }}>
              No hay eventos que coincidan con los filtros seleccionados o todavía no se han publicado eventos en esta sección.
            </p>
            <button
              onClick={() => setSearchParams({})}
              className="btn btn-secondary"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
