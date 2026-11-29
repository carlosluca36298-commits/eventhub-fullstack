import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { config } from '../config/config.js';
import { User } from '../models/User.js';
import { Category } from '../models/Category.js';
import { Event } from '../models/Event.js';

const initialCategories = [
  {
    name: 'Tecnología e Innovación',
    description: 'Conferencias, hackathons, workshops y eventos de software y tecnología.',
    color: '#3b82f6',
    icon: 'cpu'
  },
  {
    name: 'Música y Festivales',
    description: 'Conciertos en vivo, festivales, acústicos y recitales de bandas.',
    color: '#ec4899',
    icon: 'music'
  },
  {
    name: 'Negocios y Emprendimiento',
    description: 'Networking, rondas de inversión, charlas de startups y liderazgo.',
    color: '#10b981',
    icon: 'briefcase'
  },
  {
    name: 'Arte y Cultura',
    description: 'Exposiciones de pintura, obras de teatro, galerías y proyecciones de cine.',
    color: '#8b5cf6',
    icon: 'palette'
  },
  {
    name: 'Deportes y Bienestar',
    description: 'Torneos deportivos, maratones, clases de yoga y vida saludable.',
    color: '#f59e0b',
    icon: 'activity'
  }
];

const seedData = async () => {
  try {
    console.log('🌱 Conectando a la base de datos para sembrar datos...');
    await mongoose.connect(config.mongoUri);

    console.log('🧹 Limpiando colecciones anteriores...');
    await Event.deleteMany({});
    await Category.deleteMany({});
    await User.deleteMany({});

    console.log('👤 Creando usuario administrador y usuario estándar verificados...');
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('Password123!', salt);

    const adminUser = await User.create({
      name: 'Admin EventHub',
      email: 'admin@eventhub.com',
      password: passwordHash,
      role: 'admin',
      isVerified: true
    });

    const demoUser = await User.create({
      name: 'Carlos Organizador',
      email: 'organizador@eventhub.com',
      password: passwordHash,
      role: 'user',
      isVerified: true
    });

    console.log('🏷️ Creando categorías iniciales...');
    const createdCategories = await Category.insertMany(initialCategories);

    console.log('📅 Creando eventos de demostración...');
    const now = new Date();
    const day = 24 * 60 * 60 * 1000;

    const sampleEvents = [
      {
        title: 'FullStack Summit 2026',
        description: 'La conferencia más grande sobre desarrollo web moderno con React, Node.js y Cloud Architecture. Charlas de expertos internacionales y networking.',
        date: new Date(now.getTime() + 7 * day),
        location: 'Centro de Convenciones Metropolitano / Streaming Online',
        capacity: 350,
        price: 25.00,
        imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
        category: createdCategories[0]._id,
        organizer: adminUser._id,
        status: 'published'
      },
      {
        title: 'Festival Acústico Nocturno',
        description: 'Una noche íntima con los mejores artistas independientes de la escena local bajo las estrellas. Incluye copa de bienvenida.',
        date: new Date(now.getTime() + 12 * day),
        location: 'Parque de las Artes, Anfiteatro al Aire Libre',
        capacity: 150,
        price: 15.00,
        imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80',
        category: createdCategories[1]._id,
        organizer: demoUser._id,
        status: 'published'
      },
      {
        title: 'Pitch Night: Startups & Inversores',
        description: '10 startups seleccionadas presentarán sus modelos de negocio frente a fondos de venture capital y business angels.',
        date: new Date(now.getTime() + 18 * day),
        location: 'Hub de Innovación y Coworking, Piso 8',
        capacity: 80,
        price: 0,
        imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&auto=format&fit=crop&q=80',
        category: createdCategories[2]._id,
        organizer: adminUser._id,
        status: 'published'
      },
      {
        title: 'Exposición Colectiva: Luces del Sur',
        description: 'Muestra contemporánea de artes visuales, fotografía y escultura urbana. Entrada libre con previa reserva.',
        date: new Date(now.getTime() + 25 * day),
        location: 'Galería de Bellas Artes, Sala 3',
        capacity: 100,
        price: 0,
        imageUrl: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&auto=format&fit=crop&q=80',
        category: createdCategories[3]._id,
        organizer: demoUser._id,
        status: 'published'
      },
      {
        title: 'Maratón Urbana 10K & 5K',
        description: 'Carrera pedestre por el circuito costero. Incluye kit con remera técnica, hidratación y medalla finisher para todos los participantes.',
        date: new Date(now.getTime() + 30 * day),
        location: 'Paseo Costero, Punto de Partida Obelisco',
        capacity: 500,
        price: 18.50,
        imageUrl: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=800&auto=format&fit=crop&q=80',
        category: createdCategories[4]._id,
        organizer: adminUser._id,
        status: 'published'
      }
    ];

    await Event.insertMany(sampleEvents);

    console.log('✅ Base de datos sembrada con éxito!');
    console.log('--------------------------------------------------');
    console.log('Credenciales de prueba creadas:');
    console.log('🔑 Admin: admin@eventhub.com / Password123!');
    console.log('🔑 Usuario: organizador@eventhub.com / Password123!');
    console.log('--------------------------------------------------');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error sembrando datos:', error);
    process.exit(1);
  }
};

seedData();
