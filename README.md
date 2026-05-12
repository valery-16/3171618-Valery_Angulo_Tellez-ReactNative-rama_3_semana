# Natura Glamping — Proyecto Semana 03

Bootcamp React Native — Semana 03 (React Navigation 7)

## Objetivo

Construir una aplicación móvil con navegación completa utilizando React Navigation 7, implementando navegación por pestañas y navegación tipo stack adaptadas al dominio de glamping.

---

## Dominio

Glamping (campamento de lujo)

La aplicación permite explorar diferentes alojamientos tipo glamping en Colombia, visualizar sus detalles y acceder a una sección de favoritos.

Cada glamping incluye:

- Nombre del lugar
- Descripción
- Ubicación
- Precio por noche
- Capacidad de personas
- Categoría del glamping

---

## Funcionalidades

- Navegación mediante Bottom Tabs
- Pestaña principal de glampings
- Pestaña de favoritos
- Navegación Stack dentro del Home
- Pantalla de detalle para cada glamping
- Paso de parámetros tipados entre pantallas
- Uso de íconos con Ionicons
- Lista dinámica usando FlatList
- Tarjetas interactivas con Pressable
- Diseño moderno y responsive
- Separadores visuales entre tarjetas

---

## Navegación implementada

### Tab Navigator

La aplicación contiene dos pestañas principales:

- Home
- Favorites

### Stack Navigator

Dentro de la pestaña Home se implementó navegación tipo Stack:

- HomeList
- HomeDetail

---

## Tecnologías utilizadas

- React Native
- Expo
- React Navigation 7
- TypeScript
- Bottom Tabs Navigator
- Native Stack Navigator
- Ionicons
- FlatList
- Flexbox

---

## Cómo ejecutar el proyecto

```bash
pnpm install
pnpm start
```

### Opciones de ejecución

- Presionar `a` para abrir en Android
- Presionar `w` para abrir en navegador
- Escanear el código QR con Expo Go

---

## Requisitos cumplidos

- Tab Navigator funcional
- Stack Navigator anidado
- Navegación entre pantallas
- Params tipados correctamente
- Uso de TypeScript sin `any`
- Uso de Ionicons
- FlatList funcional
- Pantalla de detalle dinámica
- Pantalla de favoritos
- Uso de temas globales
- Diseño usando Flexbox

---

## Diseño visual

La aplicación utiliza una interfaz inspirada en naturaleza y turismo ecológico:

- Fondo verde oscuro
- Tarjetas modernas
- Colores azul y blanco para contraste
- Diseño minimalista
- Interfaz limpia y organizada

---

## Pantallas implementadas

### HomeScreen

Muestra la lista de glampings disponibles.

### DetailScreen

Muestra la información detallada del glamping seleccionado.

### FavoritesScreen

Muestra los glampings favoritos guardados.

---

## Autor

Valery Angulo Tellez

### Ficha

3171618