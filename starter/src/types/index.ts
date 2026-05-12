// src/types/index.ts

// ============================================
// TYPES — Dominio Glamping
// ============================================

export interface GlampingSpot {
  id: string;

  // Nombre del glamping
  name: string;

  // Descripción corta
  description: string;

  // Ubicación
  location: string;

  // Precio por noche
  price: number;

  // Capacidad de personas
  capacity: number;

  // Categoría del glamping
  category: string;
}