import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'El nombre de la categoría es obligatorio'],
      unique: true,
      trim: true,
      minlength: [2, 'El nombre debe tener al menos 2 caracteres'],
      maxlength: [40, 'El nombre no puede exceder 40 caracteres']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [200, 'La descripción no puede exceder 200 caracteres'],
      default: ''
    },
    color: {
      type: String,
      default: '#3b82f6',
      match: [/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, 'Color hexadecimal inválido']
    },
    icon: {
      type: String,
      default: 'tag'
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

export const Category = mongoose.model('Category', categorySchema);
