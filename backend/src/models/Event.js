import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'El título del evento es obligatorio'],
      trim: true,
      minlength: [3, 'El título debe tener al menos 3 caracteres'],
      maxlength: [100, 'El título no puede exceder 100 caracteres']
    },
    description: {
      type: String,
      required: [true, 'La descripción es obligatoria'],
      trim: true,
      minlength: [10, 'La descripción debe tener al menos 10 caracteres']
    },
    date: {
      type: Date,
      required: [true, 'La fecha y hora del evento son obligatorias']
    },
    location: {
      type: String,
      required: [true, 'La ubicación es obligatoria (ej: Dirección o Enlace Virtual)'],
      trim: true
    },
    capacity: {
      type: Number,
      required: [true, 'El cupo o capacidad es obligatorio'],
      min: [1, 'La capacidad mínima es de 1 asistente']
    },
    price: {
      type: Number,
      default: 0,
      min: [0, 'El precio no puede ser negativo']
    },
    imageUrl: {
      type: String,
      trim: true,
      default: ''
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'La categoría es obligatoria']
    },
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'El organizador es obligatorio']
    },
    status: {
      type: String,
      enum: ['published', 'draft', 'cancelled'],
      default: 'published'
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

// Índices para búsquedas eficientes
eventSchema.index({ title: 'text', location: 'text' });
eventSchema.index({ date: 1, category: 1 });

export const Event = mongoose.model('Event', eventSchema);
