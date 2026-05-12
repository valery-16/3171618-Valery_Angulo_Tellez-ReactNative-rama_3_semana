// src/data/mockData.ts

import type { GlampingSpot } from '../types';

// ============================================
// LISTA PRINCIPAL DE GLAMPINGS
// ============================================

export const GLAMPING_SPOTS: GlampingSpot[] = [
  {
    id: '1',
    name: '✨ Domo Estrella',
    description: 'Glamping romántico con vista panorámica.',
    location: 'Guatavita',
    price: 250000,
    capacity: 2,
    category: 'Luxury',
  },
  {
    id: '2',
    name: '🌲 Bosque Encantado',
    description: 'Experiencia familiar rodeada de naturaleza.',
    location: 'Villa de Leyva',
    price: 180000,
    capacity: 4,
    category: 'Familiar',
  },
  {
    id: '3',
    name: '🏞 Río Escondido',
    description: 'Zona ecológica cerca del río y senderos.',
    location: 'San Gil',
    price: 220000,
    capacity: 3,
    category: 'Nature',
  },
  {
    id: '4',
    name: '⛰ Montaña Azul',
    description: 'Domo premium con jacuzzi privado.',
    location: 'Guatapé',
    price: 300000,
    capacity: 2,
    category: 'Premium',
  },
  {
    id: '5',
    name: '🌙 Cabaña Aurora',
    description: 'Ideal para grupos y fogatas nocturnas.',
    location: 'Barichara',
    price: 210000,
    capacity: 5,
    category: 'Familiar',
  },
  {
    id: '6',
    name: '🍃 Eco Paradise',
    description: 'Glamping ecológico frente a la montaña.',
    location: 'Santa Marta',
    price: 350000,
    capacity: 2,
    category: 'Luxury',
  },
  {
    id: '7',
    name: '🌿 Nido del Bosque',
    description: 'Ambiente tranquilo y conexión natural.',
    location: 'Salento',
    price: 195000,
    capacity: 3,
    category: 'Nature',
  },
  {
    id: '8',
    name: '🌊 Vista al Lago',
    description: 'Vista increíble al lago con terraza privada.',
    location: 'Guatapé',
    price: 280000,
    capacity: 4,
    category: 'Premium',
  },
];

// ============================================
// FAVORITOS
// ============================================

export const FAVORITES: GlampingSpot[] = [
  GLAMPING_SPOTS[0],
  GLAMPING_SPOTS[3],
  GLAMPING_SPOTS[6],
];