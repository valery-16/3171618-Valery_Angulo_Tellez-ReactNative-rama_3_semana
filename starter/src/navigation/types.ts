// src/navigation/types.ts

// ============================================
// TAB NAVIGATOR
// ============================================

export type RootTabParamList = {
  Home: undefined;
  Favorites: undefined;
};

// ============================================
// STACK NAVIGATOR
// ============================================

export type HomeStackParamList = {
  // Lista principal
  HomeList: undefined;

  // Pantalla detalle
  HomeDetail: {
    id: string;
    name: string;
    location: string;
    price: number;
    capacity: number;
    category: string;
  };
};