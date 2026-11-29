import React, { useState, useEffect } from 'react';
import { categoriesApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Modal } from '../components/Modal';
import { Tag, Plus, Edit, Trash2, AlertCircle, CheckCircle2, Lock } from 'lucide-react';

export const CategoriesPage = () => {
  const { isAuthenticated } = useAuth();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // Estados de Modales
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: '#3b82f6',
    icon: 'tag'
  });

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await categoriesApi.getAll();
      if (res.success && res.data) {
        setCategories(res.data);
      }
    } catch (err) {
      setError(err.message || 'Error al cargar categorías');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const openCreateModal = () => {
    setEditingCategory(null);
    setFormData({ name: '', description: '', color: '#3b82f6', icon: 'tag' });
    setError(null);
    setIsFormModalOpen(true);
  };

  const openEditModal = (cat) => {
    setEditingCategory(cat);
    setFormData({
      name: cat.name || '',
      description: cat.description || '',
      color: cat.color || '#3b82f6',
      icon: cat.icon || 'tag'
    });
    setError(null);
    setIsFormModalOpen(true);
  };

  const openDeleteModal = (cat) => {
    setCategoryToDelete(cat);
    setError(null);
    setIsDeleteModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      if (editingCategory) {
        await categoriesApi.update(editingCategory._id, formData);
        setSuccessMsg('Categoría actualizada exitosamente');
      } else {
        await categoriesApi.create(formData);
        setSuccessMsg('Categoría creada exitosamente');
      }
      setIsFormModalOpen(false);
      fetchCategories();
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err) {
      setError(err.message || 'Error al procesar la categoría');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteSubmit = async () => {
    if (!categoryToDelete) return;
    setSubmitting(true);
    setError(null);
    try {
      await categoriesApi.delete(categoryToDelete._id);
      setIsDeleteModalOpen(false);
      setCategoryToDelete(null);
      setSuccessMsg('Categoría eliminada exitosamente');
      fetchCategories();
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err) {
      setError(err.message || 'Error al eliminar la categoría');
      setIsDeleteModalOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="main-content">
      <div className="container" style={{ maxWidth: '960px' }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div>
            <h1>Gestión de Categorías</h1>
            <p style={{ color: 'var(--text-muted)' }}>
              Entidad relacionada que agrupa y clasifica todos los eventos del sistema.
            </p>
          </div>

          {isAuthenticated ? (
            <button onClick={openCreateModal} className="btn btn-primary">
              <Plus size={18} />
              Nueva Categoría
            </button>
          ) : (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: 'var(--text-muted)',
              fontSize: '0.85rem'
            }}>
              <Lock size={16} />
              <span>Inicia sesión para crear o modificar categorías</span>
            </div>
          )}
        </div>

        {/* Notificaciones */}
        {successMsg && (
          <div className="alert alert-success">
            <CheckCircle2 size={20} />
            <span>{successMsg}</span>
          </div>
        )}

        {error && (
          <div className="alert alert-error">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {/* Listado de Categorías */}
        {loading ? (
          <p style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
            Cargando categorías...
          </p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {categories.map((cat) => (
              <div
                key={cat._id}
                className="card card-hover"
                style={{
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderTop: `4px solid ${cat.color || '#3b82f6'}`
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontWeight: 700,
                      fontSize: '1.125rem'
                    }}>
                      <span style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        backgroundColor: cat.color || '#3b82f6'
                      }}></span>
                      {cat.name}
                    </div>

                    <span className="badge" style={{ backgroundColor: `${cat.color}22`, color: cat.color }}>
                      {cat.color}
                    </span>
                  </div>

                  <p style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.875rem',
                    lineHeight: 1.5,
                    marginBottom: '1.25rem'
                  }}>
                    {cat.description || 'Sin descripción detallada.'}
                  </p>
                </div>

                {isAuthenticated && (
                  <div style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: '0.5rem',
                    paddingTop: '0.875rem',
                    borderTop: '1px solid var(--border)'
                  }}>
                    <button
                      onClick={() => openEditModal(cat)}
                      className="btn btn-secondary btn-sm"
                      title="Editar categoría"
                    >
                      <Edit size={14} />
                      Editar
                    </button>
                    <button
                      onClick={() => openDeleteModal(cat)}
                      className="btn btn-danger btn-sm"
                      title="Eliminar categoría"
                    >
                      <Trash2 size={14} />
                      Eliminar
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal de Crear / Editar Categoría */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => !submitting && setIsFormModalOpen(false)}
        title={editingCategory ? 'Editar Categoría' : 'Nueva Categoría'}
      >
        <form onSubmit={handleFormSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="cat-name">Nombre de la categoría *</label>
            <input
              id="cat-name"
              type="text"
              required
              minLength={2}
              maxLength={40}
              className="form-input"
              placeholder="Ej: Gastronomía & Coctelería"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="cat-color">Color identificador *</label>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <input
                id="cat-color"
                type="color"
                style={{ width: '48px', height: '40px', border: 'none', borderRadius: 'var(--radius)', cursor: 'pointer' }}
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              />
              <input
                type="text"
                className="form-input"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                placeholder="#3b82f6"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="cat-desc">Descripción (Opcional)</label>
            <textarea
              id="cat-desc"
              rows={3}
              maxLength={200}
              className="form-textarea"
              placeholder="Breve reseña sobre qué eventos engloba esta categoría..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <button
              type="button"
              onClick={() => setIsFormModalOpen(false)}
              disabled={submitting}
              className="btn btn-secondary"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="btn btn-primary"
            >
              {submitting ? 'Guardando...' : editingCategory ? 'Guardar Cambios' : 'Crear Categoría'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal de Confirmación de Eliminación */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => !submitting && setIsDeleteModalOpen(false)}
        title="Eliminar Categoría"
      >
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          ¿Estás seguro de que deseas eliminar la categoría <strong>"{categoryToDelete?.name}"</strong>?
          <br /><br />
          <small style={{ color: 'var(--danger)' }}>
            Nota: Si la categoría tiene eventos asociados, la base de datos rechazará la eliminación por integridad referencial.
          </small>
        </p>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button
            onClick={() => setIsDeleteModalOpen(false)}
            disabled={submitting}
            className="btn btn-secondary"
          >
            Cancelar
          </button>
          <button
            onClick={handleDeleteSubmit}
            disabled={submitting}
            className="btn btn-danger-solid"
          >
            {submitting ? 'Eliminando...' : 'Sí, eliminar'}
          </button>
        </div>
      </Modal>
    </div>
  );
};
